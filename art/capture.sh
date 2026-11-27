#!/usr/bin/env bash
# Builds art/front-page.html and photographs it with headless Chrome into entry.png.
#   bash art/capture.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(dirname "$here")"
chrome="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
profile="${TMPDIR:-/tmp}/front-page-profile-$$"

node "$here/frontpage.mjs"

page="$here/front-page.html"
shot="$root/entry.png"
if command -v cygpath >/dev/null 2>&1; then
  page="$(cygpath -m "$page")"
  shot="$(cygpath -m "$shot")"
  profile="$(cygpath -m "$profile")"
fi

"$chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --user-data-dir="$profile" --window-size=1024,1024 \
  --screenshot="$shot" "file:///$page" >/dev/null 2>&1

rm -rf "$profile" || true
ls -l "$root/entry.png"
