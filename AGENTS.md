# Development conventions

- Follow the tscircuit handbook's [code](https://github.com/tscircuit/handbook/blob/main/guides/code.md) and [API](https://github.com/tscircuit/handbook/blob/main/guides/api-design.md) guides for naming, helper parameters, module boundaries, and optional flags.
- Use Bun and commit `bun.lock`; install with `bun install --frozen-lockfile`.
- Keep package code in `lib/` and public exports in `lib/index.ts`. The `./data` entrypoint must stay independent of React and rendering.
- Put examples in `examples/**/*.fixture.tsx`. Use React Cosmos for development and site exports; do not add a separate demo application or fixture selector.
- Preserve the circuit-to-svg input data and its pinned attribution under `examples/data/`.
- Follow the existing viewers' minimal, embeddable component boundary. Application controls belong in host examples.
- Use a single light appearance without theme selection.
- Format with Biome. Use kebab-case utility/data filenames and exported component names for component files.
- Validate with `bun run format:check`, `bun run typecheck`, `bun test`, `bun run test:package`, `bun run test:browser`, and `bun run build:site`.
- Keep Bun tests in `tests/` and Playwright tests in `playwright/`. Include visual SVG snapshots when changing plot rendering.
