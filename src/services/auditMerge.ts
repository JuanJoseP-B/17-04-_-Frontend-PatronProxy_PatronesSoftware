import type { AuditEntry, ServiceMetrics } from "./monitoringTypes";

/**
 * Flattens per-service audit tails and sorts newest-first for the proxy log panel.
 */
export function mergeRecentAuditEntries(
  services: ServiceMetrics[],
  limit = 40
): AuditEntry[] {
  const flat: AuditEntry[] = [];
  for (const s of services) {
    flat.push(...s.recentAuditEntries);
  }
  flat.sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  return flat.slice(0, limit);
}
