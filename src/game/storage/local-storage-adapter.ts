import { STORAGE_PREFIX, type StorageAdapter } from './storage-types';

type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem' | 'clear'>;

export class LocalStorageAdapter implements StorageAdapter {
  constructor(private readonly storage: KeyValueStorage) {}

  get<T>(key: string): T | null {
    const raw = this.storage.getItem(this.prefix(key));
    if (raw === null) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    this.storage.setItem(this.prefix(key), JSON.stringify(value));
  }

  remove(key: string): void {
    this.storage.removeItem(this.prefix(key));
  }

  clear(): void {
    this.storage.clear();
  }

  private prefix(key: string): string {
    return `${STORAGE_PREFIX}${key}`;
  }
}
