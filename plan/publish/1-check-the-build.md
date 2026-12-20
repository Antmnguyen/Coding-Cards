# Step 1: build the website and check it

Do this before every upload.

## Build

```
npm install
npm test
npm run typecheck
npm run build:web
```

`npm install` is only needed the first time, or after `package.json` changes.

`build:web` writes the `dist-web` folder and then scans it for anything personal (your Windows username, home folder paths, a Gmail address, a GitHub link). If the scan finds something, the build stops with `privacy scrub failed` and lists the file and the text it found. Fix that before going on. Do not upload a build that failed the scan.

## Look at it

```
npm run preview:web
```

The first time, this asks to download a small tool called `serve`. Answer `y`.

It prints an address, normally `http://localhost:3000`. Open it in Chrome.

Check each of these:

1. The footer on the home screen goes from `python loading` to `python ready`. On a first load this takes a few seconds.
2. Start a session and answer a card. Answer one in an unusual but correct way (a different variable name, for example) so Python has to run it.
3. Go back home and reload the page. The accuracy table is still there.
4. Press `F12`, open the **Console** tab, reload. There should be no red errors and nothing mentioning `Content Security Policy`.
5. In the **Network** tab, reload. Every request should go to `localhost`. Nothing to any other site.
6. On the home screen, click `export progress`. A file called `codingcards-progress.json` downloads. Click `import progress`, choose that file, and the numbers stay the same.

Stop the preview with `Ctrl+C`.

## Other browsers

Before the first release, and after changing anything to do with the keyboard, repeat the check in Firefox and Edge. The keys to try, because browsers have their own uses for them:

| Key | Where | Should do |
|---|---|---|
| `/` | Home | Open the pattern browser (not Firefox quick find) |
| `Ctrl+F` | Drill | Start a focused drill on this card's pattern (not the browser's find bar) |
| `Tab` | Drill | Indent inside the answer box (not move focus out of it) |
| `Tab` | Results | Start again (not move focus to the address bar) |
| `Esc` | Drill, Browse, Results | Go back |

Open the site in two tabs, answer a card in one, switch to the other: the numbers on Home should match without a reload.
