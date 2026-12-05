import ContentPage from '@/components/ContentPage';
export const metadata = { title: 'Privacy Policy' };
export default function PrivacyPolicy() {
 return <ContentPage eyebrow="Website information" title="Privacy policy." intro="This draft describes the intended approach to information submitted through the Fund Care website. It must be reviewed and completed by the business before publication.">
  <div className="prose-fc">
   <h2>1. Information we may collect</h2><p>When you use an enquiry or appointment form, the website may collect information such as your name, contact details, selected service, preferred appointment details and the message you choose to submit.</p>
   <h2>2. How information may be used</h2><p>Information may be used to respond to enquiries, process appointment requests, communicate about requested services, maintain internal records and protect the website against misuse.</p>
   <h2>3. Sharing and service providers</h2><p>Information may be processed by service providers used to operate the website and its enquiry or appointment workflows. The business must identify the actual providers, their roles, data locations and any transfers before this policy is finalized.</p>
   <h2>4. Retention and security</h2><p>The business should define a retention period and implement appropriate access controls, backups and security measures. Do not submit account passwords, bank credentials, identity documents or sensitive financial records through general website forms.</p>
   <h2>5. Your choices and requests</h2><p>Provide a verified contact method for requests to access, correct or delete information, subject to applicable legal obligations and record-retention requirements.</p>
   <h2>6. Cookies and analytics</h2><p>List the analytics, cookies, tracking technologies and third-party embeds actually used by the deployed website. This section must be updated to match the production configuration.</p>
   <h2>7. Contact</h2><p>Insert the correct legal business name and verified privacy contact details before launch.</p>
   <p className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 text-sm"><strong>Publication requirement:</strong> This is a content draft, not legal advice. Complete it with the actual business identity, systems, retention rules, contact details and applicable Indian data-protection requirements, then obtain legal review.</p>
  </div>
 </ContentPage>;
}
