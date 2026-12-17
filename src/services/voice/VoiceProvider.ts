export type VoicePlaybackStatus =
  | 'idle'
  | 'loading'
  | 'playing'
  | 'paused'
  | 'error';

export interface VoiceSpeakOptions {
  rate?: number;
  lang?: string;
  onStatusChange?: (status: VoicePlaybackStatus) => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

export interface VoiceInfo {
  providerName: string;
  voiceName: string;
  isNaturalPreferred: boolean;
}

export interface VoiceProvider {
  readonly id: string;
  isSupported(): boolean;
  getVoiceInfo(lang?: string): VoiceInfo;
  speak(text: string, options?: VoiceSpeakOptions): boolean;
  pause(): void;
  resume(): void;
  stop(): void;
  replay(options?: VoiceSpeakOptions): boolean;
}
