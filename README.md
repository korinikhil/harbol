# Harbor & Vale sample page

One marketing page for Harbor & Vale, a fictional Miami studio that redesigns
boat interiors. Built by Optima Web Design as a sample for Sirak Studios.

The build note, with who built it, the tools used and what is still open, is
in [NOTES.md](NOTES.md).

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript in strict mode
- CSS Modules, with the colours, spacing and type sizes as custom properties
  in `app/globals.css`
- zod for the enquiry form rules
- No UI kit, template, analytics or other third-party scripts

## Run it

Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

`npm run dev` works without any setup. For a production build
(`npm run build`) or a deployment, copy `.env.example` to `.env.local` and
fill it in. `FORM_SIGNING_SECRET` and `REPOSITORY_URL` are required there.
The rest are described in `.env.example`.

Open http://localhost:3000.

## Check it

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
npm run build
```

`npm test` runs the unit tests for the form rules (`lib/enquirySchema.ts`)
and the spam checks (`lib/spam.ts`).

Measure Lighthouse against a production build (`npm run build`, then
`npm start`) or the deployed preview. Scores from `npm run dev` mean nothing.

## Where things are

```
app/
  layout.tsx             fonts, metadata, skip link
  page.tsx               composes the sections
  globals.css            tokens and base styles
  actions/enquiry.ts     server action for the form
  credits/page.tsx       image credits
  fonts/                 the two font files and their licences
components/              one folder per section
lib/
  content.ts             all page copy and the image list
  enquirySchema.ts       field rules, used by the browser and the server
  spam.ts                honeypot, signed timestamp and rate limit
  sendEnquiry.ts         emails an accepted enquiry
  structuredData.ts      JSON-LD for the home page
  env.ts                 environment variable helpers
public/images/           photographs
```

## How the form works

The form posts to the server action in `app/actions/enquiry.ts`. The browser
checks each field with the schema in `lib/enquirySchema.ts`, and the server
checks again with the same schema. With JavaScript off the form posts
normally and the page comes back with the errors or the confirmation.

Three things block spam, none of them visible:

1. A hidden field that people leave empty and bots fill.
2. A signed timestamp. A form sent back in under three seconds is refused.
3. A limit of five accepted enquiries per IP address in ten minutes.

## Security

What the code does:

- **Server-side checks decide.** The browser checks are for convenience. A
  request sent straight to the server goes through the same schema.
- **Attempt limit.** Every request to the form counts, valid or not, up to 30
  per IP address in ten minutes. This is separate from the limit of five
  accepted enquiries.
- **Single-use timestamp.** The signed timestamp is checked with a
  constant-time comparison, expires after a day, and can carry one accepted
  enquiry. Replaying it is refused.
- **Small requests only.** The server action refuses bodies over 16 KB.
- **Cross-site posts.** Next.js compares the Origin and Host headers on every
  server action and drops a request that comes from another site.
- **Response headers** on every route: a Content-Security-Policy that allows
  this origin only, plus `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy` and `Strict-Transport-Security`.
- **Nothing sensitive is stored or logged.** Enquiry contents are not written
  to logs, and the rate limit store holds hashed IP addresses, not raw ones.
- **Secrets** are read from environment variables. No env file is committed.

What it does not do:

- The Content-Security-Policy allows inline scripts. The page is prerendered,
  so its scripts cannot carry a per-request nonce.
- The limits above only hold across serverless instances when the Upstash
  variables are set. In memory, each instance counts on its own.
- Application code cannot absorb a volumetric attack. That is the hosting
  platform's job: the page shell is static and served from the CDN, and the
  host's firewall and rate limiting sit in front of the form.

## Replacing the images

The three images in `public/images/` are AI-generated and labelled as such.
To replace one:

1. Add the new file to `public/images/`.
2. Update its entry under `images` in `lib/content.ts`: file name, size, alt
   text and credit.
3. If the before and after pair changes, rewrite `beforeAfter.caption` in the
   same file so it describes the new pair.
4. Copy the new credit into the image table in `NOTES.md`.

Sizes: the hero is 4:3 (2000 × 1500), the before and after pair is 16:10
(2000 × 1250). The pair must show the same room from the same position.

## Deploy

The site deploys to Vercel from the GitHub repository.

1. Import the repository in Vercel.
2. Add the variables from `.env.example` to the project.
3. Deploy. Later pushes to `main` deploy automatically.

`SITE_URL` can be left out on Vercel. The production domain is used instead.
