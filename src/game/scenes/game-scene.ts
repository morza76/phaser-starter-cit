import Phaser from 'phaser';

import { BaseScene } from './base-scene';
import { SceneKeys } from './scene-keys';
import { GameStates, gameState } from '../state';
import { InputActions, PhaserInputAdapter } from '../input';

export class GameScene extends BaseScene {
  private inputAdapter?: PhaserInputAdapter;
  private player?: Phaser.GameObjects.Arc;

  constructor() {
    super(SceneKeys.Game);
  }

  create(): void {
    this.registerShutdownHook();
    gameState.set(GameStates.Playing);

    const { width, height } = this.scale;

    this.add.text(width / 2, 60, 'Move with arrows / WASD, tap to finish', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '20px',
      color: '#9ca3af',
    }).setOrigin(0.5);

    this.player = this.add.circle(width / 2, height / 2, 24, 0x60a5fa);

    this.inputAdapter = new PhaserInputAdapter(this);
    this.track({ dispose: () => this.inputAdapter?.dispose() });

    this.input.once(Phaser.Input.Events.POINTER_DOWN, () => {
      this.scene.start(SceneKeys.Result);
    });
  }

  override update(_time: number, delta: number): void {
    const player = this.player;
    const input = this.inputAdapter;
    if (!player || !input) return;

    const speed = 0.35;
    if (input.isDown(InputActions.Left)) player.x -= speed * delta;
    if (input.isDown(InputActions.Right)) player.x += speed * delta;
    if (input.isDown(InputActions.Up)) player.y -= speed * delta;
    if (input.isDown(InputActions.Down)) player.y += speed * delta;
  }
}
