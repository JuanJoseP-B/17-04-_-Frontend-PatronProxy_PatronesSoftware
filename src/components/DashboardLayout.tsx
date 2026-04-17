import type { ReactNode } from "react";
import { uiLabels } from "../services/uiLabels";

type Props = {
  children: ReactNode;
  headerExtra?: ReactNode;
};

/**
 * Page shell: title band and responsive grid wrapper for dashboard sections.
 */
export function DashboardLayout({ children, headerExtra }: Props) {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <header className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl">
            {uiLabels.appTitle}
          </h1>
          <p className="mt-1 max-w-xl text-sm text-forest-700/85">
            {uiLabels.subtitle}
          </p>
          <p className="mt-2 text-xs text-forest-600/75">{uiLabels.refreshHint}</p>
        </div>
        {headerExtra}
      </header>
      {children}
    </div>
  );
}
