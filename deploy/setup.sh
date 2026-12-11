#!/usr/bin/env bash
# One-time setup of the portfolio on an Ubuntu server, from the cloned repo:
#
#   sudo bash deploy/setup.sh                 # for ndibrainwebje.com
#   sudo bash deploy/setup.sh example.com     # for another domain
#
# It installs Node 22 and Caddy if missing, builds the site, runs it as a
# systemd service on 127.0.0.1:3000, puts Caddy in front with automatic HTTPS
# (www redirects to the bare domain) and opens ports 80 and 443.
# Safe to run again: it only changes what it manages.
set -euo pipefail

DOMAIN="${1:-ndibrainwebje.com}"
PORT="${PORT:-3000}"
SERVICE=ndibrain
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ $EUID -ne 0 ]]; then echo "Run it with sudo: sudo bash deploy/setup.sh $DOMAIN" >&2; exit 1; fi
APP_USER="${SUDO_USER:-$(stat -c %U "$APP_DIR")}"
step() { printf '\n\033[1;33m== %s\033[0m\n' "$*"; }

step "Checking ports 80 and 443"
busy="$(ss -ltnpH '( sport = :80 or sport = :443 )' 2>/dev/null | grep -v caddy || true)"
if [[ -n "$busy" ]]; then
  echo "Another program already serves port 80 or 443:" >&2
  echo "$busy" >&2
  echo "Stop it (or tell Claude which one it is) and run this again." >&2
  exit 1
fi

step "Node.js 22"
if ! command -v node >/dev/null || (( $(node -p 'process.versions.node.split(".")[0]') < 22 )); then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
node -v

step "Caddy"
if ! command -v caddy >/dev/null; then
  apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl gnupg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update
  apt-get install -y caddy
fi
caddy version

step "Building the site as $APP_USER"
sudo -u "$APP_USER" -H bash -c "cd '$APP_DIR' && npm ci --no-audit --no-fund && npm run build"

step "Service $SERVICE"
cat > /etc/$SERVICE.env <<EOF
NODE_ENV=production
PORT=$PORT
HOST=127.0.0.1
SITE_URL=https://$DOMAIN
EOF
cat > /etc/systemd/system/$SERVICE.service <<EOF
[Unit]
Description=NDI BRAIN WEBJE portfolio ($DOMAIN)
After=network.target

[Service]
Type=simple
User=$APP_USER
WorkingDirectory=$APP_DIR
EnvironmentFile=/etc/$SERVICE.env
ExecStart=$(command -v node) dist/main.js
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable $SERVICE >/dev/null
systemctl restart $SERVICE

step "Caddy site for $DOMAIN"
mkdir -p /etc/caddy/sites
cat > /etc/caddy/sites/$SERVICE.caddy <<EOF
$DOMAIN {
	encode zstd gzip
	reverse_proxy 127.0.0.1:$PORT
}

www.$DOMAIN {
	redir https://$DOMAIN{uri} permanent
}
EOF
# Replace the stock "welcome page" Caddyfile; otherwise just make sure our site is imported.
if grep -q '/usr/share/caddy' /etc/caddy/Caddyfile 2>/dev/null; then
  echo 'import sites/*.caddy' > /etc/caddy/Caddyfile
elif ! grep -q 'import sites/\*\.caddy' /etc/caddy/Caddyfile 2>/dev/null; then
  printf '\nimport sites/*.caddy\n' >> /etc/caddy/Caddyfile
fi
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null
systemctl enable caddy >/dev/null
systemctl reload caddy 2>/dev/null || systemctl restart caddy

step "Firewall: ports 80 and 443"
# Ubuntu images on Oracle Cloud reject everything but SSH in iptables.
for p in 80 443; do
  iptables -C INPUT -p tcp --dport $p -j ACCEPT 2>/dev/null || iptables -I INPUT 1 -p tcp --dport $p -j ACCEPT
done
if command -v netfilter-persistent >/dev/null; then netfilter-persistent save >/dev/null; fi
if command -v ufw >/dev/null && ufw status | grep -q 'Status: active'; then ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; fi

step "Checking the site"
for _ in $(seq 1 20); do
  code="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/" || true)"
  [[ "$code" == 200 ]] && break
  sleep 1
done
if [[ "$code" != 200 ]]; then
  echo "The app did not answer (HTTP $code). Logs: journalctl -u $SERVICE -n 50" >&2
  exit 1
fi
echo "The app answers on 127.0.0.1:$PORT."

IP="$(curl -s -4 https://ifconfig.me || true)"
cat <<EOF

Done. Last steps:
  1. In Vercel > Domains > $DOMAIN, add two DNS records:
       A   @    ${IP:-<the server public IP>}
       A   www  ${IP:-<the server public IP>}
  2. If the server is on a cloud with its own firewall (Oracle Cloud: the
     subnet's Security List), allow TCP 80 and 443 from 0.0.0.0/0.
  3. Once DNS points here, Caddy gets the HTTPS certificate by itself:
       https://$DOMAIN
     Its progress: journalctl -u caddy -f

To publish later changes:  bash deploy/update.sh
EOF
