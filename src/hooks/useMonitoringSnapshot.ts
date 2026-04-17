import { useCallback, useEffect, useState } from "react";
import { fetchMonitoringSnapshot } from "../services/monitoringApi";
import type { MonitoringSnapshot } from "../services/monitoringTypes";

const POLL_MS = 2500;

type State = {
  data: MonitoringSnapshot | null;
  error: Error | null;
  loading: boolean;
};

/**
 * Polls the backend on an interval so latency and logs stay fresh for the dashboard.
 */
export function useMonitoringSnapshot() {
  const [state, setState] = useState<State>({
    data: null,
    error: null,
    loading: true,
  });

  const load = useCallback(async (signal?: AbortSignal) => {
    setState((s) => ({ ...s, loading: s.data === null, error: null }));
    try {
      const data = await fetchMonitoringSnapshot(signal);
      setState({ data, error: null, loading: false });
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setState((s) => ({
        data: s.data,
        error: e instanceof Error ? e : new Error("Unknown error"),
        loading: false,
      }));
    }
  }, []);

  useEffect(() => {
    const ac = new AbortController();
    void load(ac.signal);
    const id = window.setInterval(() => {
      void load();
    }, POLL_MS);
    return () => {
      ac.abort();
      window.clearInterval(id);
    };
  }, [load]);

  return { ...state, refetch: () => load() };
}
