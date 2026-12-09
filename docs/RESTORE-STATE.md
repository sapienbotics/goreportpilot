# GoReportPilot restore — state file

RESUME: public site live on new Vercel project; waiting on (1) user adds 2 TXT records at Namecheap, (2) user decision on backend (sign-up/login).

## Why
Razorpay (account with approved website goreportpilot.com) needs the site live before it will review an additional website. Old Vercel project was suspended (402 DEPLOYMENT_DISABLED).

## Done (verified 9 Dec 2026 ~08:15 UTC)
- New Vercel project `goreportpilot` (prj_xzoHL1wToyBGutMrEnghttUX2jDl), scope sapienbotics (Hobby), root = frontend/, not git-linked.
  Deploy: `cd frontend && vercel link --yes --project goreportpilot --scope sapienbotics --token $VERCEL_TOKEN && vercel deploy --prod --yes ...`
- Production deployment dpl_27V6rzYiHE9HVsiwNDt8jNRAg5VL at https://goreportpilot-three.vercel.app
- Checked: / /pricing /features /terms /privacy /refund /contact /login /signup /sitemap.xml /robots.txt = 200; /dashboard and /admin = 307 to /login; real-browser pass, no console errors.
- Env set: NEXT_PUBLIC_GA_MEASUREMENT_ID only.
- Code: frontend/vercel.json (framework nextjs); middleware skips Supabase when its env vars are missing (keeps /dashboard and /admin behind /login).
- Domains goreportpilot.com and www (308 to apex) added to the project, verified:false, waiting on TXT at `_vercel` (values in the Vercel project's Domains page). Existing A/CNAME already point to Vercel (config API: misconfigured=false).

## Verified gone (9 Dec 2026)
- Backend https://goreportpilot-production.up.railway.app -> Railway 404 "Application not found".
- Supabase kbytzqviqzcvfdepjyby.supabase.co -> no DNS record (NXDOMAIN). Not visible to the OCI Supabase token. Cause (deleted vs other account) unverified.

## Consequence
Marketing, pricing and legal pages work. Sign-up, login, dashboard, reports, shared links and Razorpay checkout need: Supabase (URL + anon key + service key, migrations), backend host (Docker with LibreOffice), OPENAI_API_KEY, TOKEN_ENCRYPTION_KEY, Google/Meta OAuth secrets, Razorpay keys + webhook secret, RESEND_API_KEY. Secrets are entered by the user in the host dashboards only.

## 9 Dec 2026 ~09:30 UTC — domain live
- User added both `_vercel` TXT records at Namecheap; both domains verified in Vercel.
- Real browser (Playwright): goreportpilot.com /, /pricing, /terms, /refund, /privacy, /contact load the new deployment; www 308s to apex.
- Plain curl from the cloud container gets Vercel's "Security Checkpoint" (403 challenge) on most requests; real browsers pass. Whether Razorpay's automated checks hit it is unverified.
- Open: sign-up/login decision (backend and database are gone).

## 9 Dec 2026 ~09:30 UTC — decision: leave as is
- User chose no notice: sign-up/login forms stay as they are (they fail without a backend). No further changes. Work closed.
