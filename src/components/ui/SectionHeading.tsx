import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "section-label text-xs font-semibold tracking-[0.2em] uppercase",
            dark ? "text-gold-400" : "text-gold-600"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-3xl leading-tight font-semibold sm:text-4xl md:text-[2.6rem]",
          dark ? "text-white" : "text-navy-900"
        )}
      >
        {title}
      </h2>
      <span className="h-[3px] w-16 rounded-full bg-gold-500" />
      {description && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed",
            dark ? "text-white/70" : "text-navy-900/60"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
