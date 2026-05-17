package config

import (
    "os"
    "strings"
)

type Config struct {
    Port        string
    DatabaseURL string
    CORSOrigins []string
}

func Load() Config {
    port := getEnv("PORT", "8080")
    dbURL := getEnv("DATABASE_URL", "postgres://store_user:store_password@database:5432/supermarket_store?sslmode=disable")
    origins := getEnv("CORS_ORIGINS", "http://localhost:3000,http://localhost")

    return Config{
        Port:        port,
        DatabaseURL: dbURL,
        CORSOrigins: splitAndTrim(origins),
    }
}

func getEnv(key, fallback string) string {
    if value := os.Getenv(key); value != "" {
        return value
    }
    return fallback
}

func splitAndTrim(value string) []string {
    parts := strings.Split(value, ",")
    result := make([]string, 0, len(parts))
    for _, part := range parts {
        trimmed := strings.TrimSpace(part)
        if trimmed != "" {
            result = append(result, trimmed)
        }
    }
    return result
}
