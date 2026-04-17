import { motion } from "framer-motion";
import { uiLabels } from "../services/uiLabels";
import type { AuditEntry } from "../services/monitoringTypes";

type Props = {
  entries: AuditEntry[];
  serviceTitles: Record<string, string>;
};

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat("es", {
      dateStyle: "short",
      timeStyle: "medium",
    }).format(d);
  } catch {
    return iso;
  }
}

/**
 * Scrollable list of recent proxy audit rows (timestamp, service, operation, latency).
 */
export function ProxyLogsPanel({ entries, serviceTitles }: Props) {
  return (
    <motion.section
      layout
      className="glass-panel flex max-h-[420px] flex-col p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, delay: 0.05 }}
    >
      <h2 className="mb-1 text-base font-semibold text-forest-900">
        {uiLabels.logsSection}
      </h2>
      <p className="mb-4 text-xs leading-relaxed text-forest-700/80">
        {uiLabels.logsDescription}
      </p>
      {entries.length === 0 ? (
        <p className="rounded-xl bg-white/35 px-4 py-8 text-center text-sm text-forest-700/75">
          {uiLabels.noLogs}
        </p>
      ) : (
        <div className="min-h-0 flex-1 overflow-auto rounded-xl border border-white/40 bg-white/25">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-white/55 backdrop-blur-md">
              <tr className="text-xs font-semibold uppercase tracking-wide text-forest-700/90">
                <th className="px-4 py-3">{uiLabels.timestamp}</th>
                <th className="px-4 py-3">{uiLabels.service}</th>
                <th className="px-4 py-3">{uiLabels.operation}</th>
                <th className="px-4 py-3 text-right">{uiLabels.latency}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((row, i) => (
                <motion.tr
                  key={`${row.timestamp}-${row.serviceName}-${row.operationName}-${i}`}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(i * 0.02, 0.2) }}
                  className="border-t border-white/30 text-forest-800"
                >
                  <td className="whitespace-nowrap px-4 py-2.5 text-xs text-forest-700">
                    {formatTime(row.timestamp)}
                  </td>
                  <td className="px-4 py-2.5 text-xs font-medium">
                    {serviceTitles[row.serviceName] ?? row.serviceName}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-forest-800">
                    {row.operationName}
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums text-xs">
                    {row.latencyMs} ms
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.section>
  );
}
