import Alert from "@mui/material/Alert";
import type { ReactNode } from "react";

export type AppAlertTone = "success" | "error" | "info";

type AppAlertProps = {
  tone: AppAlertTone;
  children: ReactNode;
  className?: string;
};

const toneClasses: Record<AppAlertTone, string> = {
  success: "border-l-success-border bg-success-bg text-success-ink",
  error: "border-l-danger-border bg-danger-bg text-danger-ink",
  info: "border-l-forest-600 bg-surface-hover text-forest-850",
};

export const AppAlert = ({ tone, children, className = "" }: AppAlertProps) => {
  const role = tone === "error" ? "alert" : "status";

  return (
    <Alert
      icon={false}
      severity={tone}
      role={role}
      className={`rounded-none border-0 border-l-[3px] px-3.5 py-2.5 text-[13px] leading-[1.45] [&_.MuiAlert-message]:w-full [&_.MuiAlert-message]:p-0 ${toneClasses[tone]} ${className}`}
    >
      {children}
    </Alert>
  );
};
