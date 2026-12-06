# Stage 1: Build static bundle with pinned Node LTS
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY tsconfig.json vite.config.ts index.html ./
COPY public ./public
COPY scripts ./scripts
COPY src ./src

RUN npm run typecheck && npm run build

# Stage 2: Serve with non-root unprivileged Nginx
FROM nginxinc/nginx-unprivileged:1.27-alpine

USER 101

COPY --chown=101:101 deploy/security-headers.conf /etc/nginx/snippets/thozho-security-headers.conf
COPY --chown=101:101 deploy/nginx-container.conf /etc/nginx/conf.d/default.conf
COPY --from=builder --chown=101:101 /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
