const KEY = "vocca:savedWords";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getSavedWords(): string[] {
  if (!isBrowser()) return [];
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

export function isSaved(term: string): boolean {
  return getSavedWords().includes(term);
}

export function toggleSaved(term: string): string[] {
  const current = getSavedWords();
  const updated = current.includes(term)
    ? current.filter((t) => t !== term)
    : [...current, term];
  if (isBrowser()) localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}
