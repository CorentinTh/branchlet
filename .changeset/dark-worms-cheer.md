---
"@branchlet/core": major
---

No longer fallback to variable is no branch match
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

