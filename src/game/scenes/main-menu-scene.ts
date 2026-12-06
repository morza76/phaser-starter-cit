import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';
import { GameStates, gameState } from '../state';

export class MainMenuScene extends BaseScene {
  constructor() {
    super(SceneKeys.MainMenu);
  }

  create(): void {
    this.registerShutdownHook();
    gameState.set(GameStates.Ready);

    const { width, height } = this.scale;

    const title = this.add.text(width / 2, height / 2 - 40, 'Studio Starter Kit', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '48px',
      color: '#f9fafb',
    });
    title.setOrigin(0.5);

    const hint = this.add.text(width / 2, height / 2 + 40, 'Press any key to start', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '24px',
      color: '#9ca3af',
    });
    hint.setOrigin(0.5);

    this.input.keyboard?.once('keydown', () => {
      this.scene.start(SceneKeys.Game);
    });
    this.input.once('pointerdown', () => {
      this.scene.start(SceneKeys.Game);
    });
  }
}
