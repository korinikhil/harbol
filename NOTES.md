# Build note: Harbor & Vale sample page

Lines marked **To fill** are waiting on Optima. Nothing in this note is
estimated or assumed.

## Built by

Optima Web Design, Ahmedabad.

Nikhil Kori: direction, image generation, review, testing on his own machine
and deployment.

## Hours

Nikhil Kori: about 2 hours 20 minutes so far, all on 26 December 2026. The
figure comes from the timestamps of the working session, not a running log,
so the split is approximate.

| Work                                 | Time         |
| ------------------------------------ | ------------ |
| Design review and direction          | about 1 hour |
| Build and setup (environment, email) | about 30 min |
| Content (page images, this note)     | about 50 min |
| Testing                              | none yet     |

The checks run so far were run by the AI agent and are listed under
"Checked locally". The agent's own working time is not counted as hours.

**To fill:** time spent on deployment and testing the preview, once done.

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

**To fill:** deployment and preview checks, once done.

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

## Lighthouse, mobile, three runs on the preview URL

**To fill.** The page has not been deployed, so there are no preview scores.

For reference only, three mobile runs against a local production build
(`npm start`) on the build machine, 26 December 2026, with the page images
in place:

| Run | Performance | Accessibility | SEO |
| --- | ----------- | ------------- | --- |
| 1   | 99          | 100           | 100 |
| 2   | 99          | 100           | 100 |
| 3   | 100         | 100           | 100 |

These do not count towards requirement 3. The preview server is not this
machine.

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
- **Not deployed.** Lighthouse on the preview, the link preview checker and
  Google's Rich Results Test have not been run.
- **Not checked by hand:** Firefox, Safari, Safari on an iPhone, touch on a
  real phone, 200 percent browser zoom, and a read-through with a screen
  reader.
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
