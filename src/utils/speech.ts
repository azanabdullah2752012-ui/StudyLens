import { defaultVoiceProvider } from '../services/voice/BrowserSpeechProvider';
import type {
  VoiceInfo,
  VoicePlaybackStatus,
} from '../services/voice/VoiceProvider';

export function isSpeechSupported(): boolean {
  return defaultVoiceProvider.isSupported();
}

export function stopSpeech(): void {
  defaultVoiceProvider.stop();
}

export function pauseSpeech(): void {
  defaultVoiceProvider.pause();
}

export function resumeSpeech(): void {
  defaultVoiceProvider.resume();
}

export function replaySpeech(): boolean {
  return defaultVoiceProvider.replay();
}

export function getActiveVoiceInfo(lang = 'en-US'): VoiceInfo {
  return defaultVoiceProvider.getVoiceInfo(lang);
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    lang?: string;
    onStatusChange?: (status: VoicePlaybackStatus) => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  return defaultVoiceProvider.speak(text, {
    rate: options?.rate,
    lang: options?.lang,
    onStatusChange: options?.onStatusChange,
    onEnd: options?.onEnd,
    onError: () => options?.onError?.(),
  });
}
