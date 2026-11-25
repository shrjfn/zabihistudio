#!/usr/bin/env bash
# Builds dist/zabihi.zip — upload it in WordPress: Appearance → Themes → Add New → Upload Theme.
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/build-i18n.mjs
mkdir -p dist
rm -f dist/zabihi.zip
(cd theme && zip -rq ../dist/zabihi.zip zabihi -x '*.DS_Store')
echo "dist/zabihi.zip ($(du -h dist/zabihi.zip | cut -f1))"
