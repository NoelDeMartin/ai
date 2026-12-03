---
stack: typescript
---

# TypeScript Best Practices

- If a file has private members (variables, functions, types, etc.) that aren't exported, those should always be at the beginning of the file. Exported members at the end. Also, try to sort by member types within each of those groups (first const, then types, then interfaces, then functions, etc.).
- If a file exports a class (or facade) as the default export, and the name of the file matches the name of the class, avoid declaring any functions inside that file. Instead, either declare private methods in the class, or create a new file that only declares and exports functions. Other type of declarations are fine (types, const, interfaces, etc.).
