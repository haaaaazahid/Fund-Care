"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const services = ["Investment planning", "Mutual funds", "Retirement", "Insurance", "Tax planning", "Goal planning"];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => reduce ? {} : {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .7, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
  return (
    <section className="relative isolate overflow-hidden bg-[#081b33] text-white">
      <div className="hero-grid pointer-events-none absolute inset-0" />
      <div className="hero-orb pointer-events-none absolute -right-40 -top-40 h-[680px] w-[680px] rounded-full" />
      <div className="wrap relative grid min-h-0 items-center gap-10 py-14 md:min-h-[690px] md:gap-14 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div className="relative z-10">
          <motion.div {...rise(.05)} className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-[.22em] text-[#e4cb91]">
            <span className="eyebrow-dot" /> Financial clarity for every chapter
          </motion.div>
          <motion.h1 {...rise(.16)} className="max-w-[760px] font-serif text-[clamp(2.85rem,11vw,4.4rem)] leading-[1.02] tracking-[-.055em] md:text-[clamp(3.3rem,7vw,6.7rem)] md:leading-[.98]">
            Your future deserves <em className="font-normal text-[#d9bb78]">a plan.</em>
          </motion.h1>
          <motion.p {...rise(.28)} className="mt-5 max-w-[550px] text-sm leading-7 text-white/70 sm:mt-8 sm:text-base sm:leading-8 md:text-lg">
            Bring your goals, priorities and questions into focus. Explore a more considered approach to investing, protection and long-term financial planning.
          </motion.p>
          <motion.div {...rise(.4)} className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
            <Link href="/book-appointment" className="btn-gold">Arrange a consultation <span aria-hidden>↗</span></Link>
            <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#d9bb78] hover:bg-white/[.06]">Explore our services</Link>
          </motion.div>
          <motion.div {...rise(.52)} className="mt-9 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/15 pt-5 text-[11px] text-white/65 sm:mt-14 sm:gap-x-7 sm:pt-6 sm:text-xs">
            <span className="flex items-center gap-2"><span className="eyebrow-dot" /> Goal-led conversations</span>
            <span className="flex items-center gap-2"><span className="eyebrow-dot" /> Clear planning process</span>
            <span className="flex items-center gap-2"><span className="eyebrow-dot" /> Informed decisions</span>
          </motion.div>
        </div>

        <motion.div {...rise(.35)} className="relative mx-auto hidden w-full max-w-[530px] md:block">
          <div className="absolute -inset-7 rounded-[36px] border border-white/10" />
          <div className="surface-panel relative overflow-hidden rounded-[28px] p-7 md:p-9">
            <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-[#c8a45d]/10 blur-3xl" />
            <div className="relative flex items-start justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[.2em] text-white/45">A more intentional approach</div>
                <div className="mt-2 font-serif text-3xl">Start with what matters.</div>
              </div>
              <span className="rounded-full border border-[#d9bb78]/30 px-3 py-1 text-[10px] uppercase tracking-widest text-[#e3c987]">Your goals</span>
            </div>
            <div className="relative mt-9 rounded-2xl border border-white/10 bg-white/[.045] p-5">
              <div className="flex items-center justify-between text-xs text-white/55"><span>Planning priorities</span><span>01 — 06</span></div>
              <div className="mt-5 space-y-4">
                {services.map((item, i) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d9bb78]/25 font-serif text-xs text-[#e0c47f]">0{i+1}</span>
                    <span className="flex-1 text-sm text-white/80">{item}</span>
                    <span className="h-px w-10 bg-gradient-to-r from-[#c8a45d]/70 to-transparent" />
                  </div>
                ))}
              </div>
            </div>
            <div className="relative mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
                <div className="text-[10px] uppercase tracking-widest text-white/40">First step</div>
                <div className="mt-2 font-serif text-xl text-[#e3c987]">Understand</div>
                <p className="mt-1 text-xs leading-5 text-white/50">Your goals and current position.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
                <div className="text-[10px] uppercase tracking-widest text-white/40">Then</div>
                <div className="mt-2 font-serif text-xl text-[#e3c987]">Build</div>
                <p className="mt-1 text-xs leading-5 text-white/50">A plan around your priorities.</p>
              </div>
            </div>
            <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] uppercase tracking-[.16em] text-white/35">
              <span>Fund Care · Planning framework</span><span>Illustrative process</span>
            </div>
          </div>
          <div className="float-slow absolute -bottom-7 -left-7 hidden rounded-2xl border border-[#c8a45d]/25 bg-[#102b49] px-5 py-4 shadow-2xl sm:block">
            <div className="text-[10px] uppercase tracking-widest text-white/45">A long-term view</div>
            <div className="mt-1 font-serif text-xl text-[#e3c987]">Clarity over noise.</div>
          </div>
        </motion.div>
        <div className="flex flex-wrap gap-2 md:hidden">
          {["Goal-led planning", "Clear next steps", "Informed decisions"].map((item) => (
            <span key={item} className="rounded-full border border-white/20 bg-white/[.06] px-3 py-2 text-[11px] text-white/80">{item}</span>
          ))}
        </div>
      </div>
      <div className="relative border-t border-white/10 py-4 sm:py-5">
        <div className="wrap overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.22em] text-white/35">
            {[...services, ...services].map((s, i) => <span key={`${s}-${i}`} className="flex items-center gap-10">{s}<i className="h-1 w-1 rounded-full bg-[#c8a45d]" /></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
