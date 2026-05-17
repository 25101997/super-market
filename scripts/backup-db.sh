#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="deploy/docker/.env.prod"
COMPOSE_FILE="deploy/docker/docker-compose.prod.yml"
BACKUP_DIR="backups"
mkdir -p "$BACKUP_DIR"

if [ ! -f "$ENV_FILE" ]; then
  echo "No existe $ENV_FILE"
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

DATE=$(date +%Y%m%d-%H%M%S)
FILE="$BACKUP_DIR/${POSTGRES_DB}-${DATE}.sql"
DB_CONTAINER="${COMPOSE_PROJECT_NAME:-supermarket-store-prod}-db"

docker exec -t "$DB_CONTAINER" pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB" > "$FILE"
echo "Backup creado: $FILE"
