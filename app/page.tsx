import Link from 'next/link';
import Hero from '@/components/Hero';
import { Reveal } from '@/components/HomeSections';
import { services } from '@/lib/services';

const planningSteps = [
  ['Listen', 'Understand your priorities, responsibilities and the decisions in front of you.'],
  ['Clarify', 'Bring structure to your goals, time horizons and financial questions.'],
  ['Plan', 'Explore an approach that reflects your circumstances and risk considerations.'],
  ['Review', 'Revisit the plan as your life, needs and circumstances evolve.'],
];

const tools = [
  ['SIP calculator', 'Explore how regular contributions may accumulate over time.', 'sip'],
  ['Retirement planner', 'Estimate the savings required for a future income goal.', 'retirement'],
  ['Goal planner', 'Work backwards from a target and a time horizon.', 'goal'],
  ['EMI calculator', 'Understand the monthly repayment on a loan.', 'emi'],
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="section-kicker">A considered approach</div>
            <h2 className="max-w-[480px] font-serif text-4xl leading-[1.12] tracking-tight text-[var(--ink)] md:text-5xl">
              Financial decisions deserve more than guesswork.
            </h2>
          </Reveal>
          <Reveal className="lg:pt-3">
            <p className="max-w-[690px] text-lg leading-8 text-muted">
              A financial plan should begin with your life: the people you care for, the goals you are working towards and the uncertainty you need to prepare for. Fund Care brings key planning conversations into one place, helping you explore your next steps with greater clarity.
            </p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[var(--ink)]">Learn about our approach <span className="text-[#b48c48]">↗</span></Link>
          </Reveal>
        </div>
      </section>

      <section id="services" className="border-y border-[var(--line)] bg-[var(--surface)] py-20 md:py-28">
        <div className="wrap">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[620px]">
              <div className="section-kicker">What we can help you explore</div>
              <h2 className="font-serif text-4xl leading-tight tracking-tight text-[var(--ink)] md:text-5xl">One connected view of your financial life.</h2>
            </div>
            <Link href="/services" className="btn-outline shrink-0">View all services <span>↗</span></Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.slug}>
                <Link href={`/services#${s.slug}`} className="feature-card group block h-full p-6 md:p-7">
                  <div className="mb-10 flex items-center justify-between">
                    <span className="font-serif text-sm text-[#b48c48]">0{i + 1}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition group-hover:border-[#c8a45d] group-hover:text-[#b48c48]">↗</span>
                  </div>
                  <h3 className="font-serif text-[21px] text-[var(--ink)]">{s.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{s.description}</p>
                  <span className="mt-6 block text-xs font-semibold uppercase tracking-[.12em] text-[#a27e42]">Explore service</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#0b2340] py-20 text-white md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal>
            <div className="section-kicker !text-[#d9bb78]">The process</div>
            <h2 className="max-w-[470px] font-serif text-4xl leading-[1.1] tracking-tight md:text-5xl">A thoughtful process. A clearer next step.</h2>
            <p className="mt-6 max-w-[430px] leading-7 text-white/55">Good planning is not a one-time transaction. It is a structured conversation that can evolve as your circumstances change.</p>
            <Link href="/book-appointment" className="btn-gold mt-8">Start a conversation <span>↗</span></Link>
          </Reveal>
          <div className="space-y-0">
            {planningSteps.map(([title, desc], i) => (
              <Reveal key={title}>
                <div className="grid grid-cols-[54px_1fr] gap-5 border-t border-white/15 py-7">
                  <span className="font-serif text-lg text-[#d9bb78]">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl">{title}</h3>
                    <p className="mt-2 max-w-[510px] text-sm leading-6 text-white/55">{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="calculators" className="py-20 md:py-28">
        <div className="wrap">
          <Reveal className="mb-12 max-w-[650px]">
            <div className="section-kicker">Planning tools</div>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-[var(--ink)] md:text-5xl">Explore the numbers behind your goals.</h2>
            <p className="mt-4 leading-7 text-muted">Use these calculators to explore hypothetical scenarios. Results depend on the assumptions you enter and are not a promise or prediction of returns.</p>
          </Reveal>
          <div className="grid gap-3 md:grid-cols-2">
            {tools.map(([title, desc, slug], i) => (
              <Reveal key={slug}>
                <Link href={`/calculators#${slug}`} className="group flex items-center gap-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[#c8a45d] md:p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--gold-pale)] font-serif text-lg text-[#a27e42]">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-xl text-[var(--ink)]">{title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{desc}</span>
                  </span>
                  <span className="text-xl text-[#a27e42] transition group-hover:translate-x-1">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Link href="/calculators" className="btn-outline mt-8">Explore all calculators <span>↗</span></Link>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[#f0ece2] py-20 dark:bg-[#0d2037] md:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <Reveal>
            <div className="section-kicker">Start with a conversation</div>
            <h2 className="max-w-[700px] font-serif text-4xl leading-tight tracking-tight text-[#10243b] dark:text-white md:text-5xl">You do not need every answer before you begin.</h2>
            <p className="mt-4 max-w-[600px] leading-7 text-[#5d6875] dark:text-white/55">Bring your questions. The first step is understanding what matters to you.</p>
          </Reveal>
          <Reveal><Link href="/book-appointment" className="btn-gold whitespace-nowrap">Request a conversation <span>↗</span></Link></Reveal>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <div className="section-kicker">Learn and understand</div>
            <h2 className="font-serif text-4xl leading-tight text-[var(--ink)] md:text-5xl">Better questions lead to better conversations.</h2>
            <p className="mt-5 leading-7 text-muted">Explore educational material about planning, saving, investing and protecting the things that matter.</p>
            <Link href="/insights" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold">Browse insights <span className="text-[#b48c48]">↗</span></Link>
          </Reveal>
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/insights" className="feature-card p-7">
                <div className="text-[10px] uppercase tracking-[.2em] text-[#a27e42]">Planning basics</div>
                <h3 className="mt-12 font-serif text-2xl text-[var(--ink)]">Build a financial plan around real goals.</h3>
                <span className="mt-6 block text-sm text-muted">Explore educational insights ↗</span>
              </Link>
              <Link href="/faq" className="feature-card bg-[#102b49] p-7 text-white">
                <div className="text-[10px] uppercase tracking-[.2em] text-[#d9bb78]">Common questions</div>
                <h3 className="mt-12 font-serif text-2xl">Know what to expect before you start.</h3>
                <span className="mt-6 block text-sm text-white/55">Visit the FAQ ↗</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
