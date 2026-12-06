import { describe, expect, it, vi } from 'vitest';

import { loadAssets } from '../../src/game/assets/asset-loader';
import type { AssetRegistry } from '../../src/game/assets/asset-types';

function createLoaderMock() {
  return {
    image: vi.fn(),
    audio: vi.fn(),
    json: vi.fn(),
    spritesheet: vi.fn(),
    atlas: vi.fn(),
  };
}

describe('loadAssets', () => {
  it('loads each asset kind with the correct path', () => {
    const loader = createLoaderMock();
    const registry: AssetRegistry = {
      assets: [
        { key: 'hero', path: 'hero.png', kind: 'image' },
        { key: 'jump', path: 'jump.ogg', kind: 'audio' },
        { key: 'level1', path: 'levels/level1.json', kind: 'json' },
        {
          key: 'coin',
          path: 'coin.png',
          kind: 'spritesheet',
          frameConfig: { frameWidth: 16, frameHeight: 16 },
        },
        { key: 'world', path: 'world.atlas', kind: 'atlas' },
      ],
    };

    loadAssets(loader as never, registry);

    expect(loader.image).toHaveBeenCalledWith('hero', 'assets/images/hero.png');
    expect(loader.audio).toHaveBeenCalledWith('jump', 'assets/audio/jump.ogg');
    expect(loader.json).toHaveBeenCalledWith('level1', 'assets/levels/level1.json');
    expect(loader.spritesheet).toHaveBeenCalledWith('coin', 'assets/images/coin.png', {
      frameWidth: 16,
      frameHeight: 16,
    });
    expect(loader.atlas).toHaveBeenCalledWith('world', 'assets/images/world.atlas');
  });

  it('throws when a spritesheet has no frameConfig', () => {
    const loader = createLoaderMock();
    const registry: AssetRegistry = {
      assets: [{ key: 'broken', path: 'broken.png', kind: 'spritesheet' }],
    };

    expect(() => loadAssets(loader as never, registry)).toThrowError(
      /frameConfig/,
    );
  });
});
