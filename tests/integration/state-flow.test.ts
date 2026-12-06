import { beforeEach, describe, expect, it, vi } from 'vitest';

import { eventBus } from '../../src/core/events/event-bus';
import { GameStateEvents, GameStates } from '../../src/game/state/game-states';
import { GameStateManager } from '../../src/game/state/game-state-manager';

describe('Integration: GameStateManager + EventBus', () => {
  beforeEach(() => {
    eventBus.removeAllListeners();
  });

  it('emits transitions in order for a full game lifecycle', () => {
    const manager = new GameStateManager();
    const transitions: string[] = [];

    eventBus.on<{ previous: string; current: string }>(
      GameStateEvents.Changed,
      ({ current }) => transitions.push(current),
    );

    manager.set(GameStates.Loading);
    manager.set(GameStates.Ready);
    manager.set(GameStates.Playing);
    manager.set(GameStates.Paused);
    manager.set(GameStates.Playing);
    manager.set(GameStates.GameOver);

    expect(transitions).toEqual([
      GameStates.Loading,
      GameStates.Ready,
      GameStates.Playing,
      GameStates.Paused,
      GameStates.Playing,
      GameStates.GameOver,
    ]);
  });

  it('supports a dedicated state listener that unsubscribes cleanly', () => {
    const manager = new GameStateManager();
    const playingListener = vi.fn();

    const unsubscribe = eventBus.on<{ current: string }>(
      GameStateEvents.Changed,
      ({ current }) => {
        if (current === GameStates.Playing) playingListener();
      },
    );

    manager.set(GameStates.Ready);
    manager.set(GameStates.Playing);
    unsubscribe();
    manager.set(GameStates.Ready);
    manager.set(GameStates.Playing);

    expect(playingListener).toHaveBeenCalledOnce();
  });
});
