export interface AudioManager {
  playMusic(key: string, options?: { loop?: boolean; volume?: number }): void;
  stopMusic(): void;
  playSound(key: string, options?: { volume?: number }): void;
  setMasterVolume(volume: number): void;
  getMasterVolume(): number;
  setMuted(muted: boolean): void;
  isMuted(): boolean;
  dispose(): void;
}

export const AudioEvents = {
  MuteChanged: 'audio:mute-changed',
  VolumeChanged: 'audio:volume-changed',
} as const;
