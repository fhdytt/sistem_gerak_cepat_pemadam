#!/bin/sh
# Dijalankan otomatis oleh image nginx saat start: menulis env.js dari variabel SIGAP_API_BASE.
set -e
OUT="${SIGAP_ENV_FILE:-/usr/share/nginx/html/env.js}"
API="$(printf '%s' "${SIGAP_API_BASE:-}" | tr -d '"\\\r\n ' | sed 's#/*$##')"
printf 'window.SIGAP_API_BASE = "%s";\n' "$API" > "$OUT"
echo "env.js -> SIGAP_API_BASE=${API:-<satu-origin>}"
