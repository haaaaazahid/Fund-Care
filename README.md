# Fund Care

Fund Care is a Next.js website with a colocated Express + PostgreSQL API in the same GitHub repository.

## Repository layout

- Website: Next.js application at the repository root.
- API: Express + PostgreSQL service in `backend/`.
- Admin dashboard: `/admin`.

## Vercel deployment

Deploy the repository root from the `redesign/fund-care-website` branch.

Set `NEXT_PUBLIC_API_URL` to the public base URL of the Render API service (without a trailing slash). Redeploy after changing environment variables.

## Render deployment

Deploy this same repository and branch with:

- Runtime: Node
- Branch: `redesign/fund-care-website`
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`

Keep the existing Render PostgreSQL database and configure these environment variables in the Render service:

- `DATABASE_URL`: Internal Database URL from the existing Render PostgreSQL database
- `JWT_SECRET`: unique random secret, at least 32 characters
- `ADMIN_PASSWORD`: strong admin password, at least 12 characters
- `ALLOWED_ORIGINS`: `https://fund-care-two.vercel.app` plus any other trusted frontend origin
- `NODE_ENV`: `production`
- `RESEND_API_KEY`: optional Resend API key for admin email notifications
- `ADMIN_NOTIFICATION_EMAIL`: optional inbox that receives new enquiry and appointment alerts
- `NOTIFICATION_FROM_EMAIL`: optional sender address on a domain verified with Resend

Render supplies `PORT` automatically. Check `/health`; it should report that the database is connected.

## API actions

The frontend and API share the same action-based POST contract:

- `createLead`
- `createAppointment`
- `adminLogin`
- `adminList`
- `adminUpdateStatus`

The API stores enquiries and appointments in PostgreSQL. Admin sessions use signed JWTs and expire after six hours. Indian mobile numbers must contain exactly 10 digits and begin with 6–9.

## Local development

Website:
```bash
npm install
npm run dev
```

API (in another terminal):
```bash
cd backend
npm install
npm run dev
```

Copy `backend/.env.example` to `backend/.env` and fill in local database credentials and secrets before starting the API.


## Admin email notifications

New enquiries and appointment requests are always stored in PostgreSQL and visible at `/admin`. Optional email alerts are sent through Resend when all three variables are configured on the Render backend: `RESEND_API_KEY`, `ADMIN_NOTIFICATION_EMAIL`, and `NOTIFICATION_FROM_EMAIL`. The sender domain must be verified with Resend. Email delivery is best-effort and does not block saving a booking.
