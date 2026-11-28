export {};

declare global {
  interface Window {
    __hithotAudio?: HTMLAudioElement;
    __hithotAnalyser?: AnalyserNode;
    __hithotEnsureGraph?: () => void;
    webkitAudioContext?: typeof AudioContext;
  }
}
