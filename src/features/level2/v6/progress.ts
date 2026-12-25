export const FLOW_LENGTHS = { notes: 3, route: 6, questions: 6, simulator: 5 } as const;
export type FlowStage = keyof typeof FLOW_LENGTHS;
export type FlowProgress = Record<FlowStage, number[]>;
export const STORAGE_KEY = 'cell-lab-level2-v6-progress';

export function emptyProgress(): FlowProgress {
  return { notes: [], route: [], questions: [], simulator: [] };
}

export function parseProgress(raw: string | null): FlowProgress {
  const clean = emptyProgress();
  try {
    const value: unknown = raw ? JSON.parse(raw) : null;
    if (!value || typeof value !== 'object') return clean;
    for (const key of Object.keys(FLOW_LENGTHS) as FlowStage[]) {
      const entries = (value as Record<string, unknown>)[key];
      if (Array.isArray(entries)) {
        clean[key] = [...new Set(entries.filter((n): n is number =>
          typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < FLOW_LENGTHS[key]))];
      }
    }
  } catch {
    // Invalid local storage is treated as a fresh attempt.
  }
  return clean;
}

export function readProgress(): FlowProgress {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY));
  } catch {
    return emptyProgress();
  }
}

export function writeProgress(progress: FlowProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Keep progress in memory if persistence is unavailable.
  }
}

export function markProgress(progress: FlowProgress, stage: FlowStage, index: number): FlowProgress {
  if (!Number.isInteger(index) || index < 0 || index >= FLOW_LENGTHS[stage] || progress[stage].includes(index)) return progress;
  return { ...progress, [stage]: [...progress[stage], index] };
}

export function stageDone(progress: FlowProgress, stage: FlowStage): boolean {
  return progress[stage].length === FLOW_LENGTHS[stage];
}

export function completionCount(progress: FlowProgress): number {
  return (Object.keys(FLOW_LENGTHS) as FlowStage[]).filter((stage) => stageDone(progress, stage)).length;
}

export function firstIncomplete(progress: FlowProgress, stage: FlowStage): number {
  return Array.from({ length: FLOW_LENGTHS[stage] }, (_, index) => index)
    .find((index) => !progress[stage].includes(index)) ?? FLOW_LENGTHS[stage] - 1;
}
