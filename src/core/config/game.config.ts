import Phaser from 'phaser';

import {
  BootScene,
  GameScene,
  MainMenuScene,
  PreloadScene,
  ResultScene,
} from '../../game/scenes';

export const GAME_CONFIG: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  parent: 'game-container',
  backgroundColor: '#111827',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1280,
    height: 720,
  },
  scene: [BootScene, PreloadScene, MainMenuScene, GameScene, ResultScene],
};
