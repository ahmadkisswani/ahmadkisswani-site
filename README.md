# ahmadkisswani.site

Personal portfolio of Ahmad Kisswani (Ahmad Abd Alwhb), deployed on Cloudflare Workers (static assets).

## Layout
- `public/` – the site (HTML, CSS, JS, images). Everything here is published.
- `wrangler.jsonc` – Cloudflare Worker config (Worker name `ahmad`, custom domain `ahmadkisswani.site`).

## Deploy (CI/CD)
Connected to Cloudflare **Workers Builds**:
- Push to `main` → production deploy.
- Pull request → preview URL posted on the PR.

Build settings in Cloudflare: build command empty, deploy command `npx wrangler deploy`, root `/`.

## Local preview
```bash
npx wrangler dev
```
