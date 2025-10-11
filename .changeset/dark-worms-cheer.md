---
"@branchlet/core": major
---

No longer fallback to variable if no branch matches
```typescript
// Before
branchlet.parse(
  '{{ count, >1:s }}',
  { count: 1 },
);
// → "1"

// After
branchlet.parse(
  '{{ count, >1:s }}',
  { count: 1 },
);
// → ""
```

