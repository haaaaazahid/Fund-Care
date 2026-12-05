import ContentPage from '@/components/ContentPage';
import Link from 'next/link';
export const metadata = { title: 'About Fund Care' };
const principles = [
 ['Start with the person', 'A useful planning conversation begins with the individual, family, goals and responsibilities involved.'],
 ['Make the assumptions visible', 'Financial projections depend on assumptions. Those assumptions should be explained rather than hidden behind a single number.'],
 ['Understand the trade-offs', 'Every financial decision involves trade-offs around risk, time, liquidity, cost and flexibility.'],
 ['Review as life changes', 'A plan may need to change when income, responsibilities, priorities or circumstances change.'],
];
export default function AboutPage() {
 return <ContentPage eyebrow="About Fund Care" title="A calmer way to think about money." intro="Fund Care is presented as a financial planning platform focused on bringing structure and clarity to important money decisions. The business story, team and credentials should be completed with verified information before launch.">
  <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
   <div><div className="section-kicker">Our philosophy</div><h2 className="font-serif text-3xl leading-tight text-[var(--ink)]">Clarity before complexity.</h2><p className="mt-4 text-sm leading-7 text-muted">A strong financial plan should be understandable to the person expected to follow it. It should connect decisions to goals and make uncertainty visible.</p><Link href="/services" className="mt-6 inline-flex text-sm font-semibold text-[#a27e42]">Explore services ↗</Link></div>
   <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">{principles.map(([title,desc],i)=><div key={title} className="grid grid-cols-[40px_1fr] gap-4 py-6"><span className="font-serif text-sm text-[#a27e42]">0{i+1}</span><div><h3 className="font-serif text-xl text-[var(--ink)]">{title}</h3><p className="mt-2 text-sm leading-7 text-muted">{desc}</p></div></div>)}</div>
  </div>
  <div className="mt-16 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 md:p-9"><div className="section-kicker">Business information to complete</div><h2 className="font-serif text-2xl text-[var(--ink)]">Make the people and credentials behind Fund Care visible.</h2><p className="mt-3 text-sm leading-7 text-muted">Add the legal business name, founder and team biographies, professional qualifications, applicable registrations, service scope, operating location and actual experience. Do not publish unverified client counts, assets under management or regulatory claims.</p></div>
 </ContentPage>;
}
