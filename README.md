# WrightEagle Website

Static website for the WrightEagle.AI team.

## Development

```bash
bun install
bun run dev
```

## Build

```bash
bun run build
```

The static output is generated in `build/client`.

## GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

After pushing to `main`, enable GitHub Pages in the repository settings:

- Source: GitHub Actions

The workflow builds with:

```bash
SITE_BASE_URL=/WrightEagle_Homepage/ SITE_BASENAME=/WrightEagle_Homepage bun run build
```

## Cloudflare Pages

Use these project settings:

```text
Build command: bun run build
Build output directory: build/client
Root directory: /
```

For Cloudflare Pages or a custom domain, leave `SITE_BASE_URL` unset so assets are served from `/`.
