#!/usr/bin/env bash
# Build the site inside the Guix environment provided by scripts/deploy.sh.
# `npm ci` is skipped when the lockfile and Node version are unchanged.
set -euo pipefail

cd "$(dirname "$0")/.."

stamp="node_modules/.build-environment"
want="$(node --version) $(sha256sum package-lock.json | cut -d' ' -f1)"

if [ ! -f "$stamp" ] || [ "$(cat "$stamp")" != "$want" ]; then
	echo "==> npm ci"
	npm ci
	printf '%s\n' "$want" >"$stamp"
else
	echo "==> node_modules up to date (lockfile and Node version unchanged)"
fi

npm run build
