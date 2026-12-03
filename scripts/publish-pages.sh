#!/usr/bin/env bash
# Builds the static web app for Aevum testnet and publishes it to the gh-pages branch
# (GitHub Pages → "Deploy from a branch"). Reads the contract from deployments/44005.json if present.
#   ./scripts/publish-pages.sh                      # https://<owner>.github.io/<repo>/
#   RELAY_URL=https://relayer.example/api/relay ./scripts/publish-pages.sh   # enable gasless via a hosted relayer
set -euo pipefail
cd "$(dirname "$0")/.."
REMOTE_URL="$(git remote get-url origin)"
REPO_NAME="$(basename -s .git "$REMOTE_URL")"
ADDR=""; BLOCK=""
if [ -f deployments/44005.json ]; then
  ADDR="$(node -p 'require("./deployments/44005.json").tabSplit')"
  BLOCK="$(node -p 'require("./deployments/44005.json").deployBlock')"
fi
# Local .env files (fork settings, relayer key) must not leak into the public build.
stash="$(mktemp -d)"; for f in web/.env.local web/.env.production.local web/.env; do [ -f "$f" ] && mv "$f" "$stash/"; done
restore() { for f in "$stash"/.env*; do [ -e "$f" ] && mv "$f" web/; done; rmdir "$stash"; }
trap restore EXIT
rm -rf web/out web/.next
NEXT_PUBLIC_NETWORKS=aevum NEXT_PUBLIC_TABSPLIT_AEVUM="$ADDR" NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM="$BLOCK" \
NEXT_PUBLIC_RELAY_URL="${RELAY_URL:-off}" NEXT_PUBLIC_BASE_PATH="/$REPO_NAME" \
NEXT_PUBLIC_REPO_URL="https://github.com/$(gh repo view --json nameWithOwner -q .nameWithOwner)" \
  pnpm --filter web export:static
tmp="$(mktemp -d)"
cp -r web/out/. "$tmp/"
cd "$tmp"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$OLDPWD" config user.name)" -c user.email="$(git -C "$OLDPWD" config user.email)" commit -q -m "Publish TabSplit web app (TabSplit ${ADDR:-not deployed yet})"
git push -q -f "$REMOTE_URL" gh-pages
cd - >/dev/null; rm -rf "$tmp"
echo "Published gh-pages (TabSplit: ${ADDR:-not deployed yet})"
