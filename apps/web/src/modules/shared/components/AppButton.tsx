import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import type { ButtonProps } from "@mui/material/Button";

export type AppButtonTone = "primary" | "outline" | "action";

export type AppButtonProps = Omit<ButtonProps, "variant" | "color"> & {
  tone?: AppButtonTone;
  isLoading?: boolean;
  loadingLabel?: string;
};

const toneStyles: Record<AppButtonTone, { muiVariant: ButtonProps["variant"]; classes: string }> = {
  primary: {
    muiVariant: "contained",
    classes:
      "min-h-[46px] bg-forest-800 px-5 text-sm font-bold text-white hover:-translate-y-px hover:bg-forest-650 disabled:cursor-wait disabled:bg-forest-800/70 disabled:text-white/90",
  },
  outline: {
    muiVariant: "outlined",
    classes:
      "min-h-[36px] border-border-input bg-transparent px-3.5 text-xs font-bold text-neutral-ink hover:border-forest-600 hover:bg-surface-hover",
  },
  action: {
    muiVariant: "contained",
    classes:
      "min-h-[32px] border border-forest-600 bg-forest-800 px-3 text-xs font-bold text-white hover:bg-forest-650 disabled:cursor-wait disabled:bg-forest-800/70 disabled:text-white/90",
  },
};

export const AppButton = ({
  tone = "primary",
  isLoading = false,
  loadingLabel,
  disabled,
  children,
  className = "",
  startIcon,
  ...props
}: AppButtonProps) => {
  const { muiVariant, classes } = toneStyles[tone];

  return (
    <Button
      variant={muiVariant}
      disabled={disabled || isLoading}
      startIcon={
        isLoading ? (
          <CircularProgress size={14} color="inherit" thickness={5} />
        ) : (
          startIcon
        )
      }
      className={`rounded-control normal-case shadow-none ${classes} ${className}`}
      {...props}
    >
      {isLoading && loadingLabel ? loadingLabel : children}
    </Button>
  );
};
