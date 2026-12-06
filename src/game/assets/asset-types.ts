export type AssetKind = 'image' | 'audio' | 'json' | 'spritesheet' | 'atlas';

export interface AssetDefinition {
  readonly key: string;
  readonly path: string;
  readonly kind: AssetKind;
  readonly frameConfig?: { readonly frameWidth: number; readonly frameHeight: number };
}

export interface AssetRegistry {
  readonly assets: readonly AssetDefinition[];
}
