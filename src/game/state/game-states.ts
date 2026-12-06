export const GameStates = {
  Booting: 'Booting',
  Loading: 'Loading',
  Ready: 'Ready',
  Playing: 'Playing',
  Paused: 'Paused',
  GameOver: 'GameOver',
} as const;

export type GameState = (typeof GameStates)[keyof typeof GameStates];

export const GameStateEvents = {
  Changed: 'state:changed',
} as const;
