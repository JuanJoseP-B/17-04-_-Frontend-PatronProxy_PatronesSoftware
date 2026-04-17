import { motion } from "framer-motion";
import { DashboardLayout } from "./components/DashboardLayout";
import { LatencyMetricsPanel } from "./components/LatencyMetricsPanel";
import { ProxyLogsPanel } from "./components/ProxyLogsPanel";
import { ServiceCard } from "./components/ServiceCard";
import { useMonitoringSnapshot } from "./hooks/useMonitoringSnapshot";
import { uiLabels } from "./services/uiLabels";
import { mergeRecentAuditEntries } from "./services/auditMerge";
import { getApiBaseUrl } from "./services/monitoringApi";
import type { ServiceMetrics } from "./services/monitoringTypes";

const SERVICE_KEYS = ["inventory", "orders", "payments"] as const;

const SERVICE_TITLES: Record<string, string> = {
  inventory: uiLabels.inventory,
  orders: uiLabels.orders,
  payments: uiLabels.payments,
};

function emptyService(id: string): ServiceMetrics {
  return {
    serviceName: id,
    totalCalls: 0,
    averageLatencyMs: 0,
    lastLatencyMs: 0,
    errorCount: 0,
    recentAuditEntries: [],
  };
}

function normalizeServices(list: ServiceMetrics[]): ServiceMetrics[] {
  const map = new Map(list.map((s) => [s.serviceName, s]));
  return SERVICE_KEYS.map((key) => {
    const found = map.get(key);
    if (!found) return emptyService(key);
    return {
      ...found,
      errorCount: found.errorCount ?? 0,
      recentAuditEntries: found.recentAuditEntries ?? [],
    };
  });
}

/**
 * Root dashboard: polls Spring Boot, renders glass cards, latency bars, and proxy log table.
 */
export default function App() {
  const { data, error, loading } = useMonitoringSnapshot();
  const services = normalizeServices(data?.services ?? []);
  const logs = mergeRecentAuditEntries(services);

  const lastSync =
    data &&
    new Intl.DateTimeFormat("es", {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(new Date(data.generatedAtEpochMs));

  return (
    <DashboardLayout
      headerExtra={
        <div className="text-right text-xs text-forest-700/85">
          <div className="font-medium text-forest-800">API</div>
          <div className="mt-0.5 break-all font-mono opacity-90">
            {getApiBaseUrl()}
          </div>
          {lastSync && (
            <motion.div
              key={lastSync}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-forest-600"
            >
              {uiLabels.lastSync}: {lastSync}
            </motion.div>
          )}
        </div>
      }
    >
      {error && (
        <div
          className="mb-6 rounded-2xl border border-red-200/60 bg-red-50/80 px-4 py-3 text-sm text-red-900 backdrop-blur-sm"
          role="alert"
        >
          {uiLabels.errorLoad}
        </div>
      )}
      {loading && !data && (
        <p className="mb-6 text-sm text-forest-700">{uiLabels.loading}</p>
      )}

      <section className="mb-8">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-forest-700/80">
          {uiLabels.servicesSection}
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <ServiceCard
              key={s.serviceName}
              title={SERVICE_TITLES[s.serviceName] ?? s.serviceName}
              metrics={s}
            />
          ))}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <LatencyMetricsPanel
          services={services}
          serviceTitles={SERVICE_TITLES}
        />
        <ProxyLogsPanel entries={logs} serviceTitles={SERVICE_TITLES} />
      </div>
    </DashboardLayout>
  );
}
