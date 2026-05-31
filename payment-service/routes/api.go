package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-payment-service/controllers"
	"github.com/imam/aiot-payment-service/middleware"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()

	// 1. CORS
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000", "http://127.0.0.1:3000", "http://192.168.1.209:3000", "https://aiotchain.vercel.app", "http://localhost:5000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "X-CSRF-Token"},
		AllowCredentials: true,
	}))

	// 2. CSRF
	r.Use(middleware.CSRFMiddleware())

	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "AIoT Chain Payment Service is running",
		})
	})

	api := r.Group("/api")
	{
		// CSRF Cookie Init
		api.GET("/csrf-cookie", func(c *gin.Context) {
			token, _ := c.Get("csrf_token")
			c.JSON(http.StatusOK, gin.H{"token": token})
		})

		// Public Webhook (Midtrans)
		api.POST("/payments/notification", controllers.HandleNotification)

		// Protected Payment Routes
		payments := api.Group("/payments")
		payments.Use(middleware.AuthMiddleware())
		{
			payments.POST("/create", controllers.CreateTransaction)
		}

		// Admin Routes
		admin := api.Group("/admin")
		admin.Use(middleware.AuthMiddleware())
		admin.Use(middleware.AdminOnly())
		{
			admin.GET("/payments", controllers.GetAllPayments)
			admin.GET("/payments/stats", controllers.GetPaymentStats)
		}
	}

	return r
}
