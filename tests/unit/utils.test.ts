import { describe, expect, it } from 'vitest';

import { clamp } from '../../src/core/utils/clamp';
import { randomInt, randomItem } from '../../src/core/utils/random';

describe('clamp', () => {
  it('should return the value when it is inside the range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('should return the minimum when the value is too small', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });

  it('should return the maximum when the value is too large', () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });
});

describe('randomInt', () => {
  it('should return a number inside the requested range', () => {
    const result = randomInt(1, 10);

    expect(result).toBeGreaterThanOrEqual(1);
    expect(result).toBeLessThanOrEqual(10);
    expect(Number.isInteger(result)).toBe(true);
  });

  it('should support a range containing only one value', () => {
    expect(randomInt(5, 5)).toBe(5);
  });

  it('should reject invalid ranges', () => {
    expect(() => randomInt(10, 1)).toThrow(RangeError);
  });
});

describe('randomItem', () => {
  it('should return an item from the supplied array', () => {
    const items = ['red', 'green', 'blue'];

    expect(items).toContain(randomItem(items));
  });

  it('should reject an empty array', () => {
    expect(() => randomItem([])).toThrow(RangeError);
  });
});
