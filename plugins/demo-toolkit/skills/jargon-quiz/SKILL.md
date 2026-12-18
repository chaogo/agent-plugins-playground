---
name: jargon-quiz
description: Quiz the user on team jargon with questions from the team glossary. Use when the user wants to be quizzed, to practise, or to learn the team's terms.
---

# Jargon quiz

1. Call `list_terms` from the `team-glossary` MCP server and pick three terms at random.
2. Look up each one with `lookup_term`.
3. Ask one multiple-choice question at a time, with one correct meaning and two plausible wrong ones. Vary the position of the correct answer.
4. Wait for the user's answer before continuing. Say whether it was right and give the glossary meaning.
5. After the third question, give the score out of three.

Use only terms and correct meanings from the glossary. Do not reveal an answer before the user has replied.

If the `team-glossary` tools are unavailable, tell the user the MCP server is not running.
