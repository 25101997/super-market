# SuperMarket E-commerce

E-commerce base estilo supermercado usando:

- Frontend: Next.js + TypeScript + Tailwind CSS
- Backend: Go + Gin + pgxpool
- Base de datos: PostgreSQL
- Contenedores: Docker Compose
- Producción: Nginx reverse proxy + HTTPS con Certbot

## Estructura

```text
supermarket-ecommerce/
├── apps/
│   ├── api/                # API en Go
│   └── web/                # Frontend Next.js
├── database/
│   ├── init/               # SQL ejecutado automáticamente por PostgreSQL
│   └── migrations/         # Copia versionada de scripts SQL
├── deploy/
│   ├── docker/             # Compose local, dev y producción
│   └── nginx/              # Plantilla Nginx para droplet
├── scripts/                # Scripts de despliegue y backup
├── docs/
├── Makefile
└── README.md
```

## Ejecutar rápido en local

Desde la raíz del proyecto:

```bash
cp deploy/docker/.env.example deploy/docker/.env
make up
```

Abrir:

- Web: http://localhost:3000
- API health: http://localhost:8080/health
- Productos API: http://localhost:8080/api/v1/products

## Modo desarrollo con hot reload

```bash
cp deploy/docker/.env.example deploy/docker/.env
make dev-up
make dev-logs
```

En modo desarrollo:

- El código de `apps/api` se monta dentro del contenedor y usa Air para recargar Go.
- El código de `apps/web` se monta dentro del contenedor y Next.js corre con `next dev`.
- `node_modules` vive dentro de un volumen Docker para evitar problemas entre sistema host y contenedor.

## Producción en DigitalOcean

El proyecto ya incluye estos archivos para producción:

```text
deploy/docker/docker-compose.prod.yml
deploy/docker/.env.prod.example
deploy/nginx/supermarket.conf.example
scripts/deploy-prod.sh
scripts/backup-db.sh
docs/PRODUCTION_DEPLOYMENT.md
```

Resumen de despliegue:

```bash
cp deploy/docker/.env.prod.example deploy/docker/.env.prod
nano deploy/docker/.env.prod
make prod-up
```

Luego configuras Nginx en el droplet:

```bash
cp deploy/nginx/supermarket.conf.example /etc/nginx/sites-available/supermarket
nano /etc/nginx/sites-available/supermarket
ln -s /etc/nginx/sites-available/supermarket /etc/nginx/sites-enabled/supermarket
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

HTTPS:

```bash
certbot --nginx -d tudominio.com -d www.tudominio.com
certbot renew --dry-run
```

Guía completa:

```text
docs/PRODUCTION_DEPLOYMENT.md
```

## Comandos útiles

```bash
make ps             # Ver contenedores local
make logs           # Logs local
make down           # Apagar compose local
make clean          # Eliminar contenedores y volumen local

make dev-up         # Levantar desarrollo con hot reload
make dev-logs       # Logs desarrollo
make dev-down       # Apagar desarrollo

make prod-up        # Levantar producción
make prod-logs      # Logs producción
make prod-ps        # Ver contenedores producción
make prod-down      # Apagar producción
make prod-build     # Rebuild producción sin cache
make backup-db      # Backup PostgreSQL producción
```

## Endpoints principales

```text
GET  /health
GET  /api/v1/categories
GET  /api/v1/products
GET  /api/v1/products?category=abarrotes&search=arroz
GET  /api/v1/products/:id
POST /api/v1/orders
GET  /api/v1/orders/:id
```

Ejemplo para crear una orden:

```bash
curl -X POST http://localhost:8080/api/v1/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName":"Francisco Lopez",
    "customerEmail":"francisco@example.com",
    "customerPhone":"5555-5555",
    "deliveryType":"pickup",
    "address":"Recoger en tienda",
    "items":[{"productId":1,"quantity":2},{"productId":8,"quantity":1}]
  }'
```

## Variables locales

Archivo: `deploy/docker/.env`

```env
COMPOSE_PROJECT_NAME=supermarket-store
POSTGRES_DB=supermarket_store
POSTGRES_USER=store_user
POSTGRES_PASSWORD=store_password
POSTGRES_PORT=5432
API_PORT=8080
WEB_PORT=3000
NEXT_PUBLIC_API_URL=http://localhost:8080
INTERNAL_API_URL=http://api:8080
CORS_ORIGINS=http://localhost:3000,http://localhost
```

## Variables de producción

Archivo: `deploy/docker/.env.prod`

```env
COMPOSE_PROJECT_NAME=supermarket-store-prod
POSTGRES_DB=supermarket_store
POSTGRES_USER=store_user
POSTGRES_PASSWORD=CAMBIA_ESTA_PASSWORD_SEGURA
DATABASE_URL=postgres://store_user:CAMBIA_ESTA_PASSWORD_SEGURA@database:5432/supermarket_store?sslmode=disable
CORS_ORIGINS=https://tudominio.com,https://www.tudominio.com
NEXT_PUBLIC_API_URL=https://tudominio.com
INTERNAL_API_URL=http://api:8080
```

## Nota importante sobre la base de datos

Los scripts dentro de `database/init` se ejecutan solo la primera vez que PostgreSQL crea el volumen. Si cambias el seed o el schema y quieres reiniciar todo:

```bash
make clean
make up
```

Para desarrollo:

```bash
make dev-down
docker volume rm supermarket-store-postgres-data-dev
make dev-up
```

Para producción, antes de borrar volúmenes haz backup:

```bash
make backup-db
```

## Siguientes mejoras recomendadas

1. Agregar microservicio de autenticación en Go con JWT.
2. Agregar panel administrativo para CRUD de productos.
3. Separar órdenes, inventario y pagos en servicios independientes.
4. Agregar migraciones con Goose o Atlas.
5. Agregar pruebas unitarias e integración.
6. Agregar CI/CD con GitHub Actions.
