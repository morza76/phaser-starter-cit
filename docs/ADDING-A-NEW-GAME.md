# Adding a New Game

The starter kit separates reusable infrastructure from game-specific logic. To build a new game,
you typically add or override content inside `src/game` and `public/assets`, while leaving `src/core` untouched.

## Steps

1. **Assets**: place images/audio under `public/assets/images` or `public/assets/audio` and register them in
   `src/game/assets/asset-loader.ts` (either in `SHARED_ASSETS` or a new registry specific to the game).
2. **Scenes**: create game-specific scenes extending `BaseScene`, using `registerShutdownHook()` to enable cleanup.
   Register scene keys in `SceneKeys` and add the scenes to `GAME_CONFIG.scene`.
3. **Systems**: add gameplay systems under `src/game/systems`. Keep them engine-agnostic if possible so they can be unit-tested.
4. **UI**: build UI components under `src/game/ui` using the existing `Button` pattern; keep UI separate from game logic.
5. **State**: use `gameState.set(...)` and listen to `state:changed` via the event bus.
6. **Input**: create `PhaserInputAdapter` (or a custom adapter) inside your scene, and call `dispose()` on shutdown
   (or track it via `this.track({ dispose: () => adapter.dispose() })`).
7. **Audio/Storage/Layout**: reuse the existing `PhaserAudioManager`, `storage`, and layout helpers.

## Avoid

- Putting game-specific logic inside `src/core`.
- Importing Phaser at runtime in modules that are unit tested (use `import type`).
- Duplicating state, input, audio, or storage layers per game.

## Android (future)

Once the starter kit is complete and a game is implemented, the project can be wrapped with Capacitor for Android builds.
That step should be performed only when needed, keeping the browser build as the primary development target.
