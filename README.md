# Thozho Technologies (`thozho.tech`)

Official website for **Thozho Technologies — Your Digital Companion**, built with React 19, TypeScript, Vite, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

## Build & Security Verification

```bash
npm run typecheck
npm run build
npm run test:security
```

## Live Chat (tawk.to) Configuration

Set these environment variables (or configure them in your Docker Compose environment on the VPS) to enable the live chat widget:

- `VITE_TAWK_PROPERTY_ID`
- `VITE_TAWK_WIDGET_ID`

## Security & Deployment Notes

- **Zero third-party font CDNs:** Fonts (`@fontsource/*`) and icons (`lucide-react`) are self-hosted inside the bundle.
- **No production source maps:** `build.sourcemap` is disabled in `vite.config.ts`.
- **Hardened Nginx & CSP:** Configured in `deploy/security-headers.conf` and `deploy/nginx-full.conf`, allowing Google Maps embeds (`frame-src`) and `tawk.to` widgets while blocking `object-src` and `frame-ancestors`.
