package main

import (
    "context"
    "log"
    "net/http"
    "time"

    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"

    "supermarket-ecommerce-api/internal/config"
    "supermarket-ecommerce-api/internal/db"
    "supermarket-ecommerce-api/internal/handlers"
    "supermarket-ecommerce-api/internal/repository"
)

func main() {
    cfg := config.Load()

    ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
    defer cancel()

    pool, err := db.NewPool(ctx, cfg.DatabaseURL)
    if err != nil {
        log.Fatalf("database connection error: %v", err)
    }
    defer pool.Close()

    if err := pool.Ping(ctx); err != nil {
        log.Fatalf("database ping error: %v", err)
    }

    productRepo := repository.NewProductRepository(pool)
    orderRepo := repository.NewOrderRepository(pool)

    productHandler := handlers.NewProductHandler(productRepo)
    orderHandler := handlers.NewOrderHandler(orderRepo, productRepo)

    router := gin.Default()
    router.Use(cors.New(cors.Config{
        AllowOrigins:     cfg.CORSOrigins,
        AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
        AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
        ExposeHeaders:    []string{"Content-Length"},
        AllowCredentials: true,
        MaxAge:           12 * time.Hour,
    }))

    router.GET("/health", func(c *gin.Context) {
        c.JSON(http.StatusOK, gin.H{"status": "ok", "service": "store-api"})
    })

    api := router.Group("/api/v1")
    {
        api.GET("/categories", productHandler.GetCategories)
        api.GET("/products", productHandler.GetProducts)
        api.GET("/products/:id", productHandler.GetProductByID)
        api.POST("/orders", orderHandler.CreateOrder)
        api.GET("/orders/:id", orderHandler.GetOrderByID)
    }

    log.Printf("store-api running on port %s", cfg.Port)
    if err := router.Run(":" + cfg.Port); err != nil {
        log.Fatalf("server error: %v", err)
    }
}
