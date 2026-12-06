export type InputAction = 'up' | 'down' | 'left' | 'right' | 'primary' | 'secondary' | 'pause';

export const InputActions = {
  Up: 'up',
  Down: 'down',
  Left: 'left',
  Right: 'right',
  Primary: 'primary',
  Secondary: 'secondary',
  Pause: 'pause',
} as const satisfies Record<string, InputAction>;

export interface InputAdapter {
  isDown(action: InputAction): boolean;
  dispose(): void;
}

export const InputEvents = {
  ActionDown: 'input:action-down',
  ActionUp: 'input:action-up',
} as const;
