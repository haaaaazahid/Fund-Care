# Fund Care API

Express + PostgreSQL backend for the Fund Care Next.js website.

## Deploy on Render

Create a PostgreSQL database and a Web Service from this same GitHub repository.

**Web Service settings**
- Runtime: Node
- Branch: `redesign/fund-care-website`
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`

**Environment variables**
- `DATABASE_URL`: Render PostgreSQL Internal Database URL
- `JWT_SECRET`: a unique random secret of at least 32 characters
- `ADMIN_PASSWORD`: a strong admin password of at least 12 characters
- `ALLOWED_ORIGINS`: `https://fund-care-two.vercel.app` (add any other trusted frontend origins as comma-separated values)
- `NODE_ENV`: `production`
- `RESEND_API_KEY`: optional Resend API key for admin email notifications
- `ADMIN_NOTIFICATION_EMAIL`: optional inbox that receives new enquiry and appointment alerts
- `NOTIFICATION_FROM_EMAIL`: optional sender address on a domain verified with Resend

Render supplies `PORT` automatically.

After deployment, test `/health`. It should return `{"ok":true,"service":"fund-care-api","database":"connected"}`.

## Connect Vercel

Set the Vercel environment variable `NEXT_PUBLIC_API_URL` to the Render service's public base URL (no trailing slash), for Production and Preview as needed. Redeploy the frontend after setting it.

## API actions

The API keeps the action-based POST contract already used by `lib/api.ts`:
- `createLead`
- `createAppointment`
- `adminLogin`
- `adminList`
- `adminUpdateStatus`

Admin sessions are signed JWTs and expire after six hours. Login is rate-limited. Database queries are parameterized. Indian mobile numbers are validated as exactly 10 digits beginning with 6–9.


## Optional admin email alerts

Set `RESEND_API_KEY`, `ADMIN_NOTIFICATION_EMAIL`, and `NOTIFICATION_FROM_EMAIL` to enable alerts for new enquiries and appointment requests. Verify the sender domain in Resend before using it. Email alerts are best-effort; the database and `/admin` dashboard remain the source of truth.
