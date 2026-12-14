import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-full font-medium whitespace-nowrap select-none transition-[background-color,border-color,box-shadow,transform,color] duration-200 ease-out active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 min-h-11";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-bg hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_12px_32px_-12px_rgba(168,85,247,0.55)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.4),0_16px_40px_-10px_rgba(168,85,247,0.75)]",
  secondary:
    "border border-line-strong bg-white/[0.03] text-ink hover:bg-white/[0.08] hover:border-white/30",
  ghost: "text-muted hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "pl-4 pr-1.5 text-sm py-1.5",
  md: "pl-5 pr-1.5 text-[0.95rem] py-1.5",
  lg: "pl-7 pr-2 text-base py-2",
};

type Common = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
  children,
  href,
  ...rest
}: Common & { href?: string } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${arrow ? "" : "pr-5"} ${className}`;
  const iconBox =
    variant === "primary"
      ? "bg-violet text-white"
      : "bg-white/10 text-ink group-hover:bg-white/15";
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden
          className={`grid size-8 place-items-center rounded-full transition-transform duration-300 ease-out group-hover:translate-x-0.5 ${iconBox}`}
        >
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" />
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}
