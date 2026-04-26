# ── CivicSeva Backend — Docker Commands ──────────────────────────────────────
# Run any command with: make <command>

# ── Development ───────────────────────────────────────────────────────────────

dev:
	docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

dev-build:
	docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build

dev-down:
	docker-compose -f docker-compose.yml -f docker-compose.dev.yml down

# ── Production ────────────────────────────────────────────────────────────────

up:
	docker-compose up -d

build:
	docker-compose up -d --build

down:
	docker-compose down

# Stop and delete all volumes (WARNING: wipes the database)
down-volumes:
	docker-compose down -v

# ── Database ──────────────────────────────────────────────────────────────────

# Run Prisma migrations inside the running API container
migrate:
	docker-compose exec api npx prisma migrate deploy

# Open Prisma Studio (database GUI) inside the container
studio:
	docker-compose exec api npx prisma studio

# Seed the database with test data
seed:
	docker-compose exec api npx ts-node prisma/seed.ts

# ── Logs ──────────────────────────────────────────────────────────────────────

logs:
	docker-compose logs -f api

logs-db:
	docker-compose logs -f postgres

logs-redis:
	docker-compose logs -f redis

# ── Utilities ─────────────────────────────────────────────────────────────────

# Open a shell inside the API container
shell:
	docker-compose exec api sh

# Open psql inside the postgres container
psql:
	docker-compose exec postgres psql -U civicseva -d civicseva_db

# Open redis-cli inside the redis container
redis-cli:
	docker-compose exec redis redis-cli

# Check health of all containers
status:
	docker-compose ps

.PHONY: dev dev-build dev-down up build down down-volumes migrate studio seed logs logs-db logs-redis shell psql redis-cli status