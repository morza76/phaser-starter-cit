export const SceneKeys = {
  Boot: 'BootScene',
  Preload: 'PreloadScene',
  MainMenu: 'MainMenuScene',
  Game: 'GameScene',
  Result: 'ResultScene',
} as const;

export type SceneKey = (typeof SceneKeys)[keyof typeof SceneKeys];
