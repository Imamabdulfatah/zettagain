package middleware

import (
	"crypto/rand"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

var exemptCSRFPaths = map[string]bool{
	"/api/payments/notification": true, // Midtrans Webhook
}

func CSRFMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		cookie, err := c.Cookie("aiot_csrf_token")
		if err != nil || cookie == "" {
			b := make([]byte, 32)
			rand.Read(b)
			cookie = hex.EncodeToString(b)
			c.SetSameSite(http.SameSiteLaxMode)
			c.SetCookie("aiot_csrf_token", cookie, 3600*24, "/", "", false, false)
		}

		c.Set("csrf_token", cookie)

		method := c.Request.Method
		if method == "GET" || method == "HEAD" || method == "OPTIONS" || method == "TRACE" {
			c.Next()
			return
		}

		if exemptCSRFPaths[c.Request.URL.Path] {
			c.Next()
			return
		}

		authHeader := c.GetHeader("Authorization")
		if strings.HasPrefix(authHeader, "Bearer ") && len(authHeader) > 7 {
			c.Next()
			return
		}

		headerToken := c.GetHeader("X-CSRF-Token")
		if headerToken == "" || !strings.EqualFold(headerToken, cookie) {
			c.JSON(http.StatusForbidden, gin.H{"error": "CSRF token mismatch"})
			c.Abort()
			return
		}

		c.Next()
	}
}
