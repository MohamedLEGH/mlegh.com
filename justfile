set shell := ["bash", "-euo", "pipefail", "-c"]

guix := home_directory() / ".config/guix/current/bin/guix"

default:
    @just --list

# Start the local Astro dev server
dev:
    {{guix}} shell -m manifest.scm -- npm run dev

# Build the site into dist/ in the pinned Guix environment
build:
    {{guix}} shell -m manifest.scm -- bash scripts/build.sh

# Build and publish dist/ to the server with rsync
deploy:
    ./scripts/deploy.sh
