import ContentPage from '@/components/ContentPage';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPolicy() {
  return (
    <ContentPage
      eyebrow="Website information"
      title="Privacy policy."
      intro="This notice explains the personal information handled when you submit an enquiry or appointment request through the Fund Care website. The business must complete the identified contact and retention details before launch."
    >
      <div className="prose-fc">
        <h2>1. Information collected</h2>
        <p>When you submit a form, the website collects the details you provide: name, Indian mobile number, email address, selected service, enquiry message and, for appointment requests, preferred date, time and optional notes. The website records the date and time at which you accepted this notice.</p>

        <h2>2. Why the information is used</h2>
        <p>These details are used to respond to your enquiry, review and follow up on your appointment request, communicate about the service you selected, maintain an internal enquiry record and protect the service against misuse. Submitting a request does not itself confirm an appointment or create a financial-advisory relationship.</p>

        <h2>3. Storage and service providers</h2>
        <p>Website pages are hosted through Vercel. Form submissions are processed by the Fund Care API hosted through Render and stored in its PostgreSQL database. Access to enquiry and appointment records is restricted through the password-protected admin dashboard. If the business enables email alerts, the Resend email service may receive the relevant submission details to deliver an alert to the designated business inbox.</p>

        <h2>4. Information you should not submit</h2>
        <p>Do not send passwords, bank login details, card numbers, UPI PINs, OTPs, identity documents or detailed account statements through the general enquiry or appointment forms. The forms are not designed to collect or securely exchange those materials.</p>

        <h2>5. Retention and deletion</h2>
        <p>Enquiry and appointment records are stored in the Fund Care database. The business must set and publish a specific retention period and a process for handling deletion requests before launch. Until that policy is approved, do not assume that submitting a request will cause the record to be automatically deleted after a fixed period.</p>

        <h2>6. Security and access</h2>
        <p>The admin dashboard uses password-based authentication and time-limited sessions. No online system can guarantee absolute security. The business is responsible for protecting its admin password, limiting access to authorized personnel, reviewing access when staff change and maintaining appropriate backup and incident-response procedures.</p>

        <h2>7. Cookies and analytics</h2>
        <p>The website uses browser session storage to remember whether the animated introduction has already been shown during the current session and to keep an admin session token while the admin tab session remains active. Update this section if analytics, advertising pixels, additional cookies or third-party embeds are introduced.</p>

        <h2>8. Your requests and business contact</h2>
        <p>For access, correction, deletion or privacy questions, contact the business using its verified privacy contact details. The legal business name, postal address, privacy contact email, grievance contact (where applicable) and effective date must be added here before publication.</p>

        <h2>9. Updates to this notice</h2>
        <p>The business should review this notice whenever its services, data collection, service providers, retention practices or applicable legal obligations change. The published version should show its effective date.</p>

        <p className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 text-sm"><strong>Launch requirement:</strong> This is a technical draft based on the current website workflow, not legal advice or a certification of compliance. The business must confirm the actual data controller, purposes, lawful basis, retention period, contact/grievance process and applicable Indian privacy requirements with qualified counsel before accepting public submissions.</p>
      </div>
    </ContentPage>
  );
}
