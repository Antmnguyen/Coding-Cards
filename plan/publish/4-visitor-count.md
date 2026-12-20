# Step 4: visitor count (optional, once)

The site uses **Vercel Web Analytics**: no cookies, no extra account. The script is added by `VERCEL_ANALYTICS` in `build.mjs`, and works once Analytics is enabled for the project (`plan/LAUNCH_STEPS.md`, step 4). The numbers are in the project's **Analytics** tab. The free plan only shows recent history, so write the totals down every month.

GoatCounter, below, is a second option that is off. It keeps older numbers, but needs its own free account.

Do this **before** you post the link anywhere. Visits that happen before the counter is on are never counted.

## GoatCounter (optional, off)

There is nothing to keep updated. GoatCounter hosts the script and the dashboard; your side is one line in `build.mjs`.

### 1. Make the account

1. Go to <https://www.goatcounter.com/signup>.
2. Pick a **code**. This becomes your dashboard address, `https://<code>.goatcounter.com`. The code is visible to anyone who looks at the page source, so do not use your name if the site is meant to be anonymous.
3. For **site domain** enter your site's address, like `<name>.vercel.app`.
4. Enter an email and password, and confirm the email.

It is free for personal, non-commercial use. If the site ever earns money, check their terms.

### 2. Turn it on

Open `build.mjs`. Near the top:

```js
const GOATCOUNTER = "";
```

Put your code between the quotes, only the code and not the whole address:

```js
const GOATCOUNTER = "<code>";
```

The web build then adds GoatCounter's script to the page and lets it through the security policy. The exe is not affected.

### 3. Deploy

```
npm run build:web
npm run deploy:web
```

### 4. Check

1. Open the live site in a private window **with no ad blocker**.
2. `F12` → **Console**. No red `Content Security Policy` errors.
3. `F12` → **Network**. There is a request to `gc.zgo.at` (the script) and one to `<code>.goatcounter.com/count`.
4. Open `https://<code>.goatcounter.com`. The visit shows up within a minute or so.

It does not count visits to `localhost`, so `npm run preview:web` will never show up. That is on purpose.

### 5. Settings worth changing

In the GoatCounter dashboard, under **Settings**:

- **Ignore your own visits**: add your IP address under "Ignore IPs", or your own testing inflates the number.
- **Dashboard viewable by**: leave it on "Only logged in users" unless you want the numbers public.

## What the numbers mean

- **It undercounts.** Ad blockers block the script, and programmers use ad blockers more than most. Treat the number as a floor.
- **GoatCounter's "unique visitors" is per day-ish, not forever.** It recognises the same browser for a few hours without storing anything, so someone who comes back next week counts again. It is still much closer to "people" than a visit count.
- **It says nothing about use.** A visitor is someone who opened the page, not someone who answered a card.
- Bots that only download files never run the scripts, so they are not counted.

## Turning it off

Set `VERCEL_ANALYTICS` to `false`, or `GOATCOUNTER` back to `""`, and deploy again.
