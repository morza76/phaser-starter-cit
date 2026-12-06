import Phaser from 'phaser';

import { GAME_CONFIG } from '../core/config/game.config';

export interface GameEngineHandle {
  readonly game: Phaser.Game;
  destroy(): void;
}

export function createGameEngine(): GameEngineHandle {
  const game = new Phaser.Game(GAME_CONFIG);

  return {
    game,
    destroy(): void {
      game.destroy(true);
    },
  };
}
