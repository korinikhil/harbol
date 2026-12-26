# Build note: Harbor & Vale sample page

Nothing in this note is estimated or assumed, except where it says a figure
is approximate.

## Built by

Optima Web Design, Ahmedabad.

Nikhil Kori: direction, image generation, review, testing on his own machine
and deployment.

## Hours

Nikhil Kori: about 3 hours 10 minutes, all on 26 December 2026. The figure
comes from the timestamps of the working session, not a running log, so the
split is approximate.

| Work                                                     | Time                |
| -------------------------------------------------------- | ------------------- |
| Design review and direction                              | about 1 hour        |
| Build, setup and deployment (env, email, GitHub, Vercel) | about 1 hour 20 min |
| Content (page images, this note)                         | about 50 min        |

Testing was carried out by the AI agent at Nikhil's direction, locally and
on the deployed preview. The results are listed below. The agent's working
time is not counted as hours. Nikhil's own checks on a real phone are still
to do.

## AI tools used

- **Claude (Anthropic, model Claude Fable 5.2), working as a coding agent.**
  Given Optima's written brief, it set up the project with `create-next-app`
  and wrote the first version of everything in this repository: components,
  styles, the form and its server action, the unit tests, the README and this
  note. It made the link preview image and
  the icons by rendering HTML in a headless browser, and resized the three
  page images and wrote their alt text. It ran the build, lint,
  type check, unit tests and the local browser checks listed below.
- **Google Gemini.** Generated the hero image and the before and after pair
  from written prompts. The prompts were drafted with Claude.
- **UI UX Pro Max** (open-source design guidance for coding agents, MIT,
  github.com/nextlevelbuilder/ui-ux-pro-max-skill). Claude consulted it for
  the font pairing. Its suggested palette and motion were set aside because
  the brief fixes both.

What Nikhil Kori did:

- Gave the agent the brief and set what to build first.
- Generated the three page images in Google Gemini and chose the pair used
  for the comparison.
- Ran the site on his own machine after each change and reviewed it in the
  browser at desktop and phone sizes.
- Found and directed fixes for the phone navigation wrapping, the size and
  treatment of the hero image, empty space around the pinned comparison on
  phones, and the empty column beside the enquiry form.
- Chose to keep the plain navigation row over a menu button, and to keep the
  comparison pinned as the brief describes.
- Set up the email service account and the environment values.
- Created the public GitHub repository and deployed the site to Vercel.

## Outside code

Runtime:

| Package   | Version | Licence | Why it is used                             |
| --------- | ------- | ------- | ------------------------------------------ |
| next      | 16.5.3  | MIT     | Framework, required by the brief           |
| react     | 19.3.1  | MIT     | Required by the brief                      |
| react-dom | 19.3.1  | MIT     | Required by the brief                      |
| zod       | 4.6.7   | MIT     | One set of form rules for browser + server |

Development only:

| Package            | Version | Licence    | Why it is used     |
| ------------------ | ------- | ---------- | ------------------ |
| typescript         | 5.9.3   | Apache-2.0 | Type checking      |
| eslint             | 10.17.0 | MIT        | Linting            |
| eslint-config-next | 16.5.3  | MIT        | Next.js lint rules |
| prettier           | 3.10.3  | MIT        | Formatting         |
| vitest             | 5.1.2   | MIT        | Unit tests         |
| @types/node        | 22.20.8 | MIT        | Types              |
| @types/react       | 19.3.4  | MIT        | Types              |
| @types/react-dom   | 19.3.0  | MIT        | Types              |

Fonts, self-hosted from `app/fonts/` through `next/font`:

| Font        | Licence | Source                                              |
| ----------- | ------- | --------------------------------------------------- |
| Newsreader  | OFL 1.1 | Production Type, file from Fontsource package 5.3.1 |
| Public Sans | OFL 1.1 | USWDS, file from Fontsource package 5.3.1           |

No other outside code. No template, starter kit, UI kit or page builder.

## Image sources

| File                                  | What it shows                             | Creator           | Source                          | Licence                                                       |
| ------------------------------------- | ----------------------------------------- | ----------------- | ------------------------------- | ------------------------------------------------------------- |
| hero-saloon.jpg                       | A finished yacht saloon, used in the hero | Optima Web Design | AI-generated with Google Gemini | AI-generated. Not a photograph of a real boat or a real refit |
| refit-before.jpg                      | A sailboat saloon before a refit          | Optima Web Design | AI-generated with Google Gemini | AI-generated. Not a photograph of a real boat or a real refit |
| refit-after.jpg                       | The same saloon after a refit             | Optima Web Design | AI-generated with Google Gemini | AI-generated. Not a photograph of a real boat or a real refit |
| opengraph-image.png                   | Link preview: wordmark and headline       | Optima Web Design | Made for this build             | Original, set in Newsreader (OFL 1.1)                         |
| icon.png, apple-icon.png, favicon.ico | Ampersand mark                            | Optima Web Design | Made for this build             | Original, set in Newsreader (OFL 1.1)                         |

The three page images were generated by Optima with Google Gemini from
written prompts, then resized and saved as JPEG. Gemini's mark is left in
the corner of each.

## Lighthouse, mobile, on the preview URL

Preview: https://harbol-red.vercel.app, 26 December 2026. Run through
PageSpeed Insights, which runs Lighthouse from Google's servers, so not in a
private browser window as the brief describes.

| Run | Performance | Accessibility | SEO | Best Practices |
| --- | ----------- | ------------- | --- | -------------- |
| 1   | 100         | 100           | 100 | 96             |
| 2   | 100         | 100           | 100 | 96             |

Run 1 measured Largest Contentful Paint 1.1 s, Total Blocking Time 10 ms and
Cumulative Layout Shift 0. Two runs were made, not three. Both ran before the
last two fixes were deployed, and need repeating afterwards.

Earlier, for reference only, three mobile runs against a local production
build scored 99 / 99 / 100 for performance and 100 for accessibility and SEO.

## Checked on the preview, 26 December 2026

By the AI agent, in the desktop browser on Nikhil's machine:

- Title, description, canonical URL, Open Graph and Twitter tags, sitemap and
  robots file are present and use the preview address.
- Google's Rich Results Test reports two valid items and no errors.
- All six security headers are sent.
- At 375 pixels wide there is no sideways scroll, the navigation stays on one
  row, every link and control is at least 44 pixels tall, and the comparison
  pins and follows scroll.
- The hero image is 17 to 22 KB at phone widths, served as AVIF.
- Form: each empty field, a bad email, and boat lengths of 5, 500 and "abc"
  show the right messages. A valid enquiry shows the confirmation. A filled
  honeypot and a form sent back at once are refused.
- The public repository holds no env file.

## Checked locally, 25 and 26 December 2026

In headless Chrome against a local production build:

- `npm run build`, lint, type check and format check pass with no warnings.
  28 unit tests pass.
- No sideways scroll at any width from 320 to 1600 pixels, on both pages.
- axe reports no violations on the home page, the home page with form errors
  showing, and the credits page.
- Tab order follows the page and every stop shows a 2 pixel focus ring.
- Form with JavaScript on: each empty field shows its own message, and a bad
  email and boat lengths of 5, 500 and "abc" show the right messages. A valid
  enquiry shows the confirmation with the name and email. Focus moves to the
  error summary or the confirmation.
- Form with JavaScript off: errors, kept values and the confirmation all work.
- A filled honeypot, a submit inside three seconds, a month that is not in
  the list and a sixth accepted enquiry in ten minutes are each refused.
- The comparison follows scroll, the slider moves it by keyboard, and with
  reduced motion on it stays at half until the slider is used.

## Known limitations

- **All three page images are AI-generated**, not licensed photographs as
  the brief asks. They are labelled as AI-generated here, on the credits page
  and in the before and after caption. They do not show a real refit.
- **A hydration error shows in Lighthouse.** Both PageSpeed Insights runs
  logged React error 418 in the console, which is why Best Practices is 96.
  It did not appear in a desktop browser on the preview or in Lighthouse
  against a local build, and its cause has not been found.
- **Two fixes are not on the preview yet:** one for console errors raised by
  the form's validation library under the Content-Security-Policy, one for
  the after image loading late.
- **Not checked on the preview:** the link preview in a checker, the limit of
  five enquiries, the form with JavaScript off, and whether the test enquiry
  reached the inbox.
- **Not checked by hand:** Firefox, Safari, Safari on an iPhone, touch on a
  real phone, 200 percent browser zoom, and a read-through with a screen
  reader.
- **`.env.example` is not in the repository yet.**
- **Email delivery is untested.** `lib/sendEnquiry.ts` is written against
  Resend's documented API and has not been run with a live key. Without the
  three email variables an enquiry is checked and confirmed but sent nowhere.
- **The hosted rate limit store is untested.** The Upstash path in
  `lib/spam.ts` has not been run against a live database. Without it the
  attempt limit, the enquiry limit and the single-use timestamp are all held
  in memory, which is not reliable on serverless hosting.
- **The Content-Security-Policy allows inline scripts**, because a prerendered
  page cannot use a per-request nonce. It has not been checked on the
  deployed preview.
- **The slider needs JavaScript.** With JavaScript off the comparison still
  follows scroll in browsers that support scroll-driven animations. In other
  browsers it stays at half and half.
- **Short screens get the still comparison.** Below about 544 pixels of
  height, such as a phone held sideways, the heading, frame and slider do not
  fit on one screen, so the scroll link is off and only the slider moves it.
- **`preload` in place of `priority`.** Next.js 16 deprecated the `priority`
  prop the brief names. The hero image uses its replacement.
- **Commit history.** The first version was written by the AI agent in one
  session and arrived as a single set of files, so the repository history
  starts after it and does not show how that version was built.
