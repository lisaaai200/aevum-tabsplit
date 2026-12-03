# TabSplit web app + gasless relayer in one container (`next start` on port 3000).
#
#   docker build -t tabsplit \
#     --build-arg NEXT_PUBLIC_TABSPLIT_AEVUM=0x… --build-arg NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM=… .
#   docker run -p 3000:3000 -e RELAYER_PRIVATE_KEY=0x… tabsplit      # key: a fresh TEST wallet with a little tQDAY
#
# NEXT_PUBLIC_* values are inlined into the browser bundle at build time, so they are build args.
# RELAYER_PRIVATE_KEY is read at runtime only and never baked into the image.
FROM node:22-slim AS build
ENV COREPACK_HOME=/tmp/corepack NEXT_TELEMETRY_DISABLED=1
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/aevum/package.json packages/aevum/
COPY web/package.json web/
COPY examples/package.json examples/
RUN pnpm install --frozen-lockfile
COPY packages packages
COPY web web
ARG NEXT_PUBLIC_NETWORKS=aevum
ARG NEXT_PUBLIC_TABSPLIT_AEVUM=
ARG NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM=
ARG NEXT_PUBLIC_REPO_URL=https://github.com/lisaaai200/aevum-tabsplit
ARG NEXT_PUBLIC_WC_PROJECT_ID=
ENV NEXT_PUBLIC_NETWORKS=$NEXT_PUBLIC_NETWORKS \
    NEXT_PUBLIC_TABSPLIT_AEVUM=$NEXT_PUBLIC_TABSPLIT_AEVUM \
    NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM=$NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM \
    NEXT_PUBLIC_REPO_URL=$NEXT_PUBLIC_REPO_URL \
    NEXT_PUBLIC_WC_PROJECT_ID=$NEXT_PUBLIC_WC_PROJECT_ID
RUN pnpm --filter web build

FROM node:22-slim
ENV COREPACK_HOME=/tmp/corepack NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
RUN corepack enable
WORKDIR /app
COPY --from=build /app /app
USER node
EXPOSE 3000
CMD ["pnpm", "--filter", "web", "start"]
