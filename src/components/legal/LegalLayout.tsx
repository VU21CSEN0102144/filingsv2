import { Container } from "@/components/ui/Container";

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="bg-navy-950 bg-navy-radial py-14 sm:py-16">
        <Container>
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
            Legal
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-white/50">Last updated: {updated}</p>
        </Container>
      </section>
      <section className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-6 text-[0.95rem] leading-relaxed text-navy-900/70 [&_h2]:mt-4 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-navy-900 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1">
            {children}
          </div>
        </Container>
      </section>
    </>
  );
}
