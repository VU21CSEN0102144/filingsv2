import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  goldWord,
  description,
  image,
  imageAlt,
  extra,
}: {
  eyebrow: string;
  title: string;
  goldWord?: string;
  description: string;
  image: string;
  imageAlt: string;
  extra?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 bg-navy-radial py-14 sm:py-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div>
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
            {eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] font-bold text-white sm:text-5xl">
            {title}
            {goldWord && (
              <>
                <br />
                <span className="text-gradient-gold">{goldWord}</span>
              </>
            )}
          </h1>
          <span className="mt-4 mb-5 block h-[3px] w-16 rounded-full bg-gold-500" />
          <p className="max-w-lg text-base leading-relaxed text-white/60">{description}</p>
          {extra}
        </div>
        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl border border-gold-500/20 shadow-2xl shadow-black/40 lg:max-w-none">
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
        </div>
      </div>
    </section>
  );
}
