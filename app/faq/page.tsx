import ContentPage from '@/components/ContentPage';

export const metadata = { title: 'Frequently Asked Questions' };
const faqs = [
  ['What happens during an initial consultation?', 'An initial conversation is an opportunity to understand your goals, questions and current priorities. The scope, process, fees and any next steps should be explained before you decide to proceed. Confirm the actual consultation terms with Fund Care before publishing this page.'],
  ['Do I need to know exactly what I want before booking?', 'No. You can begin with a question or a goal. The purpose of an initial discussion is to understand your situation and determine whether the services offered are appropriate.'],
  ['Are calculator results guaranteed?', 'No. Calculator outputs are hypothetical illustrations based on the inputs and assumptions selected. Actual investment returns, interest rates, inflation, taxes and product terms can differ.'],
  ['Does Fund Care provide investment advice?', 'The exact services and advice that can be provided depend on the business model and applicable registrations or permissions. Confirm the legal entity, registrations and scope of service before relying on this statement.'],
  ['How is my personal information used?', 'Information submitted through the website should only be collected and used for clearly stated purposes, such as responding to an enquiry or managing a requested appointment. Read the Privacy Policy for the intended handling practices.'],
  ['Can I reschedule an appointment?', 'Contact Fund Care using the details confirmed by the business. The appointment workflow should be updated to support rescheduling and cancellation before this is advertised as an automated feature.'],
];
export default function FAQPage() {
  return <ContentPage eyebrow="Help centre" title="Questions before you begin." intro="Clear answers about the website, planning tools and the consultation process. Confirm business-specific details before launch.">
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {faqs.map(([q,a],i)=><details key={q} className="group py-6">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-xl text-[var(--ink)]"><span>{q}</span><span className="text-2xl text-[#b48c48] transition group-open:rotate-45">+</span></summary>
        <p className="mt-4 max-w-[760px] text-sm leading-7 text-muted">{a}</p>
      </details>)}
    </div>
  </ContentPage>;
}
