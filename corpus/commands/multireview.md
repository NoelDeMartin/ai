---
description: Run multiple review iterations.
---

For each round, start a new subagent in a fresh context. Give it the review criteria, read-only instructions, and output format from the `review` skill. Override its staged-only scope and its instruction to stop when nothing is staged.

Ask the subagent to inspect the current implementation in the working tree each round. Review the combined result of staged and unstaged changes relative to HEAD, including fixes from previous rounds. Also inspect any untracked files that belong to the implementation.

Address the findings you think have merit, then repeat until there's nothing left to address or you've completed five rounds. Only act on nice-to-haves that improve the implementation.

Also tell the subagent not to run any of the expensive checks (E2E tests, type checking, the test suite, etc.). We'll assume that when this multireview is launched, all the tests and lints are already passing; so let's avoid duplicating work in every new subagent.

## Additional instructions

<arguments />
