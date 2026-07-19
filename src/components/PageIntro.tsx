type PageIntroProps = {
  kicker: string;
  title: string;
  description: string;
};

export function PageIntro({ kicker, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line/70 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 grid-atmosphere opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5 pb-12 md:px-8 md:pb-16">
        <p className="animate-rise text-xs font-semibold uppercase tracking-[0.18em] text-cardinal">
          {kicker}
        </p>
        <h1 className="animate-rise-delay-1 mt-3 max-w-3xl text-4xl leading-[1.05] text-ink md:text-5xl">
          {title}
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-slate md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
