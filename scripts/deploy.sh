#!/bin/sh
set -eu

# Ensure we run from repo root
REPO_ROOT="$(git rev-parse --show-toplevel)"
cd "$REPO_ROOT"

REMOTE_URL="$(git remote get-url origin)"
COMMIT_SHA="$(git rev-parse --short HEAD)"

echo "Building site..."
npm run build

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cp -R dist/. "$TMP_DIR/"
touch "$TMP_DIR/.nojekyll"

echo "Pushing dist/ to gh-pages branch on origin..."
git -C "$TMP_DIR" init -b gh-pages >/dev/null
git -C "$TMP_DIR" add -A
git -C "$TMP_DIR" commit -m "Deploy $COMMIT_SHA" >/dev/null
git -C "$TMP_DIR" push --force "$REMOTE_URL" gh-pages

echo "Deployed successfully to gh-pages."
