# Development

## Requirements

- Node.js 20.19+
- npm 10+

## Scripts

```bash
npm install         # install dependencies (pinned versions)
npm run dev         # start Vite dev server on 0.0.0.0:5173
npm run typecheck   # tsc --noEmit
npm test            # vitest run
npm run test:watch  # vitest watch mode
npm run build       # typecheck + production build
npm run preview     # serve production build
```

## Standards

- TypeScript strict mode with `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `verbatimModuleSyntax`.
- Engine-agnostic modules MUST NOT import Phaser at runtime (only `import type` if needed).
- Every new module should ship with a unit test where reasonable.
- Run `npm run typecheck`, `npm test`, and `npm run build` before committing.

## Git Conventions

Use `feat(scope): ...`, `fix(scope): ...`, `test(scope): ...`, `chore(scope): ...`.
