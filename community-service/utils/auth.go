package utils

import (
	"errors"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

// GetJWTSecret returns the JWT secret key from environment variables
func GetJWTSecret() []byte {
	secret := os.Getenv("JWT_SECRET")
	if secret == "" {
		return []byte("default_secret_key_if_env_missing")
	}
	return []byte(secret)
}

// VerifyToken memvalidasi token secara manual
func VerifyToken(tokenString string) (*jwt.Token, error) {
	return jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, errors.New("metode signing tidak valid")
		}
		return GetJWTSecret(), nil
	})
}
