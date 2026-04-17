import { motion } from "framer-motion";
import type { HealthStatus } from "../services/monitoringTypes";

type Props = {
  status: HealthStatus;
  labels: {
    healthy: string;
    degraded: string;
    idle: string;
  };
};

const statusStyles: Record<
  HealthStatus,
  { ring: string; core: string; labelKey: keyof Props["labels"] }
> = {
  healthy: {
    ring: "bg-emerald-400/30",
    core: "bg-emerald-500",
    labelKey: "healthy",
  },
  degraded: {
    ring: "bg-amber-400/25",
    core: "bg-amber-500",
    labelKey: "degraded",
  },
  idle: {
    ring: "bg-slate-400/20",
    core: "bg-slate-400",
    labelKey: "idle",
  },
};

/**
 * Animated health orb; spring transition keeps updates smooth when polling refreshes metrics.
 */
export function HealthPulse({ status, labels }: Props) {
  const cfg = statusStyles[status];
  return (
    <div className="flex items-center gap-2">
      <motion.div
        className={`relative flex h-3 w-3 items-center justify-center rounded-full ${cfg.ring}`}
        layout
        animate={{ scale: status === "healthy" ? [1, 1.12, 1] : 1 }}
        transition={{
          duration: status === "healthy" ? 2.2 : 0.35,
          repeat: status === "healthy" ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${cfg.core} shadow-sm`}
          aria-hidden
        />
      </motion.div>
      <span className="text-xs font-medium text-forest-800/80">
        {labels[cfg.labelKey]}
      </span>
    </div>
  );
}
