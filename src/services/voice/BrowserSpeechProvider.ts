import { normalizeForSpeech, splitIntoSpeechSentences } from './pronunciation';
import type {
  VoiceInfo,
  VoiceProvider,
  VoiceSpeakOptions,
} from './VoiceProvider';

const PREFERRED_VOICE_PATTERNS = [
  /natural/i,
  /neural/i,
  /online/i,
  /google us english/i,
  /samantha/i,
  /daniel/i,
  /karen/i,
  /aria/i,
  /jenny/i,
];

function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: string
): { voice: SpeechSynthesisVoice | null; isNatural: boolean } {
  if (voices.length === 0) return { voice: null, isNatural: false };
  const langPrefix = lang.split('-')[0].toLowerCase();
  const matchingLang = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(langPrefix)
  );
  const pool = matchingLang.length > 0 ? matchingLang : voices;

  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const found = pool.find((v) => pattern.test(v.name));
    if (found) return { voice: found, isNatural: true };
  }

  const localDefault = pool.find((v) => v.default) ?? pool[0] ?? null;
  return { voice: localDefault, isNatural: false };
}

export class BrowserSpeechProvider implements VoiceProvider {
  readonly id = 'browser-speech-synthesis';
  private sessionId = 0;
  private lastText = '';
  private lastOptions: VoiceSpeakOptions | undefined;
  private pauseTimer: number | null = null;
  private watchdogTimer: number | null = null;

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  getVoiceInfo(lang = 'en-US'): VoiceInfo {
    if (!this.isSupported()) {
      return {
        providerName: 'Browser SpeechSynthesis',
        voiceName: 'Unavailable',
        isNaturalPreferred: false,
      };
    }
    const voices = window.speechSynthesis.getVoices();
    const { voice, isNatural } = selectBestVoice(voices, lang);
    return {
      providerName: 'Browser SpeechSynthesis',
      voiceName: voice ? voice.name : 'System Default',
      isNaturalPreferred: isNatural,
    };
  }

  private clearTimers() {
    if (this.pauseTimer !== null) {
      window.clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }
    if (this.watchdogTimer !== null) {
      window.clearTimeout(this.watchdogTimer);
      this.watchdogTimer = null;
    }
  }

  stop(): void {
    this.sessionId += 1;
    this.clearTimers();
    if (!this.isSupported()) return;
    window.speechSynthesis.cancel();
    this.lastOptions?.onStatusChange?.('idle');
  }

  pause(): void {
    if (!this.isSupported()) return;
    window.speechSynthesis.pause();
    this.lastOptions?.onStatusChange?.('paused');
  }

  resume(): void {
    if (!this.isSupported()) return;
    window.speechSynthesis.resume();
    this.lastOptions?.onStatusChange?.('playing');
  }

  replay(options?: VoiceSpeakOptions): boolean {
    if (!this.lastText) return false;
    return this.speak(this.lastText, options ?? this.lastOptions);
  }

  speak(text: string, options?: VoiceSpeakOptions): boolean {
    if (!this.isSupported()) {
      options?.onStatusChange?.('error');
      options?.onError?.('Browser speech synthesis is not supported.');
      return false;
    }

    this.sessionId += 1;
    const activeSession = this.sessionId;
    this.clearTimers();
    window.speechSynthesis.cancel();

    this.lastText = text;
    this.lastOptions = options;
    options?.onStatusChange?.('loading');

    const lang = options?.lang ?? 'en-US';
    const rate = options?.rate ?? 1.0;
    const sentences = splitIntoSpeechSentences(normalizeForSpeech(text));

    if (sentences.length === 0) {
      options?.onStatusChange?.('idle');
      options?.onEnd?.();
      return true;
    }

    const voices = window.speechSynthesis.getVoices();
    const { voice } = selectBestVoice(voices, lang);

    const speakIndex = (idx: number) => {
      if (activeSession !== this.sessionId) return;
      if (idx >= sentences.length) {
        options?.onStatusChange?.('idle');
        options?.onEnd?.();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(sentences[idx]);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = 1.0;
      if (voice) {
        utterance.voice = voice;
      }

      let hasStarted = false;

      utterance.onstart = () => {
        if (activeSession === this.sessionId) {
          hasStarted = true;
          if (this.watchdogTimer !== null) {
            window.clearTimeout(this.watchdogTimer);
            this.watchdogTimer = null;
          }
          options?.onStatusChange?.('playing');
        }
      };

      utterance.onend = () => {
        if (activeSession !== this.sessionId) return;
        if (this.watchdogTimer !== null) {
          window.clearTimeout(this.watchdogTimer);
          this.watchdogTimer = null;
        }
        if (idx === 0 && !hasStarted) {
          options?.onStatusChange?.('error');
          options?.onError?.(
            'Audio playback did not start in this browser environment'
          );
          return;
        }
        // Brief natural breath pause between sentences
        this.pauseTimer = window.setTimeout(() => {
          speakIndex(idx + 1);
        }, 200);
      };

      utterance.onerror = (event) => {
        if (activeSession !== this.sessionId) return;
        if (this.watchdogTimer !== null) {
          window.clearTimeout(this.watchdogTimer);
          this.watchdogTimer = null;
        }
        // 'canceled' / 'interrupted' is expected when user clicks Stop or switches segment
        if (event.error === 'canceled' || event.error === 'interrupted') {
          return;
        }
        options?.onStatusChange?.('error');
        options?.onError?.(`Speech error: ${event.error || 'playback failed'}`);
      };

      if (idx === 0) {
        this.watchdogTimer = window.setTimeout(() => {
          if (activeSession === this.sessionId) {
            window.speechSynthesis.cancel();
            options?.onStatusChange?.('error');
            options?.onError?.(
              'Audio playback did not start in this browser environment'
            );
          }
        }, 1500);
      }

      window.speechSynthesis.speak(utterance);
    };

    // Brief yield after cancel() so Chromium does not swallow the new utterance
    this.pauseTimer = window.setTimeout(() => {
      speakIndex(0);
    }, 50);
    return true;
  }
}

export const defaultVoiceProvider: VoiceProvider = new BrowserSpeechProvider();
