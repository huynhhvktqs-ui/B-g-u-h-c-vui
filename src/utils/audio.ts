// Synthesized gentle game audio using Web Audio API + Web Speech API pronunciation

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.14
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playTapSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.08, 'triangle', 0, 0.09);
}

export function playDragDropSound(enabled: boolean) {
  if (!enabled) return;
  playTone(640, 0.09, 'sine', 0, 0.1);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  // Cheerful C-E-G-C ascending marimba chime
  playTone(523.25, 0.14, 'triangle', 0, 0.14);
  playTone(659.25, 0.14, 'triangle', 0.08, 0.14);
  playTone(783.99, 0.18, 'triangle', 0.16, 0.14);
  playTone(1046.5, 0.28, 'sine', 0.24, 0.15);
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  // Soft gentle low boop (never harsh)
  playTone(280, 0.14, 'sine', 0, 0.1);
  playTone(220, 0.2, 'sine', 0.1, 0.09);
}

export function playCelebrateSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
  const delays = [0, 0.09, 0.18, 0.27, 0.4, 0.52];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.45 : 0.16, 'triangle', delays[idx], 0.14);
  });
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech cancellation errors
  }
}

export function speakText(
  text: string,
  lang: 'vi-VN' | 'en-US' = 'vi-VN',
  enabled = true
) {
  if (!enabled || !text.trim()) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = lang === 'en-US' ? 0.82 : 0.88;
    utterance.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const langPrefix = lang.split('-')[0];
      const matched =
        voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      if (matched) {
        utterance.voice = matched;
      }
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful no-op on browsers without speech support
  }
}
