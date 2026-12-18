# BlinkBell website

Static landing page for [https://blinkbell.app](https://blinkbell.app).

All wording, prices, Polar.sh checkout links, and macOS / Windows download URLs live in [`src/siteConfig.ts`](src/siteConfig.ts).

## Edit links and copy

- `defaultLocale`: `auto` follows the browser (`zh` when the language starts with `zh`, `de` when it starts with `de`, otherwise `en`). Set `zh`, `en`, or `de` to pin a language. The visitor’s choice is stored in `localStorage`.
- `downloads.windowsUrl`, `downloads.macosUrl` (Apple Silicon), and `downloads.macosIntelUrl`: leave a field empty to show a disabled **Installer coming soon** / **安装包即将发布** state. `downloads.releaseNotesUrl` is the GitHub Release page linked under the buttons for unsigned first-launch steps.
- `pricing.single.checkoutUrl` and `pricing.family.checkoutUrl`: paste the Polar.sh checkout links. Empty values keep the prices on the page and show “Checkout soon”.
- `imprintValues`: fill name, address, email, phone, and trade details before the public launch. Empty fields render as yellow badges (`.ph`).

## Build

From this folder:

```bash
npm ci
npm run build
```

Publish directory: `dist`.

From the repository root, the Render Static Site settings are:

| Setting | Value |
| --- | --- |
| Build command | `cd website && npm ci && npm run build` |
| Publish directory | `website/dist` |

The build emits real files for `/`, `/privacy/`, `/terms/`, and `/imprint/`. Do not add a catch-all rewrite to `/index.html`, or those pages will be replaced by the home page.

Suggested response headers:

```yaml
headers:
  - path: /*
    name: X-Content-Type-Options
    value: nosniff
  - path: /*
    name: Referrer-Policy
    value: strict-origin-when-cross-origin
  - path: /*
    name: Permissions-Policy
    value: camera=(), microphone=(), geolocation=()
  - path: /assets/*
    name: Cache-Control
    value: public, max-age=31536000, immutable
```

`npm run dev` starts a local preview. `npm run preview` serves the built `dist` folder.
