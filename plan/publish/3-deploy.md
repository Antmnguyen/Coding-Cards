# Step 3: deploy

Do this for the first release and for every one after it. Do step 1 (`1-check-the-build.md`) first.

## Upload

```
npm test
npm run build:web
npm run deploy:web
```

The first time, it asks a few questions:

- Set up and deploy: `y`
- Which scope: your account
- Link to an existing project: `n`
- Project name: the name you want. The address is based on it, so pick lowercase letters, digits and hyphens
- Anything about build settings: keep the defaults

It prints the live address, normally `https://<name>.vercel.app`. If the name was taken, use the address it prints. Later deploys ask nothing.

## Check the live site

1. Open `https://<name>.vercel.app` in a **private window**, so nothing is cached and there is no saved progress.
2. Repeat checks 1 to 5 from `1-check-the-build.md`. In check 5, every request should go to `<name>.vercel.app`.
3. Check the security headers. In the terminal:

   ```
   curl -sI https://<name>.vercel.app
   ```

   The output should include all four of:

   ```
   content-security-policy: default-src 'self'; ...
   x-content-type-options: nosniff
   referrer-policy: no-referrer
   permissions-policy: camera=(), microphone=(), geolocation=()
   ```

   If they are missing, `dist-web/vercel.json` was not uploaded. Run `npm run build:web` again and check the file exists before deploying.

## If something is wrong

Every upload is kept. To put an older one back:

<https://vercel.com/dashboard> → your project → **Deployments** → the last good one → `...` → promote it or roll back to it.

## Things to know

- **Users keep their progress across releases.** It is stored in their browser under the site's address, and the address does not change.
- **Never rename a card id.** Progress is saved per card id, so a renamed card loses everyone's history for it. (Same rule as in `CARD_RULES.md`.)
- **Users may see the old version for a little while** after a release if their browser has the page cached. A normal reload fixes it.
- **`dist-web/.vercel` links the folder to your Vercel project.** Builds keep it. If you delete it, the next deploy asks the questions again: answer `y` to linking to the existing project.
