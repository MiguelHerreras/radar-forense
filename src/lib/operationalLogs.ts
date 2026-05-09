export type OperationalLog = {
  id: string;
  source: string;
  title: string;
  message: string;
  createdAt: string;
  severity: "info" | "warning" | "error";
  context?: Record<string, string>;
};

const STORAGE_KEY = "radarForense_operational_logs";
const MAX_LOGS = 50;

export function readOperationalLogs(): OperationalLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as OperationalLog[];
  } catch {
    return [];
  }
}

export function appendOperationalLog(
  log: Omit<OperationalLog, "id" | "createdAt">,
) {
  const current = readOperationalLogs();

  const next: OperationalLog = {
    ...log,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  const updated = [next, ...current].slice(0, MAX_LOGS);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function clearOperationalLogs() {
  localStorage.removeItem(STORAGE_KEY);
}
