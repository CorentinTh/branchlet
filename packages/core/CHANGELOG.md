# @branchlet/core

## 1.0.0

### Major Changes

- [#10](https://github.com/CorentinTh/branchlet/pull/10) [`8dea0b0`](https://github.com/CorentinTh/branchlet/commit/8dea0b0d0349317da534277c51abd76b7f76a29e) Thanks [@CorentinTh](https://github.com/CorentinTh)! - No longer fallback to variable if no branch matches

  ```typescript
  // Before
  branchlet.parse("{{ count, >1:s }}", { count: 1 });
  // → "1"

  // After
  branchlet.parse("{{ count, >1:s }}", { count: 1 });
  // → ""
  ```

## 0.0.2

### Patch Changes

- [#5](https://github.com/CorentinTh/branchlet/pull/5) [`50b1b89`](https://github.com/CorentinTh/branchlet/commit/50b1b89205ac916f5dfbb9a79570737e45039a7c) Thanks [@CorentinTh](https://github.com/CorentinTh)! - Marked as side-effect free

## 0.0.1

### Patch Changes

- [#1](https://github.com/CorentinTh/branchlet/pull/1) [`054ef59`](https://github.com/CorentinTh/branchlet/commit/054ef59385c573f4afd469b4262693550402002e) Thanks [@CorentinTh](https://github.com/CorentinTh)! - Updated readme
