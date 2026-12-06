# Architecture

Studio Starter Kit is a modular 2D game starter kit powered by Phaser 4 and TypeScript.

## Layers

- **App Layer** (`src/app`): Entry point, CSS, error handling, page lifecycle.
- **Core Layer** (`src/core`): Engine-agnostic infrastructure: configs, EventBus, utils.
- **Game Layer** (`src/game`): Phaser integration and reusable game systems.

## Core

- `config/`: `APP_CONFIG` (branding/version) and `GAME_CONFIG` (Phaser config with scenes).
- `events/`: `EventBus` with `on`, `once`, `emit`, `off`, `removeAllListeners`, `listenerCount`.
- `utils/`: `clamp`, `randomInt`, `randomItem`, `Disposable`.

## Game

- `game-engine.ts`: Creates and disposes `Phaser.Game` (via `createGameEngine`).
- `scenes/`: `BaseScene` (disposable tracking + bus helpers), `BootScene`, `PreloadScene`, `MainMenuScene`, `GameScene`, `ResultScene`, plus `SceneKeys`.
- `state/`: Lightweight `GameStateManager` emitting `state:changed` on the event bus.
- `input/`: `InputAdapter` interface, actions (`up`, `down`, `left`, `right`, `primary`, `secondary`, `pause`), and `PhaserInputAdapter`.
- `assets/`: Typed `AssetRegistry` and `loadAssets` helper resolving paths under `public/assets`.
- `audio/`: `AudioManager` interface and `PhaserAudioManager` (type-only Phaser import).
- `storage/`: `StorageAdapter` interface and `LocalStorageAdapter` with JSON serialization and `ssk:` prefix.
- `layout/`: Responsive helpers (`getOrientation`, `fitInside`, `isSmallScreen`).
- `ui/`: Reusable components such as `Button`.

## Testing

Vitest is configured for `tests/unit`. Engine-agnostic modules (EventBus, utils, state, assets, audio, storage, layout) are unit tested without a DOM or Phaser runtime.
