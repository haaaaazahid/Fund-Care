import ContentPage from '@/components/ContentPage';
export const metadata = { title: 'Terms of Use' };
export default function TermsPage() {
 return <ContentPage eyebrow="Website information" title="Terms of use." intro="These draft terms describe general website use. They must be reviewed and completed for the actual Fund Care business before publication.">
  <div className="prose-fc">
   <h2>1. Website information</h2><p>Content on this website is provided for general informational and educational purposes. It may not be complete, current or suitable for every visitor's circumstances.</p>
   <h2>2. No automatic client relationship</h2><p>Visiting the website, using a calculator or submitting an enquiry does not by itself create an advisory, agency, fiduciary or client relationship.</p>
   <h2>3. Calculator tools</h2><p>Calculator outputs are estimates based on user inputs and simplified assumptions. They are not guarantees, quotations, product recommendations or predictions of future performance.</p>
   <h2>4. Third-party services</h2><p>The website may rely on third-party hosting, forms, scheduling, analytics or external links. Their availability and terms may be governed by their own providers.</p>
   <h2>5. Acceptable use</h2><p>Do not misuse the website, attempt unauthorized access, submit unlawful material or interfere with its operation.</p>
   <h2>6. Changes and contact</h2><p>Insert the effective date, governing law, legal business identity, limitation-of-liability wording and verified contact details after legal review.</p>
   <p className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 text-sm"><strong>Publication requirement:</strong> This is a draft structure only. Obtain legal review and replace the placeholders with terms appropriate to the actual services and business entity.</p>
  </div>
 </ContentPage>;
}
