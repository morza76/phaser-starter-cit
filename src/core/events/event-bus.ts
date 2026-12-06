import type { EventCallback } from './event.types';

export class EventBus {
  private readonly listeners = new Map<string, Set<EventCallback>>();

  on<T = unknown>(
    event: string,
    callback: EventCallback<T>,
  ): () => void {
    const callbacks = this.listeners.get(event) ?? new Set<EventCallback>();

    callbacks.add(callback as EventCallback);
    this.listeners.set(event, callbacks);

    return () => this.off(event, callback);
  }

  once<T = unknown>(
    event: string,
    callback: EventCallback<T>,
  ): () => void {
    let unsubscribe = () => {};

    const wrappedCallback: EventCallback<T> = (payload) => {
      unsubscribe();
      callback(payload);
    };

    unsubscribe = this.on(event, wrappedCallback);

    return unsubscribe;
  }

  emit<T = unknown>(event: string, payload?: T): void {
    const callbacks = this.listeners.get(event);

    if (!callbacks) {
      return;
    }

    for (const callback of [...callbacks]) {
      callback(payload);
    }
  }

  off<T = unknown>(
    event: string,
    callback: EventCallback<T>,
  ): void {
    const callbacks = this.listeners.get(event);

    if (!callbacks) {
      return;
    }

    callbacks.delete(callback as EventCallback);

    if (callbacks.size === 0) {
      this.listeners.delete(event);
    }
  }

  removeAllListeners(event?: string): void {
    if (event) {
      this.listeners.delete(event);
      return;
    }

    this.listeners.clear();
  }

  listenerCount(event: string): number {
    return this.listeners.get(event)?.size ?? 0;
  }
}

export const eventBus = new EventBus();
