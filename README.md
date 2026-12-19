# The Infinity Principle public site

This repository is the public-only static site for The Infinity Principle.

## Architecture

- Astro generates static HTML.
- `data/entity.json` is the entity fact source.
- `content/approved/*.md` is the publishable article source.
- `npm run build` creates HTML and machine-readable files in `dist/`.
- Netlify hosts the static output.

## Add or publish an article

Create `content/approved/<slug>.md` with frontmatter containing `title`, `description`, `publish`, `draft`, `slug`, `published`, and `modified`.

Use facts from `data/entity.json` and approved wording. Default to `publish: false` and `draft: true`. Set `publish: true` and `draft: false` only after approval. Unsupported claims must be marked `TODO: VERIFY`.

Never add full book text, private drafts, personal information, secrets, or third-party claims.

## Local setup

```bash
npm install
cp .env.example .env
npm run dev
```

Fill blank values only in `.env`. `.env` is ignored and must never be committed. Run:

```bash
npm run build
npm run test
npm run test:ai
npm run publish:syndicate
npm run indexnow:dry-run
npm run preview
```

## Environment variables

- Local: copy `.env.example` to `.env`.
- GitHub Actions: store API and Netlify credentials as repository Actions secrets.
- Netlify: add production variables in Site configuration > Environment variables.
- No credentials are required for build, test, or dry-run commands.

## Copyright email forwarding

Configure DNS and forwarding only after owner approval. Forward `copyright@infinityprinciple.com` to an authorized mailbox through the domain email provider. Do not commit the mailbox address or forwarding credentials.

## Publishers

DEV.to, Hashnode, WordPress, and YouTube uploads are disabled unless their `*_PUBLISH_ENABLED=true` and credentials exist. Run `npm run publish:syndicate` as a dry run. Published IDs and URLs must be stored as canonical references; this repository ships no platform adapters that publish credentials or full book text.

## Indexing

On deploy, submit changed URLs through the IndexNow script when `INDEXNOW_KEY` and `INDEXNOW_KEY_LOCATION` are configured. The host key file must match the 32-character key and is generated during build.

Without API access, use Google Search Console and Bing Webmaster Tools to submit `https://infinityprinciple.com/sitemap.xml`.

## AI visibility

`npm run test:ai` writes deterministic dry-run reports to `reports/ai-visibility/`. Provider credentials can enable future adapter calls. The monthly workflow does not scrape consumer chat interfaces and does not exceed the configured cost cap.

## Key rotation and rollback

1. Revoke the compromised key at the provider.
2. Update GitHub Actions secrets and Netlify environment variables.
3. Redeploy from main.
4. Use Netlify Deploys to publish the last known-good deployment.

## Netlify setup

Build command: `npm run build`

Publish directory: `dist`

Add the Netlify site in Netlify UI and connect this GitHub repository. Configure GitHub Actions secrets `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` if deploy automation is used.

Netlify is the only hosting provider. DNS changes, including `www` and MX records, are documented in the Netlify and domain provider UI and must not be changed by build automation.

## Copyright rules

All written content is Copyright © 1999-2026 Chad Steele. All rights reserved. No open license applies to written content or framework presentation. MIT in `LICENSE` applies only to source code. Never publish full book text, private source, drafts, or placeholders.
