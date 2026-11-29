#!/usr/bin/env bash
# Build the site and publish it to the Debian VM (mlegh).
#
# One-time server prerequisites, handled outside this repository:
#   - rsync installed;
#   - Caddy configured to serve /srv/mlegh.com;
#   - /srv/mlegh.com exists and is writable by the deploy user.
#
# This script only builds locally and rsyncs the result.
set -euo pipefail

cd "$(dirname "$0")/.."

host="${DEPLOY_HOST:-mlegh}"
site_root="${DEPLOY_SITE_ROOT:-/srv/mlegh.com}"

git submodule update --init --recursive

# Build in the pinned Guix environment (`npm ci` when needed, then Astro).
# No fallback: without Guix, fail.
guix_bin="$HOME/.config/guix/current/bin/guix"
if [ -x "$guix_bin" ]; then
	"$guix_bin" shell -m manifest.scm -- bash scripts/build.sh
elif command -v guix >/dev/null; then
	guix shell -m manifest.scm -- bash scripts/build.sh
else
	echo "error: guix not found; refusing to build outside the pinned environment" >&2
	exit 1
fi

# Publish the build output directly into the served directory.
rsync -azc --delete dist/ "$host:$site_root/"

echo "Deployed to https://mlegh.com"
