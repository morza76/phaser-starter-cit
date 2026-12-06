export function randomInt(min: number, max: number): number {
  const lower = Math.ceil(min);
  const upper = Math.floor(max);

  if (lower > upper) {
    throw new RangeError('Minimum value cannot exceed maximum value.');
  }

  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}

export function randomItem<T>(items: readonly T[]): T {
  if (items.length === 0) {
    throw new RangeError('Cannot select an item from an empty array.');
  }

  const index = randomInt(0, items.length - 1);
  return items[index]!;
}
