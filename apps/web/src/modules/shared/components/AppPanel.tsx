import Paper from "@mui/material/Paper";
import type { ReactNode } from "react";

type AppPanelProps = {
  eyebrow?: string;
  title?: string;
  headerAction?: ReactNode;
  children: ReactNode;
  className?: string;
};

export const AppPanel = ({
  eyebrow,
  title,
  headerAction,
  children,
  className = "",
}: AppPanelProps) => (
  <Paper
    component="section"
    className={`rounded-panel border border-border-panel bg-surface p-6.5 ${className}`}
  >
    {(eyebrow || title || headerAction) && (
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          {eyebrow && (
            <p className="mb-2 mt-0 text-[11px] font-bold uppercase tracking-[1.25px] text-ink-secondary">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="m-0 font-display text-[21px] font-semibold text-ink-heading">
              {title}
            </h2>
          )}
        </div>
        {headerAction && <div>{headerAction}</div>}
      </div>
    )}

    {children}
  </Paper>
);
