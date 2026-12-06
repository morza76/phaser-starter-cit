import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';

export class BootScene extends BaseScene {
  constructor() {
    super(SceneKeys.Boot);
  }

  create(): void {
    this.registerShutdownHook();
    console.info('[BootScene] ready');
    this.scene.start(SceneKeys.Preload);
  }
}
