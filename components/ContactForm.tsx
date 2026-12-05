'use client';

import { useState } from 'react';
import Link from 'next/link';
import { services } from '@/lib/services';
import { submitLead } from '@/lib/api';

function normalizePhone(value: string) {
  return value.replace(/[\s()-]/g, '');
}

function isValidPhone(value: string) {
  const phone = normalizePhone(value);
  return /^[6-9]\d{9}$/.test(phone) ||
    /^\+91[6-9]\d{9}$/.test(phone) ||
    /^\+[1-9]\d{7,14}$/.test(phone);
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  function submit() {
    if (!name.trim() || !phone.trim() || !email.trim()) {
      alert('Please fill in name, phone, and email.');
      return;
    }
    if (!isValidPhone(phone)) {
      alert('Enter a valid 10-digit Indian mobile number or an international number with country code.');
      return;
    }
    if (!isValidEmail(email)) {
      alert('Enter a valid email address.');
      return;
    }
    submitLead({
      name: name.trim(),
      phone: normalizePhone(phone),
      email: email.trim(),
      service,
      message,
    })
      .then(() => setSubmitted(true))
      .catch((error) => alert(error instanceof Error ? error.message : 'Could not send enquiry. Please try again.'));
  }

  if (submitted) {
    return (
      <div className="card p-6 text-center sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold-pale text-2xl text-gold-dark">✓</div>
        <h3 className="mb-2.5 font-serif text-xl text-navy dark:text-ink">Enquiry received</h3>
        <p className="text-muted">Your enquiry has been sent securely to Fund Care. The team can review it from the admin dashboard.</p>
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
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^0-9+()\s-]/g, ''))}
            placeholder="9876543210 or +91 9876543210"
            aria-describedby="contact-phone-help"
            className="w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]"
          />
          <p id="contact-phone-help" className="mt-1.5 text-xs text-muted">Use a 10-digit Indian mobile number or include your country code.</p>
        </div>
      </div>
      <div className="mb-4.5">
        <label htmlFor="contact-email" className="mb-2 block text-[13.5px] text-muted">Email</label>
        <input id="contact-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]" />
      </div>
      <div className="mb-4.5">
        <label htmlFor="contact-service" className="mb-2 block text-[13.5px] text-muted">Which service are you interested in?</label>
        <select id="contact-service" value={service} onChange={(e) => setService(e.target.value)} className="w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]">
          <option value="">Select a service</option>
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>General enquiry</option>
        </select>
      </div>
      <div className="mb-5">
        <label htmlFor="contact-message" className="mb-2 block text-[13.5px] text-muted">Message</label>
        <textarea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} className="min-h-[100px] w-full border border-[var(--line)] bg-[var(--bg)] p-3 text-[var(--ink)]" />
      </div>
      <button type="button" className="btn-gold" onClick={submit}>Send enquiry</button>
    </div>
  );
}
