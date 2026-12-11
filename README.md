# Studio Starter Kit

A modular, reusable 2D game development starter kit powered by **Phaser 4** and **TypeScript**, targeting web and Android.

The kit provides shared infrastructure (engine lifecycle, scenes, state, input, assets, audio, storage, layout, UI) so multiple games can be built on the same foundation without re-implementing basics.

## Features

- Phaser 4 engine wrapper with clean lifecycle and teardown
- Modular scene structure (`Boot`, `Preload`, `MainMenu`, `Game`, `Result`)
- Typed `EventBus` for decoupled communication
- Lightweight `GameStateManager` emitting `state:changed`
- Platform-agnostic input layer (`InputAdapter`) with a Phaser adapter
- Typed asset registry and loader with path resolution
- Audio manager (music/sfx, volume, mute)
- Storage abstraction (localStorage with fallback)
- Responsive layout helpers (orientation, fit, small-screen detection)
- Reusable UI components (`Button`)
- Strict TypeScript and Vitest unit/integration tests

## Tech Stack

| Area | Tech |
|---|---|
| Engine | Phaser 4.2.1 |
| Language | TypeScript 5.9.3 |
| Bundler | Vite 8.4.1 |
| Tests | Vitest 4.1.12 |
| Runtime | Node.js 20.19+ |

## Getting Started

```bash
npm install
npm run dev        # dev server at http://localhost:5173
```

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run typecheck` | Run TypeScript type checking |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview the production build |

## Project Structure

```text
src/
  app/            Entry point, styles, page lifecycle
  core/           Engine-agnostic configs, EventBus, utils
  game/
    assets/       Typed asset registry and loader
    audio/        Audio manager interface + Phaser adapter
    input/        Input adapter interface + Phaser adapter
    layout/       Responsive helpers
    scenes/       BaseScene and game scenes
    state/        GameStateManager
    storage/      Storage adapter
    ui/           Reusable UI components
    game-engine.ts
tests/
  unit/           Unit tests
  integration/    Integration tests
docs/
  ARCHITECTURE.md
  DEVELOPMENT.md
  ADDING-A-NEW-GAME.md
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Development](docs/DEVELOPMENT.md)
- [Adding a New Game](docs/ADDING-A-NEW-GAME.md)

## License

ISC
