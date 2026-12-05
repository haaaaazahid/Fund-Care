import Link from 'next/link';
import { services } from '@/lib/services';
import { Reveal } from '@/components/HomeSections';

export const metadata = { title: 'Financial Topics — Fund Care' };

export default function ServicesPage() {
  return (
    <>
      <section className="pt-16 pb-10 border-b border-[var(--line)]">
        <div className="wrap">
          <div className="section-kicker">Financial topics</div>
          <h1 className="text-[clamp(30px,4vw,44px)] text-navy dark:text-ink font-serif">Explore financial topics with greater clarity.</h1>
          <p className="text-muted max-w-[560px] mt-3.5">Explore common financial topics. The information here is educational and does not confirm that Fund Care is authorised to provide regulated advice, distribute products or sell insurance.</p>
        </div>
      </section>

      {services.map((s) => (
        <section key={s.slug} id={s.slug} className="border-t border-[var(--line)] py-16">
          <div className="wrap">
            <Reveal className="max-w-[600px] mb-10">
              <div className="section-kicker">Service</div>
              <h2 className="text-[clamp(28px,3.4vw,38px)] text-navy dark:text-ink font-serif">{s.name}</h2>
              <p className="text-muted mt-3.5">{s.description}</p>
            </Reveal>
            <div className="grid md:grid-cols-2 gap-px bg-[var(--line)]">
              <div className="bg-[var(--bg)] p-8">
                <h3 className="text-navy dark:text-ink text-lg mb-3 font-serif">Questions people often explore</h3>
                <p className="text-muted text-sm">{s.problem}</p>
              </div>
              <div className="bg-[var(--bg)] p-8">
                <h3 className="text-navy dark:text-ink text-lg mb-3 font-serif">A useful starting point</h3>
                <ol className="pl-4.5 text-muted text-sm leading-8 list-decimal">
                  {s.process.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
            </div>
            <div className="mt-7">
              <Link href="/book-appointment" className="btn-gold">Request a discussion about {s.name}</Link>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
