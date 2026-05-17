# Despliegue en producción: DigitalOcean + Namecheap + Docker Compose

Esta guía asume que tienes un droplet Ubuntu, un dominio comprado en Namecheap y este proyecto clonado en el servidor.

## 1. DNS en Namecheap

En Namecheap configura estos registros:

```text
A Record | @   | IP_PUBLICA_DEL_DROPLET
A Record | www | IP_PUBLICA_DEL_DROPLET
```

Espera la propagación y valida:

```bash
nslookup tudominio.com
```

## 2. Preparar el droplet

```bash
ssh root@IP_DEL_DROPLET
apt update && apt upgrade -y
apt install -y git curl ufw nginx certbot python3-certbot-nginx
curl -fsSL https://get.docker.com | sh
```

Firewall:

```bash
ufw allow OpenSSH
ufw allow 80
ufw allow 443
ufw enable
ufw status
```

No abras PostgreSQL al público.

## 3. Configurar variables de producción

Desde la raíz del proyecto:

```bash
cp deploy/docker/.env.prod.example deploy/docker/.env.prod
nano deploy/docker/.env.prod
```

Cambia obligatoriamente:

```env
POSTGRES_PASSWORD=una_password_segura
DATABASE_URL=postgres://store_user:una_password_segura@database:5432/supermarket_store?sslmode=disable
CORS_ORIGINS=https://tudominio.com,https://www.tudominio.com
NEXT_PUBLIC_API_URL=https://tudominio.com
```

`INTERNAL_API_URL=http://api:8080` debe quedarse así porque es la URL interna entre contenedores.

## 4. Levantar contenedores

```bash
make prod-up
make prod-ps
make prod-logs
```

Validar API desde el host:

```bash
curl http://127.0.0.1:8080/health
```

Validar web desde el host:

```bash
curl -I http://127.0.0.1:3000
```

## 5. Configurar Nginx en el host

Copia la plantilla:

```bash
cp deploy/nginx/supermarket.conf.example /etc/nginx/sites-available/supermarket
nano /etc/nginx/sites-available/supermarket
```

Reemplaza `tudominio.com` por tu dominio real.

Activa el sitio:

```bash
ln -s /etc/nginx/sites-available/supermarket /etc/nginx/sites-enabled/supermarket
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

Prueba en navegador:

```text
http://tudominio.com
```

## 6. Activar HTTPS

Cuando el dominio ya apunte al droplet:

```bash
certbot --nginx -d tudominio.com -d www.tudominio.com
certbot renew --dry-run
```

## 7. Actualizar producción después de cambios

```bash
git pull
make prod-up
docker image prune -f
```

## 8. Backups de PostgreSQL

Crear backup:

```bash
make backup-db
```

Restaurar manualmente:

```bash
cat backups/archivo.sql | docker exec -i supermarket-store-prod-db psql -U store_user -d supermarket_store
```

## 9. Puertos usados

Expuestos a internet:

```text
80  HTTP
443 HTTPS
22  SSH
```

Solo locales en el servidor:

```text
127.0.0.1:3000 -> Next.js
127.0.0.1:8080 -> Go API
```

No se expone públicamente PostgreSQL.
