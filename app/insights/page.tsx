import Link from 'next/link';
import ContentPage from '@/components/ContentPage';
export const metadata = { title: 'Insights' };
const posts = [
 ['saving-more-isnt-a-plan', "Why 'saving more' isn't a plan", 'Turn a savings intention into a measurable goal with a target, timeline and repeatable process.', 'Planning'],
 ['cost-of-waiting-to-start-a-sip', 'The real cost of waiting one more year to start a SIP', 'Understand the role of time and compounding without treating an illustration as a return promise.', 'Investing'],
 ['term-insurance-vs-investment-linked-insurance', 'Term insurance vs. investment-linked insurance', 'Separate financial protection from long-term investing.', 'Protection'],
];
export default function InsightsPage() {
 return <ContentPage eyebrow="Ideas for the long term" title="Notes on planning, not predictions on markets." intro="Educational perspectives on saving, investing, protection and the decisions that shape a financial plan.">
  <div className="grid gap-4 md:grid-cols-2">{posts.map(([slug,title,desc,category],i)=><Link key={slug} href={`/insights/${slug}`} className="feature-card group p-7 md:p-8">
   <div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#a27e42]">{category}</span><span className="font-serif text-sm text-muted">0{i+1}</span></div>
   <h2 className="mt-12 font-serif text-2xl leading-tight text-[var(--ink)]">{title}</h2><p className="mt-4 text-sm leading-7 text-muted">{desc}</p>
   <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#a27e42]">Read insight <span className="transition group-hover:translate-x-1">→</span></span>
  </Link>)}</div><p className="mt-8 text-xs leading-6 text-muted">Articles are general educational material, not individual investment, insurance, tax or legal advice.</p>
 </ContentPage>;
}
