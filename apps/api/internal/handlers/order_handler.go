package handlers

import (
    "net/http"
    "strconv"

    "github.com/gin-gonic/gin"

    "supermarket-ecommerce-api/internal/models"
    "supermarket-ecommerce-api/internal/repository"
)

type OrderHandler struct {
    orderRepo   *repository.OrderRepository
    productRepo *repository.ProductRepository
}

func NewOrderHandler(orderRepo *repository.OrderRepository, productRepo *repository.ProductRepository) *OrderHandler {
    return &OrderHandler{orderRepo: orderRepo, productRepo: productRepo}
}

func (h *OrderHandler) CreateOrder(c *gin.Context) {
    var req models.CreateOrderRequest
    if err := c.ShouldBindJSON(&req); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    products := make(map[int]models.Product)
    for _, item := range req.Items {
        product, err := h.productRepo.GetProductByID(c.Request.Context(), item.ProductID)
        if err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "product not found"})
            return
        }
        products[item.ProductID] = *product
    }

    order, err := h.orderRepo.CreateOrder(c.Request.Context(), req, products)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    c.JSON(http.StatusCreated, order)
}

func (h *OrderHandler) GetOrderByID(c *gin.Context) {
    id, err := strconv.Atoi(c.Param("id"))
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "invalid order id"})
        return
    }

    order, err := h.orderRepo.GetOrderByID(c.Request.Context(), id)
    if err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "order not found"})
        return
    }
    c.JSON(http.StatusOK, order)
}
