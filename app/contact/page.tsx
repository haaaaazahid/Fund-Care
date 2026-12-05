import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import ContentPage from '@/components/ContentPage';
export const metadata = { title: 'Contact' };
export default function ContactPage() {
 return <ContentPage eyebrow="Contact Fund Care" title="Start with a conversation." intro="Tell us what you are planning for, what questions you have or which financial topic you would like to understand. Use the form to send an enquiry.">
  <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
   <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8"><ContactForm /></div>
   <div className="space-y-4">
    <div className="rounded-2xl bg-[#102b49] p-7 text-white"><div className="text-[10px] uppercase tracking-[.2em] text-[#d9bb78]">Prefer a scheduled conversation?</div><h2 className="mt-4 font-serif text-2xl">Choose a time to connect.</h2><p className="mt-3 text-sm leading-6 text-white/55">Submit an appointment request and the team can follow up on availability.</p><Link href="/book-appointment" className="btn-gold mt-6">Request a discussion ↗</Link></div>
    <div className="rounded-2xl border border-[var(--line)] p-7"><h2 className="font-serif text-xl text-[var(--ink)]">Business contact details</h2><p className="mt-3 text-sm leading-7 text-muted">The business phone number, email, office address and operating hours have not been supplied in the project files. Add verified details before publishing them here.</p></div>
   </div>
  </div>
 </ContentPage>;
}
