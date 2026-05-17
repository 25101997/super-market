# Arquitectura

## Servicios

| Servicio | Tecnología | Responsabilidad |
|---|---|---|
| web | Next.js | UI, catálogo, carrito, checkout |
| api | Go/Gin | Reglas de negocio, productos y órdenes |
| database | PostgreSQL | Persistencia de catálogo, stock y órdenes |

## Flujo de compra

1. El usuario entra al catálogo en Next.js.
2. Next.js consulta productos en la API Go.
3. El carrito se guarda en `localStorage`.
4. En checkout, Next.js envía la orden a Go.
5. Go valida productos, stock y calcula total.
6. Go crea la orden y descuenta inventario dentro de una transacción.
7. PostgreSQL guarda `orders` y `order_items`.

## Preparado para crecer a microservicios

Una evolución natural sería:

```text
web
 └── api-gateway / nginx
      ├── auth-service
      ├── product-service
      ├── order-service
      ├── inventory-service
      └── payment-service
```

Por ahora se mantiene en una API modular para que sea fácil de entender, ejecutar y luego dividir.
