import { motion } from "framer-motion";
import { uiLabels } from "../services/uiLabels";
import type { ServiceMetrics } from "../services/monitoringTypes";

type Props = {
  services: ServiceMetrics[];
  serviceTitles: Record<string, string>;
};

const CAP_MS = 220;

/**
 * Simple comparative latency bars (avg ms) — avoids a chart library while staying readable.
 */
export function LatencyMetricsPanel({ services, serviceTitles }: Props) {
  const maxAvg = Math.max(
    CAP_MS,
    ...services.map((s) => s.averageLatencyMs || 0),
    1
  );

  return (
    <motion.section
      layout
      className="glass-panel p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <h2 className="mb-5 text-base font-semibold text-forest-900">
        {uiLabels.metricsSection}
      </h2>
      <ul className="flex flex-col gap-4">
        {services.map((s) => {
          const pct = Math.min(100, (s.averageLatencyMs / maxAvg) * 100);
          const label = serviceTitles[s.serviceName] ?? s.serviceName;
          return (
            <li key={s.serviceName}>
              <div className="mb-1 flex justify-between text-xs font-medium text-forest-700">
                <span>{label}</span>
                <span className="tabular-nums text-forest-600">
                  {s.totalCalls === 0
                    ? "—"
                    : `${s.averageLatencyMs.toFixed(1)} ms`}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/50 ring-1 ring-white/60">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-mint-300 via-emerald-soft to-emerald-deep"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ type: "spring", stiffness: 140, damping: 22 }}
                />
              </div>
              <p className="mt-0.5 text-[11px] text-forest-600/70">
                {uiLabels.avgLatency}:{" "}
                <span className="tabular-nums font-medium text-forest-700">
                  {s.totalCalls === 0 ? "—" : `${s.averageLatencyMs.toFixed(1)} ms`}
                </span>
                {" · "}
                {uiLabels.errors}:{" "}
                <span className="tabular-nums font-medium text-forest-700">
                  {s.errorCount ?? 0}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}
