#!/usr/bin/env bash
# Sync nginx configs from repo to /etc/nginx/, validate, reload.
#
# Source of truth:
#   - deploy/nginx/*.conf  → /etc/nginx/sites-available/  (vhosts)
#
# Edits to nginx config done directly on the droplet will be overwritten
# on the next deploy — use the repo.

set -euo pipefail

NGINX_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/nginx" && pwd)"
SITES_AVAILABLE="/etc/nginx/sites-available"
SITES_ENABLED="/etc/nginx/sites-enabled"

CHANGED=0

for src in "$NGINX_DIR"/*.conf; do
  name="$(basename "$src" .conf)"
  dest="$SITES_AVAILABLE/$name"
  if [ -f "$dest" ] && cmp -s "$src" "$dest"; then
    continue
  fi
  cp "$src" "$dest"
  ln -sf "$dest" "$SITES_ENABLED/$name"
  echo "[nginx] synced vhost $name"
  CHANGED=1
done

if [ "$CHANGED" -eq 1 ]; then
  if nginx -t 2>&1; then
    systemctl reload nginx
    echo "[nginx] reloaded"
  else
    echo "[nginx] config invalid — NOT reloading; existing config still active"
    exit 1
  fi
else
  echo "[nginx] no changes"
fi
