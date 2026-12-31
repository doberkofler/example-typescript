# example-typescript

Miscellaneous TypeScript language examples and experiments.

## Contents

- `index_signatures_1.ts` — type-safe property lookup with index signatures.
- `index_signatures_2.ts` — index signature constraints and key iteration behavior.

These files are exploratory snippets. Lines that intentionally demonstrate compiler errors carry a `@ts-expect-error` directive with an explanation.

## Verify

Requires Node.js 26+ and pnpm.

```sh
pnpm install
pnpm run verify
```

`verify` runs the TypeScript type checker, Oxlint with type-aware rules, and Oxfmt's format check. Use `pnpm run format` to apply formatting.

## License

[MIT](LICENSE)
