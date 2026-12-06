import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';
import { GameStates, gameState } from '../state';

export class BootScene extends BaseScene {
  constructor() {
    super(SceneKeys.Boot);
  }

  create(): void {
    this.registerShutdownHook();
    gameState.set(GameStates.Loading);
    console.info('[BootScene] ready');
    this.scene.start(SceneKeys.Preload);
  }
}
