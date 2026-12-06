import Phaser from 'phaser';

import { eventBus } from '../../core/events/event-bus';
import {
  InputActions,
  InputEvents,
  type InputAction,
  type InputAdapter,
} from './input-types';

interface ActionBinding {
  readonly keys: readonly number[];
  readonly pointerButton?: 'left' | 'right';
}

const BINDINGS: Record<InputAction, ActionBinding> = {
  up: { keys: [Phaser.Input.Keyboard.KeyCodes.UP, Phaser.Input.Keyboard.KeyCodes.W] },
  down: { keys: [Phaser.Input.Keyboard.KeyCodes.DOWN, Phaser.Input.Keyboard.KeyCodes.S] },
  left: { keys: [Phaser.Input.Keyboard.KeyCodes.LEFT, Phaser.Input.Keyboard.KeyCodes.A] },
  right: { keys: [Phaser.Input.Keyboard.KeyCodes.RIGHT, Phaser.Input.Keyboard.KeyCodes.D] },
  primary: { keys: [Phaser.Input.Keyboard.KeyCodes.SPACE, Phaser.Input.Keyboard.KeyCodes.ENTER], pointerButton: 'left' },
  secondary: { keys: [Phaser.Input.Keyboard.KeyCodes.CTRL], pointerButton: 'right' },
  pause: { keys: [Phaser.Input.Keyboard.KeyCodes.ESC] },
};

interface ActionState {
  keysDown: number;
  pointerDown: boolean;
}

export class PhaserInputAdapter implements InputAdapter {
  private readonly keyboardKeys = new Map<InputAction, Phaser.Input.Keyboard.Key[]>();
  private readonly state = new Map<InputAction, ActionState>();
  private readonly cleanupCallbacks: Array<() => void> = [];

  constructor(private readonly scene: Phaser.Scene) {
    this.bindKeyboard();
    this.bindPointer();
  }

  isDown(action: InputAction): boolean {
    const state = this.state.get(action);
    return state ? state.keysDown > 0 || state.pointerDown : false;
  }

  dispose(): void {
    for (const cleanup of this.cleanupCallbacks) {
      cleanup();
    }
    this.cleanupCallbacks.length = 0;
    this.keyboardKeys.clear();
    this.state.clear();
  }

  private bindKeyboard(): void {
    const keyboard = this.scene.input.keyboard;
    if (!keyboard) {
      return;
    }

    for (const action of Object.values(InputActions)) {
      const binding = BINDINGS[action];
      const keys = binding.keys.map((code) => keyboard.addKey(code));
      this.keyboardKeys.set(action, keys);
      this.state.set(action, { keysDown: 0, pointerDown: false });

      for (const key of keys) {
        const onDown = () => this.increment(action);
        const onUp = () => this.decrement(action);
        key.on('down', onDown);
        key.on('up', onUp);
        this.cleanupCallbacks.push(() => {
          key.off('down', onDown);
          key.off('up', onUp);
        });
      }
    }
  }

  private bindPointer(): void {
    const pointerDown = (pointer: Phaser.Input.Pointer) => {
      if (pointer.leftButtonDown()) this.setPointer(InputActions.Primary, true);
      if (pointer.rightButtonDown()) this.setPointer(InputActions.Secondary, true);
    };
    const pointerUp = () => {
      this.setPointer(InputActions.Primary, false);
      this.setPointer(InputActions.Secondary, false);
    };

    this.scene.input.on(Phaser.Input.Events.POINTER_DOWN, pointerDown);
    this.scene.input.on(Phaser.Input.Events.POINTER_UP, pointerUp);

    this.cleanupCallbacks.push(() => {
      this.scene.input.off(Phaser.Input.Events.POINTER_DOWN, pointerDown);
      this.scene.input.off(Phaser.Input.Events.POINTER_UP, pointerUp);
    });
  }

  private increment(action: InputAction): void {
    const state = this.state.get(action);
    if (!state) return;
    state.keysDown += 1;
    if (state.keysDown === 1) {
      eventBus.emit(InputEvents.ActionDown, action);
    }
  }

  private decrement(action: InputAction): void {
    const state = this.state.get(action);
    if (!state || state.keysDown === 0) return;
    state.keysDown -= 1;
    if (state.keysDown === 0 && !state.pointerDown) {
      eventBus.emit(InputEvents.ActionUp, action);
    }
  }

  private setPointer(action: InputAction, down: boolean): void {
    const state = this.state.get(action);
    if (!state) return;
    const wasDown = state.pointerDown;
    state.pointerDown = down;
    if (down && !wasDown) {
      eventBus.emit(InputEvents.ActionDown, action);
    } else if (!down && wasDown && state.keysDown === 0) {
      eventBus.emit(InputEvents.ActionUp, action);
    }
  }
}
