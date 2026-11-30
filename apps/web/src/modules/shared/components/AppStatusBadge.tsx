import Chip from "@mui/material/Chip";

export type StatusBadgeTone = "available" | "unavailable" | "finalized";

type AppStatusBadgeProps = {
  label: string;
  tone: StatusBadgeTone;
  className?: string;
};

const toneClasses: Record<StatusBadgeTone, string> = {
  available: "bg-success-badge text-success-ink",
  unavailable: "bg-danger-badge text-danger-ink",
  finalized: "bg-neutral-badge text-neutral-ink",
};

export const AppStatusBadge = ({
  label,
  tone,
  className = "",
}: AppStatusBadgeProps) => (
  <Chip
    label={label}
    size="small"
    className={`h-6 rounded-full text-[11px] font-bold [&_.MuiChip-label]:px-2.5 ${toneClasses[tone]} ${className}`}
  />
);
