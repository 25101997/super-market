CREATE SCHEMA IF NOT EXISTS store;

CREATE TABLE IF NOT EXISTS store.categories (
    id_category SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    slug VARCHAR(140) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS store.products (
    id_product SERIAL PRIMARY KEY,
    id_category INT NOT NULL REFERENCES store.categories(id_category),
    name VARCHAR(160) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    description TEXT NOT NULL DEFAULT '',
    price NUMERIC(12,2) NOT NULL CHECK (price > 0),
    stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    unit VARCHAR(30) NOT NULL DEFAULT 'unidad',
    image_url TEXT NOT NULL DEFAULT '',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS store.orders (
    id_order SERIAL PRIMARY KEY,
    customer_name VARCHAR(160) NOT NULL,
    customer_email VARCHAR(160) NOT NULL,
    customer_phone VARCHAR(60) NOT NULL DEFAULT '',
    delivery_type VARCHAR(20) NOT NULL CHECK (delivery_type IN ('pickup', 'delivery')),
    address TEXT NOT NULL DEFAULT '',
    status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'preparing', 'sent', 'completed', 'cancelled')),
    total NUMERIC(12,2) NOT NULL CHECK (total >= 0),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS store.order_items (
    id_order_item SERIAL PRIMARY KEY,
    id_order INT NOT NULL REFERENCES store.orders(id_order) ON DELETE CASCADE,
    id_product INT NOT NULL REFERENCES store.products(id_product),
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price > 0),
    subtotal NUMERIC(12,2) NOT NULL CHECK (subtotal >= 0)
);

CREATE INDEX IF NOT EXISTS idx_products_category ON store.products(id_category);
CREATE INDEX IF NOT EXISTS idx_products_search ON store.products(name, slug);
CREATE INDEX IF NOT EXISTS idx_orders_email ON store.orders(customer_email);
