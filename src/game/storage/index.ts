export { LocalStorageAdapter } from './local-storage-adapter';
export { STORAGE_PREFIX } from './storage-types';
export type { StorageAdapter } from './storage-types';

import { LocalStorageAdapter } from './local-storage-adapter';
import type { StorageAdapter } from './storage-types';

function createStorage(): StorageAdapter {
  if (typeof window !== 'undefined' && window.localStorage) {
    return new LocalStorageAdapter(window.localStorage);
  }

  const memory = new Map<string, string>();
  return new LocalStorageAdapter({
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => {
      memory.set(key, value);
    },
    removeItem: (key) => {
      memory.delete(key);
    },
    clear: () => memory.clear(),
  });
}

export const storage: StorageAdapter = createStorage();
