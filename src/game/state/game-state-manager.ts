import { eventBus } from '../../core/events/event-bus';
import { GameStateEvents, GameStates, type GameState } from './game-states';

export interface GameStateChangedPayload {
  readonly previous: GameState;
  readonly current: GameState;
}

export class GameStateManager {
  private current: GameState = GameStates.Booting;

  get state(): GameState {
    return this.current;
  }

  is(state: GameState): boolean {
    return this.current === state;
  }

  set(next: GameState): void {
    if (next === this.current) {
      return;
    }

    const payload: GameStateChangedPayload = {
      previous: this.current,
      current: next,
    };

    this.current = next;
    eventBus.emit<GameStateChangedPayload>(GameStateEvents.Changed, payload);
  }
}

export const gameState = new GameStateManager();
