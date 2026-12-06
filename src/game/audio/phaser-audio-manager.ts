import type Phaser from 'phaser';

import { eventBus } from '../../core/events/event-bus';
import { clamp } from '../../core/utils/clamp';
import { AudioEvents, type AudioManager } from './audio-types';

interface PlayOptions {
  readonly loop?: boolean;
  readonly volume?: number;
}

export class PhaserAudioManager implements AudioManager {
  private currentMusic?: Phaser.Sound.BaseSound;
  private currentMusicKey?: string;
  private masterVolume = 1;
  private muted = false;

  constructor(private readonly sound: Phaser.Sound.BaseSoundManager) {
    this.applyState();
  }

  playMusic(key: string, options: PlayOptions = {}): void {
    if (this.currentMusicKey === key && this.currentMusic?.isPlaying) {
      return;
    }

    this.stopMusic();

    const music = this.sound.add(key, {
      loop: options.loop ?? true,
      volume: (options.volume ?? 1) * this.masterVolume,
    });
    music.play();

    this.currentMusic = music;
    this.currentMusicKey = key;
  }

  stopMusic(): void {
    if (this.currentMusic) {
      this.currentMusic.stop();
      this.currentMusic.destroy();
      this.currentMusic = undefined;
      this.currentMusicKey = undefined;
    }
  }

  playSound(key: string, options: { volume?: number } = {}): void {
    const sound = this.sound.add(key, {
      volume: (options.volume ?? 1) * this.masterVolume,
    });
    sound.play();
  }

  setMasterVolume(volume: number): void {
    this.masterVolume = clamp(volume, 0, 1);
    this.applyState();
    eventBus.emit(AudioEvents.VolumeChanged, this.masterVolume);
  }

  getMasterVolume(): number {
    return this.masterVolume;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyState();
    eventBus.emit(AudioEvents.MuteChanged, this.muted);
  }

  isMuted(): boolean {
    return this.muted;
  }

  dispose(): void {
    this.stopMusic();
  }

  private applyState(): void {
    this.sound.mute = this.muted;
    this.sound.volume = this.masterVolume;
  }
}
