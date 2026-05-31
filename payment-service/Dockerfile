# ── Stage 1: Build ──────────────────────────────────────────────────────────
FROM golang:1.24-alpine AS builder

RUN apk add --no-cache gcc musl-dev

WORKDIR /app

# Copy go.mod first (payment-service might not have go.sum yet)
COPY go.mod go.sum ./ 

RUN go mod download

# Copy the rest of the source
COPY . .

# Build binary
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-w -s" -o server .

# ── Stage 2: Runtime ─────────────────────────────────────────────────────────
FROM alpine:3.20

RUN apk add --no-cache ca-certificates tzdata

WORKDIR /app

# Copy the binary from builder
COPY --from=builder /app/server .

# Create uploads directory if needed (usually not for payment but good practice)
RUN mkdir -p /app/uploads

# Expose API port
EXPOSE 8083

# Run the server
CMD ["./server"]
