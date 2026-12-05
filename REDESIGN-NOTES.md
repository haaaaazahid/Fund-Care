# Fund Care redesign handoff

## Implemented in this pass
- Replaced the shared visual system with a navy / ivory / champagne-gold theme.
- Rebuilt the homepage hero and homepage content structure.
- Removed the blocking LogoIntro from the root layout. The old component files remain unused and can be deleted after confirming no other references.
- Rebuilt the footer and refined the navigation styling.
- Added FAQ, Privacy Policy, Terms of Use and Disclaimer routes.
- Added sitemap.xml and robots.txt metadata routes.
- Updated About, Contact and Insights pages to remove claims about admin features that are not implemented and to link to the existing article routes.
- Removed placeholder homepage statistics and sample testimonials from the homepage.

## Existing functionality intentionally preserved
- Existing booking flow and API layer.
- Existing calculator components and formula library.
- Google Apps Script / Google Sheets integration.
- Existing admin page and service data.

## Required before production
1. Install dependencies with `npm ci`, then run `npm run build`.
2. Verify all routes and interactions in a local browser and on mobile.
3. Replace business contact placeholders with verified phone, email, address and hours.
4. Add the real legal business identity, team profiles, qualifications and applicable registrations.
5. Have Privacy Policy, Terms and Disclaimer reviewed for the actual business and regulatory status.
6. Review and test calculator formula assumptions, especially cash-flow timing and PPF rules.
7. Harden Apps Script admin secrets, public form validation, spam protection and booking slot concurrency.
8. Configure production environment variables and confirm Google Apps Script deployment permissions.
9. Replace the temporary site URL in `app/sitemap.ts` and `app/robots.ts` if the production domain changes.

## Validation note
A dependency installation was attempted in this environment but timed out. TypeScript/build validation could therefore not be completed. Do not deploy until `npm ci` and `npm run build` complete successfully in the project environment.
