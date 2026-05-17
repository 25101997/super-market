#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="deploy/docker/.env.prod"
COMPOSE_FILE="deploy/docker/docker-compose.prod.yml"

if [ ! -f "$ENV_FILE" ]; then
  echo "No existe $ENV_FILE"
  echo "Crea el archivo con: cp deploy/docker/.env.prod.example deploy/docker/.env.prod"
  exit 1
fi

docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" up -d --build
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" ps
