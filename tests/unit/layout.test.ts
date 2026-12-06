import { describe, expect, it } from 'vitest';

import {
  fitInside,
  getOrientation,
  isSmallScreen,
} from '../../src/game/layout/responsive';

describe('getOrientation', () => {
  it('returns landscape when width >= height', () => {
    expect(getOrientation({ width: 1920, height: 1080 })).toBe('landscape');
    expect(getOrientation({ width: 100, height: 100 })).toBe('landscape');
  });

  it('returns portrait when height > width', () => {
    expect(getOrientation({ width: 1080, height: 1920 })).toBe('portrait');
  });
});

describe('fitInside', () => {
  it('scales content to fit within container preserving aspect ratio', () => {
    const result = fitInside({ width: 1280, height: 720 }, { width: 640, height: 640 });

    expect(result.scale).toBeCloseTo(0.5);
    expect(result.width).toBe(640);
    expect(result.height).toBe(360);
  });

  it('returns zero scale for invalid content', () => {
    const result = fitInside({ width: 0, height: 0 }, { width: 100, height: 100 });
    expect(result.scale).toBe(0);
  });
});

describe('isSmallScreen', () => {
  it('detects small screens', () => {
    expect(isSmallScreen({ width: 320, height: 568 })).toBe(true);
    expect(isSmallScreen({ width: 1920, height: 1080 })).toBe(false);
  });
});
