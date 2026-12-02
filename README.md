# WrightEagle Website

Static website for the WrightEagle.AI team.

## Seasons

- `/` is the 2027 homepage. Its current content is the team introduction,
  robot platforms, the Task 1 demo video, team photo, instructors, confirmed members, interns,
  publications, the 2027 TDP, contact information,
  and links to past seasons. Add confirmed 2027 materials
  here incrementally.
- `/archive/2026/` preserves the previous season's members, robots,
  publications, competition history, video, and Team Description Paper.
- The 2026 content snapshot lives in `app/archive/2026/`, including its own
  video ID and robot images. Update current-season components separately;
  do not replace archived material with 2027 information.
- The archived PDF is
  `public/archive/2026/WrightEagle_AI_Team_Description_Paper_2026.pdf`.
  The original PDF URL remains available for existing bookmarks.
- The current TDP is `public/WrightEagle_AI_TDP_2027.pdf`, linked from the
  homepage. Replace this file when publishing a revised 2027 TDP; leave the
  archived PDF and the original 2026 PDF URL unchanged.
- Current-season photos live in `app/assets/shihe-r1-pro.png` and
  `app/assets/team-2027.jpg`. The build generates optimized image formats;
  both photos are displayed without cropping. The 2027 robot section identifies
  Shihe R1 Pro as the competition platform and Galaxea R1 Lite as the research
  and testing platform.
- The homepage's `#demo` section embeds the 2027 qualification video from
  YouTube: https://www.youtube.com/watch?v=-CIC2Qd6Bq8. It demonstrates guest
  reception, seating, and introductions between two guests. The player uses
  YouTube's privacy-enhanced embed domain and includes a direct viewing link.
  Update `YOUTUBE_VIDEO_ID` in `app/constants.ts` to replace the current video;
  the 2026 archive keeps its own video ID.
  Local MP4 and poster backups are stored in `output/video/`, outside `public/`
  and excluded from Git. They are not required for site playback and are not
  copied into the static deployment. Playback requires access to YouTube and
  embedding to remain enabled for the uploaded video.
- Both page routes are prerendered in `react-router.config.ts` so direct
  visits and refreshes work on static hosts.

## Git Recovery

The pre-refresh website is recorded in the annotated tag
`backup/2026-before-2027`, at commit `706f863203a950c43384b3b139bcbad67f3925c7`.
The 2027 refresh is published from `main`. The `site/2027-refresh` branch
records the refresh work; the backup tag preserves the original website.

To inspect the saved version without overwriting current work, first commit
or stash any pending edits, then create a recovery branch:

```bash
git switch -c restore/2026 backup/2026-before-2027
```

To return to the new site:

```bash
git switch site/2027-refresh
```

A verified full-history bundle was also saved beside the local checkout as
`../WrightEagle-before-2027.bundle`. It can restore a separate checkout:

```bash
git clone -b main ../WrightEagle-before-2027.bundle ../WrightEagle-restored
```

These commands change local checkouts, not the deployed website. After a
future deployment, use `git revert` on the relevant change commits and push
the revert to `main` to restore the published version while retaining history.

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

For a subdirectory deployment, prerendered HTML is nested beneath that base
inside `build/client`. Copy the nested directory's contents into the output
root before uploading, as the GitHub Pages workflow does. This includes
`archive/2026/index.html`; retain the root `assets` and `archive` directories.

For the USTC staff website, build with:

```bash
SITE_BASE_URL=/~jianmin/wrighteagle/ SITE_BASENAME=/~jianmin/wrighteagle bun run build
```

## GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

Published website: https://ustc-wrighteagle-ai.github.io/WrightEagle_Homepage/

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
