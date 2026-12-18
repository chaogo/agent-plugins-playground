// A dependency-free MCP server over stdio: one JSON-RPC message per line.
// Kept small so it is easy to read. For a real server, use the official SDK
// (@modelcontextprotocol/sdk). Never console.log() here: stdout is the protocol.
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

const glossaryFile =
  process.env.GLOSSARY_FILE ?? new URL("./glossary.json", import.meta.url);

const SUPPORTED_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

// Read on every call, so edits to glossary.json show up without a restart.
const loadGlossary = () => JSON.parse(readFileSync(glossaryFile, "utf8"));

const tools = {
  list_terms: {
    description: "List every term in the team glossary.",
    inputSchema: { type: "object", properties: {} },
    run: () => Object.keys(loadGlossary()).join("\n"),
  },
  lookup_term: {
    description:
      "Look up team jargon or an acronym in the team glossary. Case-insensitive; partial terms match.",
    inputSchema: {
      type: "object",
      properties: {
        term: { type: "string", description: "The term to look up, e.g. ADR" },
      },
      required: ["term"],
    },
    run: ({ term }) => {
      if (typeof term !== "string" || !term.trim()) {
        throw new Error("'term' must be a non-empty string");
      }
      const query = term.trim().toLowerCase();
      const matches = Object.entries(loadGlossary()).filter(([name]) =>
        name.toLowerCase().includes(query),
      );
      return matches.length
        ? matches.map(([name, meaning]) => `${name}: ${meaning}`).join("\n")
        : `No glossary entry matches "${term}".`;
    },
  },
};

function callTool({ name, arguments: args = {} }) {
  try {
    return { content: [{ type: "text", text: tools[name].run(args) }] };
  } catch (error) {
    return { content: [{ type: "text", text: error.message }], isError: true };
  }
}

function handle({ method, params = {} }) {
  switch (method) {
    case "initialize":
      return {
        result: {
          protocolVersion: SUPPORTED_VERSIONS.includes(params.protocolVersion)
            ? params.protocolVersion
            : SUPPORTED_VERSIONS[0],
          capabilities: { tools: {} },
          serverInfo: { name: "team-glossary", version: "0.1.0" },
        },
      };
    case "ping":
      return { result: {} };
    case "tools/list":
      return {
        result: {
          tools: Object.entries(tools).map(([name, { description, inputSchema }]) => ({
            name,
            description,
            inputSchema,
          })),
        },
      };
    case "tools/call":
      return Object.hasOwn(tools, params.name)
        ? { result: callTool(params) }
        : { error: { code: -32602, message: `Unknown tool: ${params.name}` } };
    default:
      return { error: { code: -32601, message: `Method not found: ${method}` } };
  }
}

const send = (message) =>
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");

createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    send({ id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }
  // Messages without an id are notifications and get no reply.
  if (message?.id !== undefined) send({ id: message.id, ...handle(message) });
});
