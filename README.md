# THOZHO Technologies (`thozho.tech`)

Official website for **THOZHO Technologies — Your Digital Companion**, built with React 19, TypeScript, Vite, and Tailwind CSS.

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
npm audit --audit-level=moderate
```

## Security & Deployment Notes

- **Zero third-party runtime assets:** Fonts (`@fontsource/*`) and icons (`lucide-react`) are self-hosted inside the bundle.
- **No production source maps:** `build.sourcemap` is disabled in `vite.config.ts`.
- **Nginx hardening:** Copy `deploy/security-headers.conf` to `/etc/nginx/snippets/thozho-security-headers.conf` and `deploy/tls-headers.conf` to `/etc/nginx/snippets/thozho-tls-headers.conf`, then configure `nginx.conf.example` with your TLS certificates.
- **Containerized deployment:** `Dockerfile` builds the static bundle and serves it via non-root `nginxinc/nginx-unprivileged` on port `8080`.
