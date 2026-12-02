#!/usr/bin/env bash
# Builds dist/preview-site/ — a self-contained copy of the static preview that can be
# uploaded to any static host (Netlify Drop, GitHub Pages, …) — and dist/zabihi-preview.zip.
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/build-i18n.mjs >/dev/null
OUT=dist/preview-site
# keep the Vercel project link (.vercel) so redeploys update the same URL
find "$OUT" -mindepth 1 -maxdepth 1 ! -name .vercel -exec rm -rf {} + 2>/dev/null || true
mkdir -p "$OUT/assets/css" "$OUT/assets/js" "$OUT/js" "$OUT/css"
cp theme/zabihi/assets/css/main.css "$OUT/assets/css/"
cp theme/zabihi/assets/js/main.js "$OUT/assets/js/"
cp -R theme/zabihi/assets/img theme/zabihi/assets/fonts theme/zabihi/assets/video "$OUT/assets/"
cp preview/js/*.js "$OUT/js/"
cp preview/css/*.css "$OUT/css/"
cp preview/*.html "$OUT/"
# Portable in-place edit (works with both macOS/BSD and GNU sed, e.g. on Vercel)
for f in "$OUT"/*.html "$OUT"/js/app.js; do
  sed 's#\.\./theme/zabihi/assets/#assets/#g' "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done
for f in "$OUT"/css/*.css; do
  sed 's#\.\./\.\./theme/zabihi/assets/#../assets/#g' "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done
echo "$OUT"
if command -v zip >/dev/null 2>&1; then
  rm -f dist/zabihi-preview.zip
  (cd dist && zip -rq zabihi-preview.zip preview-site -x '*.DS_Store')
  echo "dist/zabihi-preview.zip ($(du -h dist/zabihi-preview.zip | cut -f1))"
fi

# Deploy to Vercel (production) with:  ./tools/build-preview.sh --deploy
if [ "${1:-}" = "--deploy" ]; then
  (cd "$OUT" && npx vercel deploy --prod --yes)
fi
