import { Headset, Phone, MessageCircle, type LucideIcon } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { SITE, whatsappLink } from "@/lib/constants";

type CtaAction = {
  label: string;
  href: string;
  variant: "gold" | "outline-light";
  target?: string;
  icon?: LucideIcon;
};

export function CtaBanner({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: CtaAction[];
}) {
  const buttons: CtaAction[] =
    actions ?? [
      { label: "WhatsApp Us", href: whatsappLink(), variant: "gold", target: "_blank", icon: MessageCircle },
      { label: "Call Now", href: SITE.phoneHref, variant: "outline-light", icon: Phone },
    ];

  return (
    <section className="py-6 sm:py-10">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-gold-500/30 bg-navy-900 bg-navy-radial px-6 py-8 sm:flex-row sm:justify-between sm:px-10">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
              <Headset className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-serif text-xl font-semibold text-white sm:text-2xl">{title}</p>
              <p className="mt-1 text-sm text-white/70">{description}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {buttons.map((action, i) => (
              <div key={action.label} className="flex items-center gap-3">
                {i > 0 && buttons.length > 2 && <span className="text-white/40">or</span>}
                <Button href={action.href} target={action.target} variant={action.variant}>
                  {action.icon && <action.icon className="h-4 w-4" strokeWidth={1.75} />}
                  {action.label}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
