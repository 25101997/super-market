package repository

import (
    "context"
    "fmt"

    "github.com/jackc/pgx/v5"
    "github.com/jackc/pgx/v5/pgxpool"

    "supermarket-ecommerce-api/internal/models"
)

type OrderRepository struct {
    pool *pgxpool.Pool
}

func NewOrderRepository(pool *pgxpool.Pool) *OrderRepository {
    return &OrderRepository{pool: pool}
}

func (r *OrderRepository) CreateOrder(ctx context.Context, req models.CreateOrderRequest, products map[int]models.Product) (*models.Order, error) {
    tx, err := r.pool.BeginTx(ctx, pgx.TxOptions{})
    if err != nil {
        return nil, err
    }
    defer tx.Rollback(ctx)

    total := 0.0
    for _, item := range req.Items {
        product, ok := products[item.ProductID]
        if !ok {
            return nil, fmt.Errorf("product %d not found", item.ProductID)
        }
        if product.Stock < item.Quantity {
            return nil, fmt.Errorf("not enough stock for %s", product.Name)
        }
        total += product.Price * float64(item.Quantity)
    }

    var order models.Order
    err = tx.QueryRow(ctx, `
        INSERT INTO store.orders(customer_name, customer_email, customer_phone, delivery_type, address, status, total)
        VALUES ($1, $2, $3, $4, $5, 'pending', $6)
        RETURNING id_order, customer_name, customer_email, customer_phone, delivery_type, address, status, total, created_at`,
        req.CustomerName, req.CustomerEmail, req.CustomerPhone, req.DeliveryType, req.Address, total,
    ).Scan(&order.ID, &order.CustomerName, &order.CustomerEmail, &order.CustomerPhone, &order.DeliveryType, &order.Address, &order.Status, &order.Total, &order.CreatedAt)
    if err != nil {
        return nil, err
    }

    order.Items = make([]models.OrderItem, 0, len(req.Items))
    for _, item := range req.Items {
        product := products[item.ProductID]
        subtotal := product.Price * float64(item.Quantity)
        var orderItem models.OrderItem

        err = tx.QueryRow(ctx, `
            INSERT INTO store.order_items(id_order, id_product, quantity, unit_price, subtotal)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id_order_item, id_order, id_product, quantity, unit_price, subtotal`,
            order.ID, item.ProductID, item.Quantity, product.Price, subtotal,
        ).Scan(&orderItem.ID, &orderItem.OrderID, &orderItem.ProductID, &orderItem.Quantity, &orderItem.UnitPrice, &orderItem.Subtotal)
        if err != nil {
            return nil, err
        }
        orderItem.Product = product.Name
        order.Items = append(order.Items, orderItem)

        _, err = tx.Exec(ctx, `UPDATE store.products SET stock = stock - $1, updated_at = NOW() WHERE id_product = $2`, item.Quantity, item.ProductID)
        if err != nil {
            return nil, err
        }
    }

    if err := tx.Commit(ctx); err != nil {
        return nil, err
    }
    return &order, nil
}

func (r *OrderRepository) GetOrderByID(ctx context.Context, id int) (*models.Order, error) {
    var order models.Order
    err := r.pool.QueryRow(ctx, `
        SELECT id_order, customer_name, customer_email, customer_phone, delivery_type, address, status, total, created_at
        FROM store.orders
        WHERE id_order = $1`, id,
    ).Scan(&order.ID, &order.CustomerName, &order.CustomerEmail, &order.CustomerPhone, &order.DeliveryType, &order.Address, &order.Status, &order.Total, &order.CreatedAt)
    if err != nil {
        return nil, err
    }

    rows, err := r.pool.Query(ctx, `
        SELECT oi.id_order_item, oi.id_order, oi.id_product, p.name, oi.quantity, oi.unit_price, oi.subtotal
        FROM store.order_items oi
        INNER JOIN store.products p ON p.id_product = oi.id_product
        WHERE oi.id_order = $1
        ORDER BY oi.id_order_item`, id)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    order.Items = make([]models.OrderItem, 0)
    for rows.Next() {
        var item models.OrderItem
        if err := rows.Scan(&item.ID, &item.OrderID, &item.ProductID, &item.Product, &item.Quantity, &item.UnitPrice, &item.Subtotal); err != nil {
            return nil, err
        }
        order.Items = append(order.Items, item)
    }
    return &order, rows.Err()
}
