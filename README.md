# THE FILINGS — Website

Next.js 16 (App Router, TypeScript, Tailwind CSS v4) rebuild of THE FILINGS marketing site, matching
the reference designs in `../UI_REFS` and using the brand imagery in `../assets`.

Pages: Home, Services, Upload Documents, About Us, Contact Us, plus Privacy Policy, Terms &
Conditions, Refund Policy and Disclaimer (linked from the footer). Fully responsive (mobile, tablet,
desktop).

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

```bash
npm run build   # production build (also runs TypeScript checks)
npm run lint    # ESLint
npm start       # run the production build locally
```

## Deploying to Vercel

This is a completely standard Next.js app, so Vercel deployment needs no special configuration:

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New → Project**, import the repo, and set the **Root Directory** to `web/`
   (since the Next.js app lives in the `web` subfolder of this repo).
3. Framework preset "Next.js" is auto-detected. Click **Deploy**.

No environment variables are required for the site as it stands today.

Alternatively, from this `web/` folder: `npx vercel` (preview) or `npx vercel --prod`.

## About the "Upload Documents" and "Contact" forms

Both the **Upload Documents** form (`src/components/upload/UploadForm.tsx`) and the **Contact →
Send an Enquiry** form (`src/components/contact/EnquiryForm.tsx`) are fully built and validated on
the client, but submission is currently **simulated** (a short delay, then a success message) —
nothing is sent or stored anywhere. This was intentional for now since there's no backend yet.

Vercel deploys full Next.js apps, not just static files, so you're **not** limited to a static
site — you can add serverless/Edge API routes at any time without switching hosts. Below are three
ways to make these forms actually deliver documents/enquiries, roughly in order of effort:

### Option A (recommended) — Vercel Blob + Resend, all inside this repo

Keeps everything on Vercel's own infrastructure, no third-party form service involved.

1. In the Vercel dashboard: **Storage → Create Database → Blob**. This gives you a
   `BLOB_READ_WRITE_TOKEN` env var (Vercel adds it automatically to the project).
2. Create a free [Resend](https://resend.com) account for transactional email, verify a sending
   domain (or use their sandbox domain while testing), and grab an API key as `RESEND_API_KEY`.
3. `npm install @vercel/blob resend`.
4. Add a route handler, e.g. `src/app/api/upload-documents/route.ts`, that:
   - reads the incoming `FormData` (`await request.formData()`),
   - uploads each `File` to Vercel Blob with `put(file.name, file, { access: "public" })`,
   - emails the form fields + Blob URLs to `info@thefilings.in` via Resend,
   - returns a JSON response.
5. In `UploadForm.tsx`, replace the `setTimeout(...)` block in `handleSubmit` with a real
   `fetch("/api/upload-documents", { method: "POST", body: new FormData(e.currentTarget) })` call,
   and branch the success/error state on the response.
6. Do the same for `EnquiryForm.tsx` with a lighter `/api/contact` route (no files, just an email).

This keeps documents private (Blob URLs aren't guessable and can be set to require signed access)
and gives you a permanent record via email.

### Option B (fastest, zero backend code) — Web3Forms or Formspree

Services like [Web3Forms](https://web3forms.com) or [Formspree](https://formspree.io) accept a
plain `fetch`/`FormData` POST straight from the browser — including file attachments — and forward
everything to your inbox. No API route, no server code, works perfectly on Vercel (or anywhere)
since it's just a client-side network call.

1. Sign up and get an access key (Web3Forms is free and doesn't require a backend at all — Formspree
   free tier caps submissions/month).
2. In `handleSubmit`, POST the form's `FormData` (with the access key appended) directly to their
   endpoint instead of the local `setTimeout`.
3. Done — submissions (with attached files, for Web3Forms) land in your email.

This is the lowest-effort option if you just want the forms working quickly without maintaining any
backend code yourselves.

### Option C — Google Sheets / Drive via Apps Script

If you'd rather have submissions land in a Google Sheet (and files saved to Drive) instead of email,
publish a Google Apps Script as a Web App endpoint and POST the form data to it. More setup than A
or B, but keeps everything inside Google Workspace if that's preferred for your team's workflow.

---

Whichever option you pick, keep the current client-side validation (required fields, file type/size
hints) as-is — you're only swapping out the fake `setTimeout` for a real network call.

## Notes on assets

- Brand photography/logos used across the site live in `public/images/` (copied from `../assets`).
- One horizontal logo lockup in `../assets` has a typo ("Simple Tiling") and was intentionally not
  used anywhere on the site.
- A couple of illustrative sections (the GST "service in focus" folder graphic, etc.) are built with
  CSS/SVG rather than photography, since no matching image asset was provided for them.
