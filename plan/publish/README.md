# Publishing codingcards

Two things can be released from this project:

- **The website**, on Vercel. Steps 1 to 5 below.
- **The Windows exe**, on GitHub Releases. See `UPDATE.md`.

They are independent. Releasing one does not touch the other.

**The short version, all in one file, is `plan/LAUNCH_STEPS.md`.** The files here are the same steps with more explanation.

## The website, in order

| Step | File | How often |
|---|---|---|
| 1 | `1-check-the-build.md` | Every release |
| 2 | `2-vercel-setup.md` | Once |
| 3 | `3-deploy.md` | Every release |
| 4 | `4-visitor-count.md` | Once, optional |
| 5 | `5-after-it-is-live.md` | Once |

After the first time, a release is step 1 and step 3: about five minutes.

Run every command from the project folder (the one containing `package.json`).

## What gets uploaded

Only the `dist-web` folder. It holds the built page, the fonts and the Python runtime: about 14 MB, no source code, no git history. Vercel does not get the source code.

What a site with no server does not give you (no accounts, no sync between devices) is in `WEB_PLAN.md`. That plan recommends Cloudflare Pages; Vercel was chosen instead.
