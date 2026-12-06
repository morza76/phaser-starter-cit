import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';

export class PreloadScene extends BaseScene {
  constructor() {
    super(SceneKeys.Preload);
  }

  preload(): void {
    this.registerShutdownHook();
    console.info('[PreloadScene] loading assets');
  }

  create(): void {
    this.scene.start(SceneKeys.MainMenu);
  }
}
