---
name: standup
description: Draft a short standup update from the user's recent git commits in the current repository. Use when the user asks for a standup, a daily update, or a summary of what they did recently.
---

# Standup update

1. Collect the user's own recent commits. Default to the last day, or use the period they ask for:

   ```sh
   git log --all --no-merges --since="1 day ago" --author="$(git config user.email)" --format="%h %ad %s" --date=short
   ```

2. Check for work in progress with `git status --short`.
3. Write the update in this format, grouping related commits into one bullet:

   ```markdown
   **Done**
   - ...

   **In progress**
   - ...

   **Blockers**
   - None that I can see from git. Anything to add?
   ```

Describe outcomes, not commit messages word for word. Only report what git shows. If there are no commits in the period, say so and offer a longer one.

These steps are read-only: do not commit, stage or push anything.
