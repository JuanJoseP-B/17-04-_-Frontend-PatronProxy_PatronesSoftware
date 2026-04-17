/** Mirrors Spring Boot AuditEntry JSON shape. */
export type AuditEntry = {
  timestamp: string;
  serviceName: string;
  operationName: string;
  latencyMs: number;
  message: string;
};

/** Mirrors ServiceMetrics from the monitoring API. */
export type ServiceMetrics = {
  serviceName: string;
  totalCalls: number;
  averageLatencyMs: number;
  lastLatencyMs: number;
  errorCount: number;
  recentAuditEntries: AuditEntry[];
};

export type MonitoringSnapshot = {
  services: ServiceMetrics[];
  generatedAtEpochMs: number;
};

export type HealthStatus = "healthy" | "degraded" | "idle";
