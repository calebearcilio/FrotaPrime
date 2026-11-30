type BrandMarkProps = {
  size?: "sm" | "md";
  tone?: "dark" | "light";
  className?: string;
};

export const BrandMark = ({
  size = "md",
  tone = "dark",
  className = "",
}: BrandMarkProps) => {
  const symbolSize = size === "sm" ? "h-[34px] w-[34px]" : "h-[38px] w-[38px]";
  const textClass =
    size === "sm" ? "text-[17px] gap-2.5" : "text-[19px] gap-[11px]";
  const colorClass = tone === "light" ? "text-[#f5f7f1]" : "text-ink-primary";

  return (
    <span
      className={`inline-flex items-center font-display font-semibold ${textClass} ${colorClass} ${className}`}
    >
      <span
        className={`grid place-items-center rounded-control bg-lime-brand text-[13px] font-bold text-ink-primary ${symbolSize}`}
      >
        FP
      </span>
      <span>FrotaPrime</span>
    </span>
  );
};
