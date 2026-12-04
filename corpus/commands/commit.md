---
description: Commit the staged changes
---

Create a new commit with the changes in the git staging area, following these rules:

- User message (may be empty): <arguments />
- Never change any code. If you think something should be changed, ask the user instead.
- Before making the commit, show the complete commit message to the user and ask for confirmation.
- Always append a Co-Authored-By: line with the agent/model used to perform the changes.
- Look at the last 5 commit messages in the repository to follow a similar format.
- If your environment runs shell commands in a sandbox, run `git commit` outside the sandbox — `.git/` is read-only inside a sandbox.
- Make sure that the commit message and details describe the file changes, not any of the process used during development to get there (for example, don't mention what was fixed during review after an initial implementation, etc.). Do include details as to why the changes were done.
- Be as concise as possible without skipping the broad strokes of the commit.
