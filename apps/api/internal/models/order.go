package models

import "time"

type CreateOrderRequest struct {
    CustomerName  string             `json:"customerName" binding:"required"`
    CustomerEmail string             `json:"customerEmail" binding:"required,email"`
    CustomerPhone string             `json:"customerPhone"`
    DeliveryType  string             `json:"deliveryType" binding:"required,oneof=pickup delivery"`
    Address       string             `json:"address"`
    Items         []CreateOrderItem  `json:"items" binding:"required,min=1,dive"`
}

type CreateOrderItem struct {
    ProductID int `json:"productId" binding:"required"`
    Quantity  int `json:"quantity" binding:"required,min=1"`
}

type Order struct {
    ID            int         `json:"id"`
    CustomerName  string      `json:"customerName"`
    CustomerEmail string      `json:"customerEmail"`
    CustomerPhone string      `json:"customerPhone"`
    DeliveryType  string      `json:"deliveryType"`
    Address       string      `json:"address"`
    Status        string      `json:"status"`
    Total         float64     `json:"total"`
    CreatedAt     time.Time   `json:"createdAt"`
    Items         []OrderItem `json:"items"`
}

type OrderItem struct {
    ID        int     `json:"id"`
    OrderID   int     `json:"orderId"`
    ProductID int     `json:"productId"`
    Product   string  `json:"product"`
    Quantity  int     `json:"quantity"`
    UnitPrice float64 `json:"unitPrice"`
    Subtotal  float64 `json:"subtotal"`
}
