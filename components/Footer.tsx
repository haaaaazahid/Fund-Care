import Link from 'next/link';
import { services } from '@/lib/services';

export default function Footer() {
  return (
    <>
      <div className="wrap relative z-10">
        <div className="flex flex-col items-start justify-between gap-7 rounded-[24px] bg-[#102b49] p-8 text-white shadow-2xl md:flex-row md:items-center md:p-12">
          <div>
            <div className="mb-3 text-[10px] font-semibold uppercase tracking-[.24em] text-[#d9bb78]">Your next chapter</div>
            <h2 className="max-w-[580px] font-serif text-3xl leading-tight md:text-4xl">Make room for a more considered financial future.</h2>
          </div>
          <Link href="/book-appointment" className="btn-gold shrink-0">Request a conversation ↗</Link>
        </div>
      </div>
      <footer className="mt-20 border-t border-[var(--line)] bg-[#07182c] pt-16 text-white/65">
        <div className="wrap">
          <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="font-serif text-2xl text-white">Fund Care<span className="text-[#d9bb78]">.</span></Link>
              <p className="mt-4 max-w-[280px] text-sm leading-6 text-white/50">Educational conversations about financial topics, protection concepts and long-term goals.</p>
              <p className="mt-5 max-w-[280px] text-xs leading-5 text-white/35">Website content is general information. Do not treat it as personalised investment, insurance, tax or legal advice. Verify the business’s relevant authorisations before engaging any regulated service.</p>
            </div>
            <div>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[.18em] text-[#d9bb78]">Explore</h3>
              <Link href="/services" className="footer-link">Services</Link>
              <Link href="/calculators" className="footer-link">Calculators</Link>
              <Link href="/insights" className="footer-link">Insights</Link>
              <Link href="/faq" className="footer-link">FAQs</Link>
            </div>
            <div>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[.18em] text-[#d9bb78]">Company</h3>
              <Link href="/about" className="footer-link">About Fund Care</Link>
              <Link href="/contact" className="footer-link">Contact</Link>
              <Link href="/book-appointment" className="footer-link">Book a consultation</Link>
            </div>
            <div>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[.18em] text-[#d9bb78]">Information</h3>
              <Link href="/privacy-policy" className="footer-link">Privacy policy</Link>
              <Link href="/terms" className="footer-link">Terms of use</Link>
              <Link href="/disclaimer" className="footer-link">Disclaimer</Link>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-white/35 md:flex-row">
            <span>© {new Date().getFullYear()} Fund Care. All rights reserved.</span>
            <span>All calculator outputs are hypothetical illustrations, not investment advice.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
