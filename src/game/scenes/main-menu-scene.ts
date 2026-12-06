import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';
import { GameStates, gameState } from '../state';
import { Button } from '../ui';

export class MainMenuScene extends BaseScene {
  constructor() {
    super(SceneKeys.MainMenu);
  }

  create(): void {
    this.registerShutdownHook();
    gameState.set(GameStates.Ready);

    const { width, height } = this.scale;

    this.add.text(width / 2, height / 2 - 140, 'Studio Starter Kit', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '48px',
      color: '#f9fafb',
    }).setOrigin(0.5);

    new Button(this, width / 2, height / 2, 'Start Game', {
      onClick: () => this.scene.start(SceneKeys.Game),
    });

    new Button(this, width / 2, height / 2 + 90, 'Settings', {
      onClick: () => console.info('[MainMenu] Settings clicked'),
    });
  }
}
