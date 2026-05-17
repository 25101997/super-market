FROM golang:1.23-alpine AS base
WORKDIR /api
RUN apk add --no-cache git
COPY go.mod go.sum* ./
RUN go mod download || true
COPY . .
RUN go mod tidy && go build -o /bin/store-api ./cmd/api

FROM alpine:3.20 AS runtime
WORKDIR /app
RUN apk add --no-cache ca-certificates
COPY --from=base /bin/store-api /app/store-api
EXPOSE 8080
ENTRYPOINT ["/app/store-api"]
