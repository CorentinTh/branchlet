# @branchlet/core

Tiny, extensible i18n string processor with elegant conditional logic.

## Quick Start

```bash
pnpm add @branchlet/core
```

```typescript
import { createBranchlet } from '@branchlet/core';

const { parse } = createBranchlet();

parse('You have {{ count, =0:no items, =1:one item, many items }}.', { count: 0 });
// → "You have no items."
```

## Documentation

For complete documentation, examples, and API reference, visit the [GitHub repository](https://github.com/CorentinTh/branchlet).

## License

MIT © [Corentin Thomasset](https://corentin.tech)