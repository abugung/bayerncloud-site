# syntax=docker/dockerfile:1

# Same pinned Node version as the BayTM-Board and Statistik-Portal images.
# Astro 6 needs Node >= 22.12. Bump this line to update.
ARG NODE_VERSION=22.23.4

# --------------------------------------------
# Shared base: slim image + pinned pnpm major
FROM node:${NODE_VERSION}-bookworm-slim AS base
WORKDIR /app
ARG PNPM_VERSION=10
RUN npm install -g "pnpm@${PNPM_VERSION}"

# --------------------------------------------
# All dependencies (dev included), for the build
FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm-store \
  pnpm install --frozen-lockfile --store-dir /pnpm-store

# --------------------------------------------
# Build the site
FROM deps AS builder
COPY . .
RUN rm -f .env .env.*
ENV NODE_ENV=production
ENV ASTRO_TELEMETRY_DISABLED=1

# Astro inlines every import.meta.env.X into the build output, so these are
# read during `astro build`, not when the container starts. A value changed in
# GitHub needs a new build (push to main or "Run workflow").
# `site`, sitemap and canonical URLs come from VITE_APP_BASE_URL.
ARG VITE_APP_BASE_URL=https://bayerncloud.digital
ARG GA4_MEASUREMENT_ID=
ARG TURNSTILE_SITEKEY=
ARG SMTP_HOST=
ARG SMTP_USER=
ENV VITE_APP_BASE_URL=$VITE_APP_BASE_URL \
  GA4_MEASUREMENT_ID=$GA4_MEASUREMENT_ID \
  TURNSTILE_SITEKEY=$TURNSTILE_SITEKEY \
  SMTP_HOST=$SMTP_HOST \
  SMTP_USER=$SMTP_USER

# Secret values are build secrets, mounted for this one step only, so they are
# in no ENV/ARG and not in `docker history`. Note: because Astro inlines
# import.meta.env, they do end up in the compiled server code in dist/server.
# The image must therefore stay in the private registry.
RUN --mount=type=secret,id=bct_api_token \
  --mount=type=secret,id=smtp_password \
  --mount=type=secret,id=turnstile_secret_key \
  BCT_API_TOKEN="$(cat /run/secrets/bct_api_token 2>/dev/null || true)" \
  SMTP_PASSWORD="$(cat /run/secrets/smtp_password 2>/dev/null || true)" \
  TURNSTILE_SECRET_KEY="$(cat /run/secrets/turnstile_secret_key 2>/dev/null || true)" \
  pnpm run build

# --------------------------------------------
# Production runner
FROM node:${NODE_VERSION}-bookworm-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV ASTRO_TELEMETRY_DISABLED=1
# server.mjs listens on VITE_APP_PUBLIC_PORT (default 8080)
ENV VITE_APP_PUBLIC_PORT=3000

RUN addgroup --system --gid 1001 nodejs && \
  adduser --system --uid 1001 --ingroup nodejs astro

# The full node_modules, not a --prod install: the server build imports
# lucide-react and @radix-ui/react-slot, which package.json lists as
# devDependencies. Once those move to "dependencies", this can become a
# `pnpm install --prod` stage for a smaller image.
COPY --from=deps --chown=astro:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=astro:nodejs /app/dist ./dist
COPY --from=builder --chown=astro:nodejs /app/server.mjs /app/package.json ./

USER astro
EXPOSE 3000

# node:*-slim ships neither wget nor curl, so probe with Node's fetch.
HEALTHCHECK --interval=30s --timeout=15s --retries=5 --start-period=60s \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.mjs"]
