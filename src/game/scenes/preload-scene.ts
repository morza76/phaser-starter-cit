import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';
import { GameStates, gameState } from '../state';
import { SHARED_ASSETS, loadAssets } from '../assets';

export class PreloadScene extends BaseScene {
  constructor() {
    super(SceneKeys.Preload);
  }

  preload(): void {
    this.registerShutdownHook();

    const { width, height } = this.scale;

    const label = this.add.text(width / 2, height / 2, 'Loading...', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '24px',
      color: '#9ca3af',
    });
    label.setOrigin(0.5);

    this.load.on('progress', (value: number) => {
      label.setText(`Loading... ${Math.round(value * 100)}%`);
    });

    loadAssets(this.load, SHARED_ASSETS);
  }

  create(): void {
    gameState.set(GameStates.Ready);
    this.scene.start(SceneKeys.MainMenu);
  }
}
