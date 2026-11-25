#!/usr/bin/env bash
# Builds dist/preview-site/ — a self-contained copy of the static preview that can be
# uploaded to any static host (Netlify Drop, GitHub Pages, …) — and dist/zabihi-preview.zip.
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/build-i18n.mjs >/dev/null
OUT=dist/preview-site
rm -rf "$OUT" && mkdir -p "$OUT/assets/css" "$OUT/assets/js" "$OUT/js"
cp theme/zabihi/assets/css/main.css "$OUT/assets/css/"
cp theme/zabihi/assets/js/main.js "$OUT/assets/js/"
cp -R theme/zabihi/assets/img theme/zabihi/assets/fonts "$OUT/assets/"
cp preview/js/*.js "$OUT/js/"
cp preview/*.html "$OUT/"
sed -i '' 's#\.\./theme/zabihi/assets/#assets/#g' "$OUT"/*.html "$OUT"/js/app.js
rm -f dist/zabihi-preview.zip
(cd dist && zip -rq zabihi-preview.zip preview-site -x '*.DS_Store')
echo "$OUT  +  dist/zabihi-preview.zip ($(du -h dist/zabihi-preview.zip | cut -f1))"
