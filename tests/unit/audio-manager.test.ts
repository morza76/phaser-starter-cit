import { beforeEach, describe, expect, it, vi } from 'vitest';

import { eventBus } from '../../src/core/events/event-bus';
import { AudioEvents } from '../../src/game/audio/audio-types';
import { PhaserAudioManager } from '../../src/game/audio/phaser-audio-manager';

interface MockSound {
  isPlaying: boolean;
  play: ReturnType<typeof vi.fn>;
  stop: ReturnType<typeof vi.fn>;
  destroy: ReturnType<typeof vi.fn>;
}

function createMockSound(): MockSound {
  const sound: MockSound = {
    isPlaying: false,
    play: vi.fn(() => {
      sound.isPlaying = true;
      return true;
    }),
    stop: vi.fn(() => {
      sound.isPlaying = false;
      return true;
    }),
    destroy: vi.fn(),
  };
  return sound;
}

function createSoundManagerMock() {
  return {
    mute: false,
    volume: 1,
    add: vi.fn(() => createMockSound()),
  };
}

describe('PhaserAudioManager', () => {
  beforeEach(() => {
    eventBus.removeAllListeners();
  });

  it('plays music with loop and volume', () => {
    const soundManager = createSoundManagerMock();
    const manager = new PhaserAudioManager(soundManager as never);

    manager.playMusic('theme', { loop: true, volume: 0.5 });

    expect(soundManager.add).toHaveBeenCalledWith('theme', { loop: true, volume: 0.5 });
    const music = soundManager.add.mock.results[0]?.value as MockSound;
    expect(music.play).toHaveBeenCalledOnce();
  });

  it('does not restart the same music', () => {
    const soundManager = createSoundManagerMock();
    const manager = new PhaserAudioManager(soundManager as never);

    manager.playMusic('theme');
    const first = soundManager.add.mock.results[0]?.value as MockSound;
    first.isPlaying = true;
    manager.playMusic('theme');

    expect(soundManager.add).toHaveBeenCalledOnce();
  });

  it('stops and destroys current music', () => {
    const soundManager = createSoundManagerMock();
    const manager = new PhaserAudioManager(soundManager as never);

    manager.playMusic('theme');
    const music = soundManager.add.mock.results[0]?.value as MockSound;
    manager.stopMusic();

    expect(music.stop).toHaveBeenCalledOnce();
    expect(music.destroy).toHaveBeenCalledOnce();
  });

  it('applies mute and volume to the sound manager and emits events', () => {
    const soundManager = createSoundManagerMock();
    const manager = new PhaserAudioManager(soundManager as never);
    const muteListener = vi.fn();
    const volumeListener = vi.fn();
    eventBus.on(AudioEvents.MuteChanged, muteListener);
    eventBus.on(AudioEvents.VolumeChanged, volumeListener);

    manager.setMuted(true);
    manager.setMasterVolume(0.4);

    expect(soundManager.mute).toBe(true);
    expect(soundManager.volume).toBe(0.4);
    expect(muteListener).toHaveBeenCalledWith(true);
    expect(volumeListener).toHaveBeenCalledWith(0.4);
  });

  it('clamps master volume between 0 and 1', () => {
    const soundManager = createSoundManagerMock();
    const manager = new PhaserAudioManager(soundManager as never);

    manager.setMasterVolume(5);
    expect(manager.getMasterVolume()).toBe(1);
    manager.setMasterVolume(-1);
    expect(manager.getMasterVolume()).toBe(0);
  });
});
