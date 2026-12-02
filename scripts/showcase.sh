#!/usr/bin/env bash
# Showcase the v3 POC: serve pocs/v3 and open every Theme in the browser.
#
#   pocs/v3/scripts/showcase.sh             # 3 Themes (Control only): 3 tabs
#   pocs/v3/scripts/showcase.sh --variants  # 3 Themes x Control + Variants A/B/C: 12 tabs
#   PORT=5000 pocs/v3/scripts/showcase.sh   # other port (default 4175)
#
# Ctrl+C stops the server.
set -euo pipefail

PORT="${PORT:-4175}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BASE="http://localhost:$PORT/"

THEMES=("" "theme=arcade" "theme=cartridge")   # "" = Tetromino (default Theme)
VARIANTS=("")
if [[ "${1:-}" == "--variants" ]]; then
  VARIANTS=("" "v=a" "v=b" "v=c")
fi

open_url() {
  if command -v open >/dev/null; then open "$1"; else xdg-open "$1" >/dev/null 2>&1 & fi
}

SERVER_PID=""
if lsof -ti :"$PORT" >/dev/null 2>&1; then
  echo "Port $PORT already in use: reusing the server running there."
else
  python3 -m http.server "$PORT" --directory "$ROOT" >/dev/null 2>&1 &
  SERVER_PID=$!
  trap 'kill "$SERVER_PID" 2>/dev/null; echo; echo "Server stopped."' EXIT
  trap 'exit 130' INT TERM
  for _ in {1..20}; do
    curl -s -o /dev/null "$BASE" && break
    sleep 0.2
  done
fi

for t in "${THEMES[@]}"; do
  for v in "${VARIANTS[@]}"; do
    q="$(IFS='&'; p=($t $v); echo "${p[*]:-}")"
    url="$BASE${q:+?$q}"
    echo "Opening $url"
    open_url "$url"
  done
done

if [[ -n "$SERVER_PID" ]]; then
  echo "Serving pocs/v3 at $BASE (Ctrl+C to stop)"
  wait "$SERVER_PID"
fi
