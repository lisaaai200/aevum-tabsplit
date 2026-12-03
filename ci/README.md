# GitHub Actions workflows

`ci.yml` (contracts + web + Docker build) and `pages.yml` (static build to GitHub Pages) live here
because the token that pushed this repo had no `workflow` scope. To turn them on, copy them to
`.github/workflows/` and push with a token that has it (`gh auth refresh -s workflow`).

Until then the live site is published from the `gh-pages` branch by `scripts/publish-pages.sh`.
