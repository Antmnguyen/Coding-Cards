# Plans and notes

Everything written about codingcards that is not code. The `README.md` in the project root is the only doc outside this folder.

Files refer to each other by bare name (`CARD_RULES.md`, `future.md`). Use this page to find where each one lives.

**To put the site online, open `LAUNCH_STEPS.md` in this folder.** It is every step in one file.

## app/ : how the app works

| File | What it is |
|---|---|
| `requirementsdump.md` | The original brain dump the app was built from |
| `PLAN.md` | The first build plan: stack, card format, answer checking, queue, screens |
| `MODES_PLAN.md` | Once-through mode and practice-weak mode |
| `SEARCH_PLAN.md` | The pattern browser, search and focused practice |
| `future.md` | Ideas for TypeScript and React decks |

## cards/ : what goes in the deck

| File | What it is |
|---|---|
| `CARD_RULES.md` | How a single card is written. The tests enforce it |
| `CORE_AUDIT_PLAN.md` | The plan to keep answers to core operations with no shortcuts, and which sections are done |
| `CARD_PLAN.md` | What the deck covers, section by section, and the progress log |
| `RECALL_AUDIT_PLAN.md` | The plan that brought the deck back to quick recall (2 ideas at most) |
| `RECALL_AUDIT_PROGRESS.md` | What that audit did and what is left |
| `DICT_REPORT.md` | A card-by-card read of the dictionary cards |

## web/ : putting it on the internet

| File | What it is |
|---|---|
| `WEB_PLAN.md` | The browser port, step by step (written for Cloudflare Pages; the site uses Vercel) |
| `cloudflare-setup.md` | Not used: how to set up Cloudflare Pages, if the site ever moves there |
| `LAUNCH_PLAN.md` | The bigger idea: accounts, a paid tier, distribution, legal checklist |

## publish/ : more detail on each launch step

| File | What it is |
|---|---|
| `README.md` | The order to do things in |
| `1-check-the-build.md` | Build the website and test it on your machine |
| `2-vercel-setup.md` | One-time: account and login |
| `3-deploy.md` | Upload the site. Repeat for every release |
| `4-visitor-count.md` | Optional: turn on GoatCounter |
| `5-after-it-is-live.md` | Add the URL to the README, move your exe progress over |
| `UPDATE.md` | Releasing the Windows exe on GitHub |

## about/ : words for describing it

Short texts in a normal human voice, for a post, a bio, a message to a friend or the top of the site.

| File | What it is |
|---|---|
| `one-liner.md` | One sentence, a few versions |
| `short.md` | A paragraph |
| `why-i-built-it.md` | The story |
| `how-it-works.md` | What you actually do in it |
| `post.md` | Something to paste into Reddit or Discord |
