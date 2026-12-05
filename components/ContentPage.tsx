import { ReactNode } from 'react';

export default function ContentPage({
  eyebrow, title, intro, children,
}: { eyebrow: string; title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)] bg-[#0b2340] py-20 text-white md:py-28">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="wrap relative">
          <div className="mb-5 text-[11px] font-semibold uppercase tracking-[.24em] text-[#d9bb78]">{eyebrow}</div>
          <h1 className="max-w-[850px] font-serif text-4xl leading-[1.08] tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-[680px] text-base leading-8 text-white/65 md:text-lg">{intro}</p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="wrap max-w-[900px]">{children}</div>
      </section>
    </>
  );
}
