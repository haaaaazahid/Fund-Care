# Fund Care API

Express + PostgreSQL backend for the Fund Care Next.js website.

## Deploy on Render

Create a PostgreSQL database and a Web Service from this same GitHub repository.

**Web Service settings**
- Runtime: Node
- Branch: `feature/fund-care-express-backend` (use `main` after the pull request is merged)
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`

**Environment variables**
- `DATABASE_URL`: Render PostgreSQL Internal Database URL
- `JWT_SECRET`: a unique random secret of at least 32 characters
- `ADMIN_PASSWORD`: a strong admin password of at least 12 characters
- `ALLOWED_ORIGINS`: `https://fund-care-two.vercel.app` (add any other trusted frontend origins as comma-separated values)
- `NODE_ENV`: `production`

Render supplies `PORT` automatically.

After deployment, test `/health`. It should return `{"ok":true,"service":"fund-care-api","database":"connected"}`.

## Connect Vercel

Set the Vercel environment variable `NEXT_PUBLIC_API_URL` to the Render service's base URL, for example `https://fund-care-api.onrender.com` (no trailing slash), for Production and Preview as needed. Redeploy the frontend after setting it.

## API actions

The API keeps the action-based POST contract already used by `lib/api.ts`:
- `createLead`
- `createAppointment`
- `adminLogin`
- `adminList`
- `adminUpdateStatus`

Admin sessions are signed JWTs and expire after six hours. Login is rate-limited. Database queries are parameterized.
