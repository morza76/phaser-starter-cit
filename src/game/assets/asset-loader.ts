import type Phaser from 'phaser';

import type { AssetDefinition, AssetRegistry } from './asset-types';

const BASE_PATH = 'assets';

export const SHARED_ASSETS: AssetRegistry = {
  assets: [],
};

function joinPath(...segments: readonly string[]): string {
  return segments
    .map((segment, index) => (index === 0 ? segment.replace(/\/+$/, '') : segment.replace(/^\/+|\/+$/g, '')))
    .join('/');
}

function resolvePath(asset: AssetDefinition): string {
  if (asset.kind === 'image' || asset.kind === 'spritesheet' || asset.kind === 'atlas') {
    return joinPath(BASE_PATH, 'images', asset.path);
  }
  if (asset.kind === 'audio') {
    return joinPath(BASE_PATH, 'audio', asset.path);
  }
  return joinPath(BASE_PATH, asset.path);
}

export function loadAssets(loader: Phaser.Loader.LoaderPlugin, registry: AssetRegistry): void {
  for (const asset of registry.assets) {
    const fullPath = resolvePath(asset);

    switch (asset.kind) {
      case 'image':
        loader.image(asset.key, fullPath);
        break;
      case 'audio':
        loader.audio(asset.key, fullPath);
        break;
      case 'json':
        loader.json(asset.key, fullPath);
        break;
      case 'spritesheet':
        if (!asset.frameConfig) {
          throw new Error(`Missing frameConfig for spritesheet asset '${asset.key}'.`);
        }
        loader.spritesheet(asset.key, fullPath, asset.frameConfig);
        break;
      case 'atlas':
        loader.atlas(asset.key, fullPath);
        break;
    }
  }
}
