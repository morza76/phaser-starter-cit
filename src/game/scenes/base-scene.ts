import Phaser from 'phaser';

import { eventBus } from '../../core/events/event-bus';
import type { Disposable } from '../../core/utils/disposable';

export abstract class BaseScene extends Phaser.Scene {
  private readonly disposables: Disposable[] = [];

  protected track(disposable: Disposable): void {
    this.disposables.push(disposable);
  }

  protected onBus<T = unknown>(
    event: string,
    callback: (payload: T) => void,
  ): void {
    const unsubscribe = eventBus.on<T>(event, callback);
    this.track({ dispose: unsubscribe });
  }

  protected emitBus<T = unknown>(event: string, payload?: T): void {
    eventBus.emit<T>(event, payload);
  }

  protected onShutdown(): void {
    for (const disposable of this.disposables) {
      disposable.dispose();
    }
    this.disposables.length = 0;
  }

  protected registerShutdownHook(): void {
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.onShutdown());
  }
}
