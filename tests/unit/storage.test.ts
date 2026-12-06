import { describe, expect, it } from 'vitest';

import { LocalStorageAdapter } from '../../src/game/storage/local-storage-adapter';

function createMemoryStorage() {
  const memory = new Map<string, string>();
  return {
    getItem: (key: string): string | null => memory.get(key) ?? null,
    setItem: (key: string, value: string): void => {
      memory.set(key, value);
    },
    removeItem: (key: string): void => {
      memory.delete(key);
    },
    clear: (): void => memory.clear(),
  };
}

describe('LocalStorageAdapter', () => {
  it('stores and retrieves JSON values with prefix', () => {
    const backend = createMemoryStorage();
    const adapter = new LocalStorageAdapter(backend);

    adapter.set('bestScore', 42);

    expect(backend.getItem('ssk:bestScore')).toBe('42');
    expect(adapter.get<number>('bestScore')).toBe(42);
  });

  it('returns null for missing keys', () => {
    const adapter = new LocalStorageAdapter(createMemoryStorage());
    expect(adapter.get('missing')).toBeNull();
  });

  it('returns null for invalid JSON', () => {
    const backend = createMemoryStorage();
    const adapter = new LocalStorageAdapter(backend);
    backend.setItem('ssk:broken', '{not-json');

    expect(adapter.get('broken')).toBeNull();
  });

  it('removes a value', () => {
    const backend = createMemoryStorage();
    const adapter = new LocalStorageAdapter(backend);

    adapter.set('settings', { muted: true });
    adapter.remove('settings');

    expect(adapter.get('settings')).toBeNull();
    expect(backend.getItem('ssk:settings')).toBeNull();
  });
});
