---
name: explain-jargon
description: Explain team jargon, acronyms and internal codenames using the team glossary. Use when the user asks what a team term means, or wants a message or document rewritten without jargon.
---

# Explain jargon

1. Pick out the terms that need explaining. If the user pasted a text, choose the ones a new joiner would not know.
2. Look each one up with the `lookup_term` tool from the `team-glossary` MCP server. If a lookup finds nothing, call `list_terms` once to check for a differently worded entry.
3. Explain each term in one or two plain sentences.

Say where each explanation came from: "team glossary" or "general knowledge". If a term is not in the glossary and looks internal, say it is missing instead of guessing.

If the `team-glossary` tools are unavailable, tell the user the MCP server is not running.
