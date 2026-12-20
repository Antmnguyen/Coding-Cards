# Launch steps

Everything to get codingcards online, start to finish, in one file. Do it top to bottom.

Run every command from the project folder (the one with `package.json`).
`<name>` is the site name you pick in step 3.

More detail on any step is in `plan/publish/`.

---

## 1. Build it and check it works

```
npm install
npm test
npm run build:web
npm run preview:web
```

- If it asks to install `serve`, answer `y`.
- Open the address it prints (normally `http://localhost:3000`) in Chrome.
- Wait for the footer to say `python ready`.
- Answer one card. Go home, reload the page. The accuracy table is still there.
- `Ctrl+C` in the terminal to stop it.

If `build:web` stops with `privacy scrub failed`, fix what it lists before going on.

## 2. Make a Vercel account

1. Go to <https://vercel.com/signup> and choose the free **Hobby** plan. Do not add a card.
2. In the terminal:

   ```
   npx vercel login
   ```

   If it asks to install `vercel`, answer `y`. Then follow the login steps it shows.

## 3. Deploy

```
npm run deploy:web
```

The first time, it asks a few questions:

- Set up and deploy: `y`
- Which scope: your account
- Link to an existing project: `n`
- Project name: the name you want. The address is based on it, so pick lowercase letters, digits and hyphens
- Anything about build settings: keep the defaults

It prints the live address, normally `https://<name>.vercel.app`. If the name was taken, use the address it prints. Later deploys ask nothing.

## 4. Turn on the visitor count

Do this before posting the link, so day one is counted.

1. Run this from the `dist-web` folder, or open the project on <https://vercel.com/dashboard> and enable **Analytics**:

   ```
   npx vercel project web-analytics
   ```

2. Deploy again: `npm run build:web`, then `npm run deploy:web`.

The numbers are in the project's **Analytics** tab on Vercel.

## 5. Check the live site

1. Open `https://<name>.vercel.app` in a **private window with no ad blocker**.
2. Footer reaches `python ready`. Answer a card. Reload. Progress is still there.
3. Press `F12` → **Console**. No red errors.
4. Open the project's **Analytics** tab on Vercel. Your visit shows up after a short while.
5. In the terminal:

   ```
   curl -sI https://<name>.vercel.app
   ```

   The output includes `content-security-policy`, `x-content-type-options`, `referrer-policy` and `permissions-policy`.

## 6. Move your own progress over (optional)

1. In `codingcards.exe`, on the home screen, click `export progress`.
2. On the website, click `import progress` and choose that file.

## 7. Post it

The text to paste and the list of places are in `plan/about/post.md`. Replace `LINK` with your address.

---

## Every release after this

```
npm test
npm run build:web
npm run deploy:web
```

Then open the live site and try one card.

## If a release breaks the site

<https://vercel.com/dashboard> → your project → **Deployments** → the last good one → `...` → promote it or roll back to it.

## The exe

Nothing above changes the exe. `npm start` runs it, `npm run dist` packages it, and `plan/publish/UPDATE.md` has the steps to put it on GitHub.
