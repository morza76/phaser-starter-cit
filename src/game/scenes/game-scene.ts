import Phaser from 'phaser';

import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';
import { GameStates, gameState } from '../state';

export class GameScene extends BaseScene {
  constructor() {
    super(SceneKeys.Game);
  }

  create(): void {
    this.registerShutdownHook();
    gameState.set(GameStates.Playing);

    const { width, height } = this.scale;

    const label = this.add.text(width / 2, height / 2, 'Game Scene (placeholder)', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '32px',
      color: '#f9fafb',
    });
    label.setOrigin(0.5);

    this.input.once(Phaser.Input.Events.POINTER_DOWN, () => {
      this.scene.start(SceneKeys.Result);
    });
  }
}
