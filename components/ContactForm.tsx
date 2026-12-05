'use client';

import { useState } from 'react';
import Link from 'next/link';
import { services } from '@/lib/services';
import { submitLead } from '@/lib/api';
import { isValidIndianMobile, normalizeIndianPhoneInput } from '@/lib/phone';

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneLengthError, setPhoneLengthError] = useState(false);
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  function submit() {
    if (!name.trim() || !phone.trim() || !email.trim()) {
      alert('Please fill in name, phone, and email.');
      return;
    }
    if (!isValidIndianMobile(phone, phoneLengthError)) {
      alert('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!isValidEmail(email)) {
      alert('Enter a valid email address.');
      return;
    }
    if (!consent) {
      alert('Please read and accept the privacy policy before submitting.');
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    submitLead({
      name: name.trim(),
      phone,
      email: email.trim(),
      service,
      message,
      consent: true,
    })
      .then(() => setSubmitted(true))
      .catch((error) => alert(error instanceof Error ? error.message : 'Could not send enquiry. Please try again.'))
      .finally(() => setSubmitting(false));
  }

  if (submitted) {
    return (
      <div className="card p-6 text-center sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold-pale text-2xl text-gold-dark">✓</div>
        <h3 className="mb-2.5 font-serif text-xl text-navy dark:text-ink">Enquiry received</h3>
        <p className="text-muted">Your enquiry has been received and stored for the Fund Care team to review from the admin dashboard.</p>
        <Link href="/" className="btn-outline mt-6 inline-flex">Return home</Link>
      </div>
    );
  }

  return (
    <div className="card p-5 sm:p-10">
      <div className="mb-4.5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-[13.5px] text-muted">Full name</label>
          <input id="contact-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]" />
        </div>
        <div>
          <label htmlFor="contact-phone" className="mb-2 block text-[13.5px] text-muted">Phone</label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="numeric"
            maxLength={18}
            autoComplete="tel-national"
            value={phone}
            onChange={(e) => { const parsed = normalizeIndianPhoneInput(e.target.value); setPhone(parsed.value); setPhoneLengthError(parsed.invalidLength); }}
            placeholder="10-digit mobile number"
            aria-describedby="contact-phone-help"
            className="w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]"
          />
          <p id="contact-phone-help" className="mt-1.5 text-xs text-muted">{phoneLengthError ? 'Enter only 10 digits. Do not include a country code.' : 'Enter your 10-digit Indian mobile number.'}</p>
        </div>
      </div>
      <div className="mb-4.5">
        <label htmlFor="contact-email" className="mb-2 block text-[13.5px] text-muted">Email</label>
        <input id="contact-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]" />
      </div>
      <div className="mb-4.5">
        <label htmlFor="contact-service" className="mb-2 block text-[13.5px] text-muted">Which financial topic are you interested in?</label>
        <select id="contact-service" value={service} onChange={(e) => setService(e.target.value)} className="w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]">
          <option value="">Select a topic</option>
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>General enquiry</option>
        </select>
      </div>
      <div className="mb-5">
        <label htmlFor="contact-message" className="mb-2 block text-[13.5px] text-muted">Message</label>
        <textarea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} className="min-h-[100px] w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]" />
      </div>
      <label className="mb-5 flex items-start gap-2.5 text-xs leading-5 text-muted">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[var(--gold-dark)]" />
        <span>I have read the <Link href="/privacy-policy" className="underline text-gold-dark dark:text-gold">Privacy Policy</Link> and agree that Fund Care may use these details to respond to my enquiry.</span>
      </label>
      <button type="button" className="btn-gold" onClick={submit} disabled={submitting}>{submitting ? 'Sending…' : 'Send enquiry'}</button>
    </div>
  );
}
