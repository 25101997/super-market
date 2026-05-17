COMPOSE_FILE=deploy/docker/docker-compose.yml
COMPOSE_DEV_FILE=deploy/docker/docker-compose.dev.yml
ENV_FILE=deploy/docker/.env
PROD_ENV_FILE=deploy/docker/.env.prod
COMPOSE_PROD_FILE=deploy/docker/docker-compose.prod.yml

.PHONY: env prod-env up down logs ps build restart clean dev-up dev-down dev-logs prod-up prod-down prod-logs prod-ps prod-build prod-restart prod-clean db-shell api-shell web-shell backup-db

env:
	@if [ ! -f $(ENV_FILE) ]; then cp deploy/docker/.env.example $(ENV_FILE); echo "Archivo $(ENV_FILE) creado"; else echo "$(ENV_FILE) ya existe"; fi

up: env
	docker compose -f $(COMPOSE_FILE) --env-file $(ENV_FILE) up -d --build

down:
	docker compose -f $(COMPOSE_FILE) --env-file $(ENV_FILE) down

logs:
	docker compose -f $(COMPOSE_FILE) --env-file $(ENV_FILE) logs -f

ps:
	docker compose -f $(COMPOSE_FILE) --env-file $(ENV_FILE) ps

build: env
	docker compose -f $(COMPOSE_FILE) --env-file $(ENV_FILE) build --no-cache

restart: down up

clean:
	docker compose -f $(COMPOSE_FILE) --env-file $(ENV_FILE) down -v --remove-orphans

dev-up: env
	docker compose -f $(COMPOSE_DEV_FILE) --env-file $(ENV_FILE) up -d --build

dev-down:
	docker compose -f $(COMPOSE_DEV_FILE) --env-file $(ENV_FILE) down

dev-logs:
	docker compose -f $(COMPOSE_DEV_FILE) --env-file $(ENV_FILE) logs -f

db-shell:
	docker compose -f $(COMPOSE_DEV_FILE) --env-file $(ENV_FILE) exec database psql -U store_user -d supermarket_store

api-shell:
	docker compose -f $(COMPOSE_DEV_FILE) --env-file $(ENV_FILE) exec api sh

web-shell:
	docker compose -f $(COMPOSE_DEV_FILE) --env-file $(ENV_FILE) exec web sh

prod-env:
	@if [ ! -f $(PROD_ENV_FILE) ]; then cp deploy/docker/.env.prod.example $(PROD_ENV_FILE); echo "Archivo $(PROD_ENV_FILE) creado"; else echo "$(PROD_ENV_FILE) ya existe"; fi

prod-up: prod-env
	docker compose -f $(COMPOSE_PROD_FILE) --env-file $(PROD_ENV_FILE) up -d --build

prod-down:
	docker compose -f $(COMPOSE_PROD_FILE) --env-file $(PROD_ENV_FILE) down

prod-logs:
	docker compose -f $(COMPOSE_PROD_FILE) --env-file $(PROD_ENV_FILE) logs -f

prod-ps:
	docker compose -f $(COMPOSE_PROD_FILE) --env-file $(PROD_ENV_FILE) ps

prod-build: prod-env
	docker compose -f $(COMPOSE_PROD_FILE) --env-file $(PROD_ENV_FILE) build --no-cache

prod-restart: prod-down prod-up

prod-clean:
	docker compose -f $(COMPOSE_PROD_FILE) --env-file $(PROD_ENV_FILE) down -v --remove-orphans

backup-db:
	./scripts/backup-db.sh
