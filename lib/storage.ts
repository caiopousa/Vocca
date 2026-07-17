import type { GeneratedSession } from "./types";

const KEYS = {
  duration: "vocca:lastDuration",
  focus: "vocca:lastFocus",
  session: "vocca:currentSession",
  recentTechniques: "vocca:recentTechniques",
} as const;

function isBrowser() {
  return typeof window !== "undefined";
}

export function saveDuration(duration: string) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.duration, duration);
}

export function loadDuration(): string | null {
  if (!isBrowser()) return null;
  return localStorage.getItem(KEYS.duration);
}

export function saveFocus(focus: string[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.focus, JSON.stringify(focus));
}

export function loadFocus(): string[] | null {
  if (!isBrowser()) return null;
  const raw = localStorage.getItem(KEYS.focus);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    // formato antigo (string simples salva antes do multi-select)
    return [raw];
  }
}

export function saveSession(session: GeneratedSession) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.session, JSON.stringify(session));
}

export function loadSession(): GeneratedSession | null {
  if (!isBrowser()) return null;
  const raw = localStorage.getItem(KEYS.session);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as GeneratedSession;
  } catch {
    return null;
  }
}

export function pushRecentTechnique(id: string) {
  if (!isBrowser()) return;
  const recent = getRecentTechniques();
  const updated = [id, ...recent.filter((t) => t !== id)].slice(0, 2);
  localStorage.setItem(KEYS.recentTechniques, JSON.stringify(updated));
}

export function getRecentTechniques(): string[] {
  if (!isBrowser()) return [];
  const raw = localStorage.getItem(KEYS.recentTechniques);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}
