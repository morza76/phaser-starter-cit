import { describe, expect, it, vi } from 'vitest';

import { EventBus } from '../../src/core/events/event-bus';

describe('EventBus', () => {
  it('should register and emit an event', () => {
    const bus = new EventBus();
    const callback = vi.fn();

    bus.on('score:updated', callback);
    bus.emit('score:updated', 100);

    expect(callback).toHaveBeenCalledOnce();
    expect(callback).toHaveBeenCalledWith(100);
  });

  it('should support multiple listeners', () => {
    const bus = new EventBus();
    const first = vi.fn();
    const second = vi.fn();

    bus.on('game:start', first);
    bus.on('game:start', second);

    bus.emit('game:start');

    expect(first).toHaveBeenCalledOnce();
    expect(second).toHaveBeenCalledOnce();
  });

  it('should unsubscribe a listener', () => {
    const bus = new EventBus();
    const callback = vi.fn();

    const unsubscribe = bus.on('game:pause', callback);

    unsubscribe();
    bus.emit('game:pause');

    expect(callback).not.toHaveBeenCalled();
  });

  it('should execute once listeners only once', () => {
    const bus = new EventBus();
    const callback = vi.fn();

    bus.once('game:over', callback);

    bus.emit('game:over');
    bus.emit('game:over');

    expect(callback).toHaveBeenCalledOnce();
  });

  it('should report listener count', () => {
    const bus = new EventBus();

    const unsubscribe = bus.on('player:move', () => {});

    expect(bus.listenerCount('player:move')).toBe(1);

    unsubscribe();

    expect(bus.listenerCount('player:move')).toBe(0);
  });

  it('should remove all listeners for an event', () => {
    const bus = new EventBus();
    const callback = vi.fn();

    bus.on('game:reset', callback);
    bus.removeAllListeners('game:reset');

    bus.emit('game:reset');

    expect(callback).not.toHaveBeenCalled();
    expect(bus.listenerCount('game:reset')).toBe(0);
  });

  it('should remove all listeners globally', () => {
    const bus = new EventBus();

    bus.on('event:a', () => {});
    bus.on('event:b', () => {});

    bus.removeAllListeners();

    expect(bus.listenerCount('event:a')).toBe(0);
    expect(bus.listenerCount('event:b')).toBe(0);
  });
});
