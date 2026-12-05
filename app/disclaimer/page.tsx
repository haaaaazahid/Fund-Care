import ContentPage from '@/components/ContentPage';
export const metadata = { title: 'Financial Disclaimer' };
export default function DisclaimerPage() {
 return <ContentPage eyebrow="Important information" title="Understand the assumptions. Understand the risks." intro="Financial information and calculator outputs on this website are educational illustrations and should not be treated as individualized recommendations.">
  <div className="prose-fc">
   <h2>General information</h2><p>Website content is general in nature and is not a substitute for advice based on a person's objectives, financial situation, risk tolerance, tax position and needs.</p>
   <h2>Investment risk</h2><p>Investments are subject to market risks. Values can rise or fall, returns are not guaranteed and investors may lose some or all of the amount invested. Past performance does not assure future results.</p>
   <h2>Calculator limitations</h2><p>Calculators use simplified formulas and assumptions. They may not account for fees, taxes, changing rates, timing conventions, product-specific rules, liquidity constraints or other relevant factors. Verify calculations independently before making a decision.</p>
   <h2>Regulatory status and scope</h2><p>Any statement about registration, licensing, certification, product distribution or advisory authority must be accurate, current and supported by the relevant official records. Insert the correct legal entity, registration details and mandatory disclosures here where applicable.</p>
   <h2>No guarantee</h2><p>Nothing on this website should be interpreted as a promise of a particular return, outcome, approval or financial result.</p>
   <p className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 text-sm"><strong>Before launch:</strong> Tailor this disclaimer to the actual services and regulatory permissions of the business and obtain compliance/legal review.</p>
  </div>
 </ContentPage>;
}
