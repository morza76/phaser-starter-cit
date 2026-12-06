import { beforeEach, describe, expect, it, vi } from 'vitest';

import { eventBus } from '../../src/core/events/event-bus';
import { GameStateEvents, GameStates } from '../../src/game/state/game-states';
import { GameStateManager } from '../../src/game/state/game-state-manager';

describe('GameStateManager', () => {
  beforeEach(() => {
    eventBus.removeAllListeners();
  });

  it('starts in Booting state', () => {
    const manager = new GameStateManager();
    expect(manager.state).toBe(GameStates.Booting);
    expect(manager.is(GameStates.Booting)).toBe(true);
  });

  it('transitions to a new state and emits an event', () => {
    const manager = new GameStateManager();
    const listener = vi.fn();
    eventBus.on(GameStateEvents.Changed, listener);

    manager.set(GameStates.Playing);

    expect(manager.state).toBe(GameStates.Playing);
    expect(listener).toHaveBeenCalledOnce();
    expect(listener).toHaveBeenCalledWith({
      previous: GameStates.Booting,
      current: GameStates.Playing,
    });
  });

  it('does not emit when state is unchanged', () => {
    const manager = new GameStateManager();
    const listener = vi.fn();
    eventBus.on(GameStateEvents.Changed, listener);

    manager.set(GameStates.Booting);

    expect(listener).not.toHaveBeenCalled();
  });
});
