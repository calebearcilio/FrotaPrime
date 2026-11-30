import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import type { ChangeEvent } from "react";

export type SelectOption = {
  value: string;
  label: string;
};

export type AppSelectFieldProps = {
  id: string;
  name?: string;
  label: string;
  value: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  fieldSize?: "sm" | "md";
  className?: string;
  onChange: (value: string) => void;
};

const heightClasses: Record<NonNullable<AppSelectFieldProps["fieldSize"]>, string> = {
  sm: "[&_.MuiOutlinedInput-root]:h-[38px] [&_.MuiSelect-select]:text-[13px]",
  md: "[&_.MuiOutlinedInput-root]:h-[43px] [&_.MuiSelect-select]:text-sm",
};

export const AppSelectField = ({
  id,
  name,
  label,
  value,
  options,
  placeholder,
  disabled = false,
  required = false,
  fieldSize = "md",
  className = "",
  onChange,
}: AppSelectFieldProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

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
        name={name}
        select
        fullWidth
        value={value}
        disabled={disabled}
        required={required}
        onChange={handleChange}
        className={heightClasses[fieldSize]}
        slotProps={{
          select: {
            displayEmpty: Boolean(placeholder),
          },
        }}
      >
        {placeholder && (
          <MenuItem value="" disabled={required}>
            <span className="text-ink-placeholder">{placeholder}</span>
          </MenuItem>
        )}
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </div>
  );
};
