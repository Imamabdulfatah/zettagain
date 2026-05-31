package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-auth-service/controllers"
	"github.com/imam/aiot-auth-service/middleware"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()

	// 1. PASANG CORS PERTAMA KALI (Sebelum Route)
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000", "http://127.0.0.1:3000", "http://192.168.1.209:3000", "https://aiotchain.vercel.app", "http://localhost:5000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "X-CSRF-Token"},
		AllowCredentials: true,
	}))

	// 2. CSRF PROTECTION
	r.Use(middleware.CSRFMiddleware())

	// Root route to prevent "Cannot GET /"
	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "AIoT Chain Auth Service API is running",
		})
	})

	// 3. DEFINISIKAN GROUP API
	// --- PUBLIC ROUTES ---
	public := r.Group("/api")
	{
		auth := public.Group("/auth")
		{
			auth.POST("/register", controllers.Register) // /api/auth/register
			auth.POST("/login", controllers.Login)       // /api/auth/login
			auth.POST("/google", controllers.GoogleLogin)
			auth.POST("/forgot-password", controllers.ForgotPassword)
			auth.POST("/reset-password", controllers.ResetPassword)
			auth.GET("/captcha", controllers.GetCaptcha)
		}

		// Endpoint untuk inisialisasi cookie CSRF
		public.GET("/csrf-cookie", func(c *gin.Context) {
			token, _ := c.Get("csrf_token")
			c.JSON(http.StatusOK, gin.H{
				"message": "CSRF cookie set",
				"token":   token,
			})
		})

		// User Profile (Auth Required)
		authGroup := public.Group("")
		authGroup.Use(middleware.AuthMiddleware())
		{
			authGroup.GET("/me", controllers.GetCurrentUser)
			authGroup.PUT("/me", controllers.UpdateProfile)
		}
	}

	// --- ADMIN ROUTES (PROTECTED) ---
	adminGroup := r.Group("/api/admin")
	adminGroup.Use(middleware.AuthMiddleware())
	adminGroup.Use(middleware.AdminOnly()) // Izinkan admin & super_admin
	{
		// --- SUPER ADMIN ONLY ROUTES ---
		super := adminGroup.Group("") // Avoid double slash
		super.Use(middleware.SuperAdminOnly())
		{
			// User Management
			super.GET("/users", controllers.GetAllUsers)
			super.PUT("/users/:id/role", controllers.UpdateUserRole)
			super.DELETE("/users/:id", controllers.DeleteUser)
		}
	}

	return r
}
