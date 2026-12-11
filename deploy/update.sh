#!/usr/bin/env bash
# Publish a version from GitHub (run on the server, from the repo):
#   bash deploy/update.sh            the latest main
#   bash deploy/update.sh <commit>   main up to that commit
# GitHub Actions also runs this after each push to main: its SSH key can only start
# this script, and the commit it asks for arrives in SSH_ORIGINAL_COMMAND.
# Touches only the portfolio: its build and its "ndibrain" service.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

# A function, so bash has read the whole script before git replaces this file.
main() {
  local commit="${1:-${SSH_ORIGINAL_COMMAND:-}}" port code
  if [[ -n "$commit" && ! "$commit" =~ ^[0-9a-f]{40}$ ]]; then
    echo "Not a full commit id." >&2
    exit 1
  fi
  port="$(sed -n 's/^PORT=//p' /etc/ndibrain.env 2>/dev/null || true)"
  port="${port:-3100}"

  git fetch origin main
  if [[ -n "$commit" ]] && ! git merge-base --is-ancestor "$commit" origin/main; then
    echo "Commit $commit is not on main." >&2
    exit 1
  fi
  git merge --ff-only "${commit:-origin/main}"
  npm ci --no-audit --no-fund
  npm run build
  sudo systemctl restart ndibrain

  for _ in $(seq 1 20); do
    code="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$port/" || true)"
    [[ "$code" == 200 ]] && { echo "Updated to $(git log --oneline -1)"; exit 0; }
    sleep 1
  done
  echo "The app did not answer after the update. Logs: journalctl -u ndibrain -n 50" >&2
  exit 1
}

main "$@"
