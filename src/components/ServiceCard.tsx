import { useState } from "react";
import { motion } from "framer-motion";
import { uiLabels } from "../services/uiLabels";
import { healthFromMetrics } from "../services/health";
import type { ServiceMetrics } from "../services/monitoringTypes";
import { HealthPulse } from "./HealthPulse";
import { invokeServiceOperation } from "../services/monitoringApi";

type Props = {
  title: string;
  metrics: ServiceMetrics;
};

/**
 * Glassmorphism card for one microservice: health pulse + key counters + simulation button.
 */
export function ServiceCard({ title, metrics }: Props) {
  const [loading, setLoading] = useState(false);
  const health = healthFromMetrics(metrics.totalCalls, metrics.lastLatencyMs);

  const handleInvoke = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await invokeServiceOperation(metrics.serviceName);
    } catch (e) {
      console.error("Invoke failed", e);
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="glass-panel relative overflow-hidden p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-mint-200/20" />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-forest-900">
              {title}
            </h3>
            <p className="text-xs font-medium uppercase tracking-wider text-forest-600/70">
              {metrics.serviceName}
            </p>
          </div>
          <HealthPulse
            status={health}
            labels={{
              healthy: uiLabels.healthHealthy,
              degraded: uiLabels.healthDegraded,
              idle: uiLabels.healthIdle,
            }}
          />
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-white/40 px-3 py-2 backdrop-blur-sm">
            <dt className="text-forest-600/80">{uiLabels.calls}</dt>
            <dd className="font-semibold tabular-nums text-forest-900">
              <motion.span
                key={metrics.totalCalls}
                initial={{ opacity: 0.4, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {metrics.totalCalls}
              </motion.span>
            </dd>
          </div>
          <div className="rounded-xl bg-white/40 px-3 py-2 backdrop-blur-sm">
            <dt className="text-forest-600/80">{uiLabels.errors}</dt>
            <dd className="font-semibold tabular-nums text-forest-900">
              {metrics.errorCount ?? 0}
            </dd>
          </div>
          <div className="col-span-2 rounded-xl bg-white/40 px-3 py-2 backdrop-blur-sm">
            <dt className="text-forest-600/80">{uiLabels.lastLatency}</dt>
            <dd className="font-semibold tabular-nums text-forest-900">
              <motion.span
                key={metrics.lastLatencyMs}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {metrics.totalCalls === 0 ? "—" : `${metrics.lastLatencyMs} ms`}
              </motion.span>
            </dd>
          </div>
        </dl>

        <button
          onClick={handleInvoke}
          disabled={loading}
          className="mt-2 w-full rounded-xl bg-forest-800 py-2.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-forest-900 hover:shadow-forest-900/20 active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? uiLabels.invoking : uiLabels.invokeOp}
        </button>
      </div>
    </motion.article>
  );
}
