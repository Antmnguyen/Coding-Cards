# Step 2: set up Cloudflare (once)

## 1. Pick a name

The site's address will be `https://<name>.pages.dev`.

- Lowercase letters, digits and hyphens.
- Not your name, not your username, nothing that ties it to you.
- If someone already has that address, Cloudflare quietly adds random letters to yours. You will see the real address in part 4.

Write the name down. The steps below call it `<name>`.

## 2. Create a Cloudflare account

1. Go to <https://dash.cloudflare.com/sign-up>.
2. Sign up with an email address. This address is not shown anywhere on the site. Use one you are happy for Cloudflare to have.
3. Confirm the email.
4. **Do not add a payment method.** If a page offers a paid plan, choose Free or skip it. With no card on the account there is nothing that can be charged.

## 3. Log in from the terminal

```
npx wrangler login
```

The first time, this asks to download `wrangler` (Cloudflare's command line tool). Answer `y`.

A browser window opens. Click **Allow**. The terminal then says `Successfully logged in`.

To check which account you are logged in to:

```
npx wrangler whoami
```

## 4. Create the project

```
npx wrangler pages project create <name> --production-branch main
```

It prints the address the site will have, for example `https://<name>.pages.dev`. If it has extra letters on the end, that is the real address; use it from now on.

Nothing is online yet. The project is empty until step 3 (`3-deploy.md`).

## 5. Save the deploy command

Open `package.json` and add this line to `"scripts"`, with your name in place of `<name>`:

```json
"deploy:web": "npx wrangler pages deploy dist-web --project-name <name> --branch main --commit-dirty=true"
```

Remember the comma on the line before it.

Why the two extra flags:

- `--branch main` makes every upload the live site. Without it, wrangler reads the git branch you happen to be on, and an upload from any branch other than `main` becomes a hidden preview at a different address instead of going live.
- `--commit-dirty=true` only silences a warning about uncommitted files.

**The project name ends up in `package.json`, which is in git.** That is fine if the repository is private. If the repository is public and you want the site to stay unconnected to it, do not save this script: type the command by hand each time instead.

## Logging out

On a shared computer:

```
npx wrangler logout
```
