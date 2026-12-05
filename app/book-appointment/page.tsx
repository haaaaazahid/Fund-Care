import BookingFlow from '@/components/BookingFlow';

export const metadata = { title: 'Request a Discussion — Fund Care' };

export default function BookAppointmentPage() {
  return (
    <>
      <section className="pt-16 pb-10 border-b border-[var(--line)]">
        <div className="wrap">
          <div className="section-kicker">Discussion request</div>
          <h1 className="text-[clamp(30px,4vw,44px)] text-navy dark:text-ink font-serif">Request a discussion.</h1>
          <p className="text-muted max-w-[560px] mt-3.5">
            Choose a financial topic and a preferred time to speak with the Fund Care team. This form sends a request only; it does not confirm an appointment or create an advisory relationship.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="wrap">
          <BookingFlow />
          <p className="mt-6 max-w-[720px] text-xs leading-6 text-muted">Important: this request is for an introductory conversation about the selected topic. Do not submit account credentials, OTPs, bank details or identity documents. Any regulated service, recommendation or product transaction must be separately confirmed as within the business’s verified authorisations.</p>
        </div>
      </section>
    </>
  );
}
