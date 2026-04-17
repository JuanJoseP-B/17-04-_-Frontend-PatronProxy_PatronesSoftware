import type { HealthStatus } from "./monitoringTypes";

/**
 * Maps recent latency to a coarse health bucket for the UI pulse animation.
 */
export function healthFromMetrics(
  totalCalls: number,
  lastLatencyMs: number
): HealthStatus {
  if (totalCalls === 0) return "idle";
  if (lastLatencyMs <= 80) return "healthy";
  return "degraded";
}
