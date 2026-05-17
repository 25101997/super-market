package handlers

import (
    "net/http"
    "strconv"

    "github.com/gin-gonic/gin"

    "supermarket-ecommerce-api/internal/repository"
)

type ProductHandler struct {
    repo *repository.ProductRepository
}

func NewProductHandler(repo *repository.ProductRepository) *ProductHandler {
    return &ProductHandler{repo: repo}
}

func (h *ProductHandler) GetCategories(c *gin.Context) {
    categories, err := h.repo.GetCategories(c.Request.Context())
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "could not load categories"})
        return
    }
    c.JSON(http.StatusOK, categories)
}

func (h *ProductHandler) GetProducts(c *gin.Context) {
    category := c.Query("category")
    search := c.Query("search")

    products, err := h.repo.GetProducts(c.Request.Context(), category, search)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "could not load products"})
        return
    }
    c.JSON(http.StatusOK, products)
}

func (h *ProductHandler) GetProductByID(c *gin.Context) {
    id, err := strconv.Atoi(c.Param("id"))
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "invalid product id"})
        return
    }

    product, err := h.repo.GetProductByID(c.Request.Context(), id)
    if err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "product not found"})
        return
    }
    c.JSON(http.StatusOK, product)
}
