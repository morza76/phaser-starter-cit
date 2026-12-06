export interface ViewportSize {
  readonly width: number;
  readonly height: number;
}

export type Orientation = 'portrait' | 'landscape';

export interface SafeAreaInsets {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export const DEFAULT_SAFE_AREA: SafeAreaInsets = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};
