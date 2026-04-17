import type { MonitoringSnapshot } from "./monitoringTypes";

const defaultBase = "http://localhost:8080";

/**
 * Resolves API origin from Vite env; falls back to localhost:8080 for local Spring Boot.
 */
export function getApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_BASE?.trim();
  return raw && raw.length > 0 ? raw.replace(/\/$/, "") : defaultBase;
}

/**
 * Fetches the aggregated monitoring snapshot from the Spring Boot proxy dashboard API.
 */
export async function fetchMonitoringSnapshot(
  signal?: AbortSignal
): Promise<MonitoringSnapshot> {
  const url = `${getApiBaseUrl()}/api/monitoring/metrics`;
  const res = await fetch(url, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Metrics request failed: ${res.status}`);
  }
  return res.json() as Promise<MonitoringSnapshot>;
}

/**
 * Triggers a dummy operation on a proxied service via the backend's operation controller.
 */
export async function invokeServiceOperation(
  serviceName: string,
  operationName: string = "testOp"
): Promise<void> {
  const url = `${getApiBaseUrl()}/api/services/${serviceName.toLowerCase()}/operations?operationName=${operationName}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Service invocation failed: ${res.status}`);
  }
}

