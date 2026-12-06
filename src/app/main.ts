import './styles.css';

import { createGameEngine, type GameEngineHandle } from '../game/game-engine';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Application root element was not found.');
}

let engine: GameEngineHandle | null = null;

function boot(): void {
  try {
    engine = createGameEngine();
    console.info('Studio Starter Kit initialized.');
  } catch (error) {
    console.error('Failed to initialize the game engine.', error);
  }
}

function shutdown(): void {
  if (engine) {
    engine.destroy();
    engine = null;
  }
}

window.addEventListener('pagehide', shutdown);

boot();
