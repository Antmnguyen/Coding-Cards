# Step 5: after it is live (once)

## Move your own progress from the exe to the website

1. Open `codingcards.exe`. On the home screen, click `export progress`. Save `codingcards-progress.json`.
2. Open the website. On the home screen, click `import progress` and choose that file.
3. The accuracy table on the website now matches the exe.

Import replaces what the browser had. It does not merge.

## Decide whether the README mentions the site

The root `README.md` is on GitHub, under your GitHub username, and the commit history holds your email address.

- **If the site should stay anonymous:** do not put the address in the README, and never link from the site to GitHub. Anyone who reads the README could otherwise connect the two.
- **If you do not mind the two being connected:** add the address above the exe download, with a line like:

  > Use it in the browser at `https://<name>.vercel.app`. Nothing to install. Progress is saved in your browser; use `export progress` on the home screen to back it up or move it to another computer.

## Tell people

The texts in `plan/about/` are written for this. `post.md` has a version to paste into Reddit or Discord with a `LINK` placeholder.

## What to tell users who ask

- **"Where is my progress?"** In this browser, on this computer. There are no accounts.
- **"I cleared my browser data and lost everything."** Yes. `export progress` first next time.
- **"Can I use it on my phone?"** Not really. It needs a keyboard.
- **"Does it work offline?"** Once it has loaded, a session keeps working if the connection drops. Opening it from scratch needs a connection. The exe works fully offline.
