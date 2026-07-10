import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  variant?: "gold" | "outline-dark" | "outline-light" | "dark";
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

const VARIANT_CLASSES: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-sm",
  "outline-dark": "border border-navy-900/20 text-navy-900 hover:bg-navy-900/5",
  "outline-light": "border border-gold-400/50 text-white hover:bg-white/10",
  dark: "bg-navy-900 text-white hover:bg-navy-800",
};

const SIZE_CLASSES: Record<NonNullable<ButtonBaseProps["size"]>, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 whitespace-nowrap";

export function Button({
  variant = "gold",
  size = "md",
  className,
  children,
  href,
  target,
  onClick,
  type,
  disabled,
}: ButtonBaseProps & {
  href?: string;
  target?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const classes = cn(baseClasses, VARIANT_CLASSES[variant], SIZE_CLASSES[size], disabled && "opacity-60 pointer-events-none", className);

  if (href) {
    return (
      <Link href={href} target={target} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
