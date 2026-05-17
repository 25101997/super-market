package models

import "time"

type Category struct {
    ID        int       `json:"id"`
    Name      string    `json:"name"`
    Slug      string    `json:"slug"`
    CreatedAt time.Time `json:"createdAt"`
}

type Product struct {
    ID          int       `json:"id"`
    CategoryID  int       `json:"categoryId"`
    Category    string    `json:"category"`
    Name        string    `json:"name"`
    Slug        string    `json:"slug"`
    Description string    `json:"description"`
    Price       float64   `json:"price"`
    Stock       int       `json:"stock"`
    Unit        string    `json:"unit"`
    ImageURL    string    `json:"imageUrl"`
    IsActive    bool      `json:"isActive"`
    CreatedAt   time.Time `json:"createdAt"`
    UpdatedAt   time.Time `json:"updatedAt"`
}
