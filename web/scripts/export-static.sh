#!/usr/bin/env bash
# Static build of the web app into web/out (GitHub Pages or any static host).
# Route handlers can't be exported, so the relayer (src/app/api) is moved aside for the build.
#   NEXT_PUBLIC_BASE_PATH=/aevum-tabsplit NEXT_PUBLIC_RELAY_URL=off pnpm --filter web export:static
set -euo pipefail
cd "$(dirname "$0")/.."
stash="$(mktemp -d)"
mv src/app/api "$stash/api"
restore() { mv "$stash/api" src/app/api; rmdir "$stash"; }
trap restore EXIT
export STATIC_EXPORT=1
export NEXT_PUBLIC_RELAY_URL="${NEXT_PUBLIC_RELAY_URL:-off}"
npx next build
touch out/.nojekyll
echo "Static site in web/out (base path: ${NEXT_PUBLIC_BASE_PATH:-/})"
