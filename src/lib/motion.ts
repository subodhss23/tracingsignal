type MotionListener = (paused: boolean) => void;

const STORAGE_KEY = 'ts-motion';
const listeners = new Set<MotionListener>();
let paused = false;
let initialized = false;

function ensureInit() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  try {
    paused = window.localStorage.getItem(STORAGE_KEY) === 'paused';
  } catch {
    paused = false;
  }
  document.documentElement.classList.toggle('motion-paused', paused);
}

export function initMotion() {
  ensureInit();
}

export function isMotionPaused() {
  ensureInit();
  return paused;
}

export function setMotionPaused(next: boolean) {
  ensureInit();
  paused = next;
  document.documentElement.classList.toggle('motion-paused', paused);
  try {
    window.localStorage.setItem(STORAGE_KEY, paused ? 'paused' : 'playing');
  } catch {
    // Storage can be unavailable in private or sandboxed contexts.
  }
  listeners.forEach((listener) => listener(paused));
}

export function subscribeMotion(listener: MotionListener) {
  ensureInit();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
