#!/usr/bin/env bash
# Publish the latest version from GitHub (run on the server, from the repo):
#   bash deploy/update.sh
# Touches only the portfolio: its build and its "ndibrain" service.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
PORT="$(sed -n 's/^PORT=//p' /etc/ndibrain.env 2>/dev/null || true)"
PORT="${PORT:-3100}"

git pull --ff-only
npm ci --no-audit --no-fund
npm run build
sudo systemctl restart ndibrain

for _ in $(seq 1 20); do
  code="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/" || true)"
  [[ "$code" == 200 ]] && { echo "Updated to $(git log --oneline -1)"; exit 0; }
  sleep 1
done
echo "The app did not answer after the update. Logs: journalctl -u ndibrain -n 50" >&2
exit 1
