<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/banner-dark.svg">
    <img src=".github/banner-light.svg" alt="README Badges: badges and tech icons that match, in light and dark" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/mscode-pl/badges/actions/workflows/ci.yml"><img src="https://badges.mscode.pl/github/actions/mscode-pl/badges/ci.yml?branch=master&label=tests" alt="Tests"></a>
  <a href="https://github.com/mscode-pl/badges"><img src="https://badges.mscode.pl/github/stars/mscode-pl/badges" alt="Stars"></a>
  <img src="https://badges.mscode.pl/badge/cloudflare/workers/F38020?icon=cloudflare" alt="Cloudflare Workers">
  <a href="LICENSE"><img src="https://badges.mscode.pl/github/license/mscode-pl/badges" alt="License"></a>
</p>

<p align="center">
  Badges and tech icon rows for your README, in light and dark.<br>
  Static and live npm, Packagist and GitHub badges, profile buttons and 100+ icons, drawn as vector paths so they look the same everywhere.
</p>

<p align="center">
  <a href="https://badges.mscode.pl"><b>badges.mscode.pl</b></a> ·
  <a href="#badges">Badges</a> ·
  <a href="#icons">Icons</a> ·
  <a href="#options">Options</a> ·
  <a href="#run-it-yourself">Run it yourself</a>
</p>

---

## Why

shields.io, skillicons.dev and the profile view counters are great, but they come in different looks, and skillicons has no Hono, Caddy, Traefik, GoLand, Stripe, Strapi, Przelewy24 or InPost. Here badges, buttons and icons share one style, every badge has a light and a dark variant for `<picture>`, and the text is drawn as paths, so widths are exact and nothing gets clipped on machines without the fonts.

## Badges

The page at [badges.mscode.pl](https://badges.mscode.pl) has a badge maker and every badge with Markdown to copy.

| Badge | URL |
|---|---|
| Static | `/badge/<label>/<message>/<color>`, e.g. `/badge/node/22+/339933` |
| npm version, downloads, license | `/npm/v/<package>`, `/npm/dm/<package>` (also `dw`, `dy`), `/npm/l/<package>` |
| Packagist version, downloads, license | `/packagist/v/<vendor>/<package>`, `/packagist/dt/...` (also `dm`, `dd`), `/packagist/l/...` |
| GitHub Actions | `/github/actions/<owner>/<repo>/<workflow file>?branch=master` |
| GitHub stars, license | `/github/stars/<owner>/<repo>`, `/github/license/<owner>/<repo>` |
| Profile views | `/views/<name>`, `?base=1000` to start from a number. Never cached, so every view counts |
| WakaTime coding time | `/wakatime/<user>`, or with a range: `/wakatime/<user>/7d` (also `30d`, `6m`, `1y`, `all`), `?lang=TypeScript` for one language |
| Wakapi coding time | `/wakapi/<user>` on wakapi.dev, `?instance=wakapi.example.com` for your own instance. Same ranges and `lang` |

In static badges `_` is a space and `__` an underscore. WakaTime and Wakapi only answer for users whose stats are public. When an upstream API fails, the badge says `unknown` instead of breaking the image.

## Icons

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://badges.mscode.pl/icons?i=react,ts,hono&theme=dark">
  <img src="https://badges.mscode.pl/icons?i=react,ts,hono&theme=light" alt="React, TypeScript, Hono" height="40">
</picture>
```

Three themes: `dark` (default), `light` and `color`, where every tile takes its brand colour:

![React, TypeScript, Hono, Docker, Discord](https://badges.mscode.pl/icons?i=react,ts,hono,docker,discord&theme=color)

Ids follow skillicons (`ts`, `py`, `postgres`, `idea`) and accept Simple Icons slugs as aliases. `perline=` wraps the row, 15 by default. The [icon builder](https://badges.mscode.pl/#icons) lets you pick, reorder and copy a row.

## Options

| Query | Effect |
|---|---|
| `theme` | `light` (default for badges) or `dark` (default for icons) |
| `style` | `flat` (default) or `button`; `for-the-badge` works too |
| `color`, `labelColor` | Hex without `#`, or a name such as `blue`, `green`, `red`, `orange`, `gray` |
| `label` | Replaces the label; `label=` drops it |
| `icon` | An icon id; `logo` works too |

## Run it yourself

```bash
pnpm install
pnpm dev        # http://localhost:8787
pnpm test
pnpm deploy     # needs a Cloudflare account
```

Set `GITHUB_TOKEN` with `wrangler secret put GITHUB_TOKEN` to lift the GitHub API rate limit. A token with no scopes is enough for public repositories.

Every request is counted in the Analytics Engine dataset `badges_usage` (no IPs, no cookies) and shown at [`/stats`](https://badges.mscode.pl/stats). The page needs two secrets: `STATS_ACCOUNT_ID` and `STATS_TOKEN`, an API token with Account Analytics Read.

To add icons, edit the list in `scripts/build-icons.mjs` and run `pnpm icons`. `pnpm banner` redraws the README banners from the live service.

## License

MIT. Badges are free to use anywhere, no attribution needed.

## Credits

Badge fonts: [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), copies in `fonts/`. Page fonts: [Geist](https://github.com/vercel/geist-font) and [Outfit](https://github.com/Outfitio/Outfit-Fonts), copies in `public/fonts/`. All under the SIL Open Font License. Brand icons: full-colour logos from [devicon](https://github.com/devicons/devicon) (MIT, copies in `icons/devicon/`) and one-colour marks from [Simple Icons](https://simpleicons.org) (CC0). PHP, VS Code and LinkedIn logos from Wikimedia Commons. Logos are trademarks of their owners. PHP, Visual Studio Code, LinkedIn and InPost logos from Wikimedia Commons (public domain), Przelewy24 from przelewy24.pl, sources in `icons/brand/`. Logos remain trademarks of their owners.

---

<p align="center">
  <a href="https://mscode.pl">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/mscode-logo-white.svg">
      <img src=".github/mscode-logo-black.svg" alt="MSCode" height="28">
    </picture>
  </a>
</p>

<p align="center">
  Built and maintained by <a href="https://mscode.pl">MSCode</a>, a Polish software house that makes websites and web and mobile apps.
</p>

<p align="center">
  <a href="https://mscode.pl">mscode.pl</a> · <a href="https://github.com/mscode-pl">More packages</a> · <a href="https://github.com/mscode-pl/badges/issues">Report an issue</a>
</p>
