// Simple cinematic ambient drone using native Web Audio API

let audioCtx: AudioContext | null = null;
let osc1: OscillatorNode | null = null;
let osc2: OscillatorNode | null = null;
let gainNode: GainNode | null = null;
let isPlaying = false;

export function toggleAmbientSound(): boolean {
  if (typeof window === "undefined") return false;

  const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return false;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }

  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  if (isPlaying) {
    if (gainNode && audioCtx) {
      gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.4);
      setTimeout(() => {
        osc1?.stop();
        osc2?.stop();
        osc1?.disconnect();
        osc2?.disconnect();
        osc1 = null;
        osc2 = null;
      }, 500);
    }
    isPlaying = false;
    return false;
  } else {
    osc1 = audioCtx.createOscillator();
    osc2 = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // 55Hz (A1 drone)

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(110, audioCtx.currentTime); // 110Hz harmonic

    gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 1.2);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
    isPlaying = true;
    return true;
  }
}
