---
stack: typescript
---

# TypeScript Best Practices

- If a file has private members (variables, functions, types, etc.) that aren't exported, those should always be at the beginning of the file. Exported members at the end. Also, try to sort by member types within each of those groups (first const, then types, then interfaces, then functions, etc.).
