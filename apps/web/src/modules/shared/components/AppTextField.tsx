import TextField from "@mui/material/TextField";
import type { TextFieldProps } from "@mui/material/TextField";

export type AppTextFieldProps = Omit<
  TextFieldProps,
  "variant" | "label" | "size"
> & {
  id: string;
  label: string;
  fieldSize?: "sm" | "md" | "lg";
  errorMessage?: string;
};

const heightClasses: Record<NonNullable<AppTextFieldProps["fieldSize"]>, string> = {
  sm: "[&_.MuiOutlinedInput-root]:h-[38px]",
  md: "[&_.MuiOutlinedInput-root]:h-[43px]",
  lg: "[&_.MuiOutlinedInput-root]:h-[48px]",
};

export const AppTextField = ({
  id,
  label,
  fieldSize = "md",
  errorMessage,
  error,
  className = "",
  slotProps,
  ...props
}: AppTextFieldProps) => {
  const hasError = Boolean(error || errorMessage);
  const errorId = hasError ? `${id}-error` : undefined;

  return (
    <div className={`grid gap-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="text-[13px] font-semibold leading-snug text-ink-label"
      >
        {label}
      </label>

      <TextField
        id={id}
        variant="outlined"
        fullWidth
        error={hasError}
        className={heightClasses[fieldSize]}
        slotProps={{
          ...slotProps,
          htmlInput: {
            "aria-invalid": hasError || undefined,
            "aria-describedby": errorId,
            ...(typeof slotProps?.htmlInput === "object"
              ? slotProps.htmlInput
              : {}),
          },
        }}
        {...props}
      />

      {errorMessage && (
        <span id={errorId} className="text-xs font-semibold text-danger-ink">
          {errorMessage}
        </span>
      )}
    </div>
  );
};
