# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Static SEO build

`npm run build` builds the browser assets, renders the React application on the
server at build time, and generates an HTML document for every URL in
`public/sitemap.xml`. It fails if a listed route is missing content or its own
canonical URL. Keep the sitemap synchronized with the routes in `src/App.tsx`.

Deploy `dist` using the complete build command (not `vite build` alone). Vercel
serves the generated pages directly, redirects www.manmaler.dk to manmaler.dk,
and serves unknown paths as 404 instead of rewriting every request to the homepage.
The JavaScript client hydrates the existing HTML, preserving navigation, language
switching and contact forms. Main content is visible even with JavaScript disabled.

Run `npm run verify:seo` after building to validate all generated pages.

## Danish quote assistant

The optional helper on `/kontakt` uses local Danish rules and quick replies.
It has no external model, access to customer records, pricing data or calendar.
Only recognised job details are transferred to the editable form. Free text can
be misunderstood, so the customer checks the scope and contact details before
confirming. Only then can the existing upload and contact requests run.
Closing the dialog discards the chat. The ordinary form remains available.

### Local checks

1. Run `npm ci` and `npm run dev -- --host 127.0.0.1`. Open `/kontakt` and choose
   **Få hjælp til din forespørgsel**. Local development shows the helper.
2. Try “Jeg skal have malet vægge og lofter i min lejlighed på 80 m² i 2630.
   Kan jeg få rabat?” Select a smaller job, then ask “Kan jeg booke i morgen?”
   Check the surfaces and date after choosing **Brug i formularen**.
3. Use fictitious data in the isolated test. Run `npm test` for conversation,
   configuration and mock mail tests. Run `npx playwright install chromium`
   once, or set `CHROMIUM_PATH` to an installed executable. Then run
   `node scripts/verify-quote.mjs`. This starts its own local server and
   intercepts outbound requests, including uploads and email submissions.
4. Run `npm run build`, `npm run verify:seo` and `npm run verify:hydration`.

### Deployment controls

The approved production build enables the public UI switch in `.env.production`.
The Danish contact page checks `GET /api/quote-assistant` at runtime before
showing the helper. The endpoint returns only a readiness flag. Missing settings
or an unavailable endpoint leave just the regular form. Configuration checks
cannot verify actual mail delivery or storage permissions.

Keep `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO` and
`BLOB_READ_WRITE_TOKEN` in the hosting provider's server settings. Never put
their values in version control or in variables with the `VITE_` prefix.
To disable the helper, set `VITE_QUOTE_ASSISTANT=false` in the build
environment and rebuild.
