# Fund Care — Production Launch Checklist

This checklist separates completed application work from configuration and business/compliance items that cannot be truthfully filled in by a developer.

## Application and operations

- [x] Next.js website and Express API are in one repository.
- [x] PostgreSQL stores enquiries and appointment requests.
- [x] Admin dashboard is available at `/admin`.
- [x] Admin login is protected by an environment password and signed, six-hour JWT.
- [x] Login and public submissions are rate-limited.
- [x] API enforces exactly 10-digit Indian mobile numbers beginning with 6–9.
- [x] API validates appointment dates, service names and the published preferred-time list.
- [x] Forms require privacy-policy acknowledgement; consent timestamps are stored.
- [x] Optional Resend email notifications are implemented.
- [x] Intro audio is generated with Web Audio and only starts after the visitor enables sound.
- [ ] Point the existing Render service to `redesign/fund-care-website`; it currently deploys from `feature/fund-care-express-backend`.
- [ ] Confirm Vercel production and preview use the intended branch and latest successful build.
- [ ] Confirm Render's `/health` endpoint reports the PostgreSQL database as connected after the branch is corrected.
- [ ] Submit a real enquiry and appointment in production, then verify both appear in `/admin`.
- [ ] Set and test the three Resend variables if email alerts are required: `RESEND_API_KEY`, `ADMIN_NOTIFICATION_EMAIL`, `NOTIFICATION_FROM_EMAIL`. Verify the sender domain first.
- [ ] Test admin login, sign-out, session expiry, status updates, mobile layout and keyboard accessibility.
- [ ] Configure backups, database retention, monitoring and an incident-response owner.

## Business information required before public launch

The repository does not contain verified answers for these items. Do not invent them.

- [ ] Exact legal business/entity name and entity type.
- [ ] Registered/principal business address and operating address (if different).
- [ ] Official business phone, support email and privacy/grievance contact.
- [ ] Named person responsible for privacy requests and complaints.
- [ ] Business hours and appointment response-time expectations.
- [ ] Actual service scope: education, distribution, investment advice, insurance solicitation, tax services or other activities.
- [ ] Staff names, qualifications, certificates and current registrations.
- [ ] All applicable registration numbers, validity dates, membership/empanelment and required disclosures.
- [ ] Fees, commissions, referral arrangements, conflicts of interest and cancellation/refund rules.
- [ ] Approved customer agreement, risk disclosures and complaint escalation process.

## Regulatory and legal review (India)

- Do not describe the business as a SEBI-registered Investment Adviser unless the correct legal entity has a current registration and the activity is within that permission. If it is an IA, review the applicable SEBI regulations, website disclosures, Investor Charter, principal officer/contact details and grievance process.
- If mutual fund distribution is performed, verify the correct AMFI ARN, EUIN, NISM certification and AMC empanelments for the entity and relevant personnel. Do not describe distribution as independent fee-only advice unless that is accurate.
- If insurance products are solicited, recommended or sold, confirm the applicable IRDAI intermediary/agent authorization, insurer appointments and advertising/disclosure requirements.
- Tax, estate and legal services must be limited to work the business and its staff are qualified and authorized to provide. Refer regulated or specialist work to appropriately qualified professionals.
- Have Indian counsel review the actual website copy, contracts, privacy notice, consent language, retention schedule and grievance workflow against the applicable laws and commencement dates, including the phased DPDP Act/Rules timeline.
- Do not collect bank credentials, OTPs, card PINs, passwords, identity documents or detailed financial statements in the general enquiry form.

## Current external configuration

- Vercel project: `fund-care`; `NEXT_PUBLIC_API_URL` is set to `https://fund-care.onrender.com` for Production and Preview.
- Render service: `Fund-Care`; root directory `backend/`; build `npm install`; start `npm start`.
- Render currently points to `feature/fund-care-express-backend`, not the unified website branch.
- Render currently has the database and admin secrets configured. Email-alert variables are not yet configured.
- Keep all secret values in the hosting provider's environment settings; never commit them to Git.

## Release rule

Do not call the site production-ready until the branch alignment, successful deployment, live form-to-database tests, admin workflow, business identity and applicable regulatory/legal disclosures are confirmed.
