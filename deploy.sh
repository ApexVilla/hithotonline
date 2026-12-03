#!/usr/bin/env bash
# Atualiza o site na VPS: pull, build e cópia do dist/ para o Nginx.
# Rode a partir do clone, por exemplo /opt/hithotonline.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
DEST="${DEST:-/var/www/hithotonline}"

cd "$ROOT"
git pull --ff-only
npm ci
npm run build
mkdir -p "$DEST"
rsync -a --delete dist/ "$DEST/"
echo "Publicado em $DEST"
