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

## Contact Inbox Backend & Admin Portal

Contact form submissions on `/contact` are posted to `POST /api/contact`, validated server-side, stored in a persistent SQLite database (`/data/thozho.sqlite` inside Docker), and optionally forwarded via SMTP to `CONTACT_RECIPIENT_EMAIL` (defaults to `thozhotech@gmail.com`).

### Local Backend Run & Tests

```bash
npm --prefix server install
npm --prefix server test
ADMIN_PASSWORD="change-me" npm --prefix server start
```

In development, Vite proxies `/api/*` to `http://127.0.0.1:4000`. Visit `/admin` to view, filter, annotate, export (CSV), or delete inquiries.

### Production Environment Variables (`thozho-api`)

- `ADMIN_PASSWORD` or `ADMIN_PASSWORD_HASH` (required to sign in at `/admin`)
- `JWT_SECRET` (optional; if omitted, persisted randomly in `${DATA_DIR}/jwt.secret`)
- `CONTACT_RECIPIENT_EMAIL` (default: `thozhotech@gmail.com`)
- `ALLOWED_ORIGINS` (default: `https://thozho.tech`)
- Optional SMTP email alerts: `SMTP_HOST`, `SMTP_PORT` (default `587`), `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

## Live Chat (tawk.to) Configuration

Set these environment variables (or configure them in your Docker Compose environment on the VPS) to enable the live chat widget:

- `VITE_TAWK_PROPERTY_ID`
- `VITE_TAWK_WIDGET_ID`

## Security & Deployment Notes

- **Zero third-party font CDNs:** Fonts (`@fontsource/*`) and icons (`lucide-react`) are self-hosted inside the bundle.
- **No production source maps:** `build.sourcemap` is disabled in `vite.config.ts`.
- **Hardened Nginx & CSP:** Configured in `deploy/security-headers.conf` and `deploy/nginx-full.conf`, allowing Google Maps embeds (`frame-src`) and `tawk.to` widgets while blocking `object-src` and `frame-ancestors`.
