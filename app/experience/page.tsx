import ContentPage from '@/components/ContentPage';
import Link from 'next/link';

export const metadata = { title: 'Experience' };

const stages = [
  {
    number: '01',
    title: 'Understand your position',
    description: 'Start with your current financial picture, responsibilities, priorities and the questions you need answered.',
  },
  {
    number: '02',
    title: 'Connect decisions to goals',
    description: 'Bring short-, medium- and long-term goals into one view, while considering the time and flexibility each goal requires.',
  },
  {
    number: '03',
    title: 'Make trade-offs clear',
    description: 'Discuss risk, liquidity, costs and uncertainty in plain language so decisions are based on more than headline returns.',
  },
  {
    number: '04',
    title: 'Review as life changes',
    description: 'Revisit assumptions and priorities when income, family responsibilities or plans change.',
  },
];

export default function ExperiencePage() {
  return (
    <ContentPage
      eyebrow="The Fund Care experience"
      title="A process built around your financial life."
      intro="Financial planning is not a single product or one-time decision. It is a series of informed conversations that connect your priorities with practical next steps."
    >
      <div className="mb-14 grid gap-5 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="section-kicker">What to expect</div>
          <h2 className="font-serif text-3xl leading-tight text-[var(--ink)]">Clear steps. Informed decisions.</h2>
        </div>
        <p className="text-sm leading-7 text-muted">
          The experience should help you understand your options, the assumptions behind a plan and the trade-offs involved. Recommendations should always reflect your circumstances and be explained before you make a decision.
        </p>
      </div>

      <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {stages.map((stage) => (
          <article key={stage.number} className="grid gap-3 py-7 md:grid-cols-[64px_1fr] md:gap-6">
            <span className="font-serif text-lg text-[#a27e42]">{stage.number}</span>
            <div>
              <h3 className="font-serif text-2xl text-[var(--ink)]">{stage.title}</h3>
              <p className="mt-2 max-w-[650px] text-sm leading-7 text-muted">{stage.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 md:p-9">
        <div className="section-kicker">A note on our experience</div>
        <h2 className="font-serif text-2xl text-[var(--ink)]">Trust should be supported by verifiable facts.</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          Fund Care should publish team biographies, qualifications, registrations and measurable track-record claims only after they have been verified. No client counts, assets under management or years-in-business figures are presented here without supporting information.
        </p>
        <Link href="/about" className="mt-6 inline-flex text-sm font-semibold text-[#a27e42]">Learn more about Fund Care ↗</Link>
      </div>
    </ContentPage>
  );
}
