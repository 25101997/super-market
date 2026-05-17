package repository

import (
    "context"
    "fmt"

    "github.com/jackc/pgx/v5/pgxpool"

    "supermarket-ecommerce-api/internal/models"
)

type ProductRepository struct {
    pool *pgxpool.Pool
}

func NewProductRepository(pool *pgxpool.Pool) *ProductRepository {
    return &ProductRepository{pool: pool}
}

func (r *ProductRepository) GetCategories(ctx context.Context) ([]models.Category, error) {
    rows, err := r.pool.Query(ctx, `SELECT id_category, name, slug, created_at FROM store.categories ORDER BY name`)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    categories := make([]models.Category, 0)
    for rows.Next() {
        var c models.Category
        if err := rows.Scan(&c.ID, &c.Name, &c.Slug, &c.CreatedAt); err != nil {
            return nil, err
        }
        categories = append(categories, c)
    }
    return categories, rows.Err()
}

func (r *ProductRepository) GetProducts(ctx context.Context, categorySlug, search string) ([]models.Product, error) {
    query := `
        SELECT p.id_product, p.id_category, c.name, p.name, p.slug, p.description, p.price, p.stock, p.unit, p.image_url, p.is_active, p.created_at, p.updated_at
        FROM store.products p
        INNER JOIN store.categories c ON c.id_category = p.id_category
        WHERE p.is_active = TRUE
          AND ($1 = '' OR c.slug = $1)
          AND ($2 = '' OR LOWER(p.name) LIKE LOWER('%' || $2 || '%') OR LOWER(p.description) LIKE LOWER('%' || $2 || '%'))
        ORDER BY p.name`

    rows, err := r.pool.Query(ctx, query, categorySlug, search)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    products := make([]models.Product, 0)
    for rows.Next() {
        var p models.Product
        if err := rows.Scan(&p.ID, &p.CategoryID, &p.Category, &p.Name, &p.Slug, &p.Description, &p.Price, &p.Stock, &p.Unit, &p.ImageURL, &p.IsActive, &p.CreatedAt, &p.UpdatedAt); err != nil {
            return nil, err
        }
        products = append(products, p)
    }
    return products, rows.Err()
}

func (r *ProductRepository) GetProductByID(ctx context.Context, id int) (*models.Product, error) {
    query := `
        SELECT p.id_product, p.id_category, c.name, p.name, p.slug, p.description, p.price, p.stock, p.unit, p.image_url, p.is_active, p.created_at, p.updated_at
        FROM store.products p
        INNER JOIN store.categories c ON c.id_category = p.id_category
        WHERE p.id_product = $1 AND p.is_active = TRUE`

    var p models.Product
    err := r.pool.QueryRow(ctx, query, id).Scan(&p.ID, &p.CategoryID, &p.Category, &p.Name, &p.Slug, &p.Description, &p.Price, &p.Stock, &p.Unit, &p.ImageURL, &p.IsActive, &p.CreatedAt, &p.UpdatedAt)
    if err != nil {
        return nil, fmt.Errorf("product not found: %w", err)
    }
    return &p, nil
}
