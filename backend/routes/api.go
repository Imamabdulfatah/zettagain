package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/backend-blog-kuis/controllers"
	"github.com/imam/backend-blog-kuis/middleware"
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
			"message": "AIoT Chain API is running",
			"docs":    "Go to /api for endpoints",
		})
	})

	// --- SERVE STATIC FILES ---
	r.Static("/uploads", "./uploads")

	// 2. DEFINISIKAN GROUP API
	// --- PUBLIC ROUTES ---
	public := r.Group("/api")
	{
		// NOTE: /api/auth/* sudah dipindahkan ke auth-service
		// Gateway (Nginx) akan meneruskan request auth ke auth-service

		// Endpoint untuk inisialisasi cookie CSRF
		public.GET("/csrf-cookie", func(c *gin.Context) {
			// Ambil token dari context (diset oleh middleware)
			token, _ := c.Get("csrf_token")
			c.JSON(http.StatusOK, gin.H{
				"message": "CSRF cookie set",
				"token":   token,
			})
		})

		// NOTE: /api/posts sudah dipindahkan ke blog-service
		// public.GET("/posts", controllers.GetPosts)
		// public.GET("/posts/slug/:slug", controllers.GetPostBySlug)

		// NOTE: /api/posts/:id/comments sudah dipindahkan ke community-service
		// public.GET("/posts/:id/comments", controllers.GetCommentsByPost)

		public.GET("/resume", controllers.GetResume)

		// Contact Form (Public)
		public.POST("/contact", controllers.CreateContact)

		// NOTE: /api/subscribe sudah dipindahkan ke blog-service
		// public.POST("/subscribe", controllers.Subscribe)

		// Payment Notification (Webhook)
		public.POST("/payments/notification", controllers.HandleNotification)

		// Community Threads
		// NOTE: /api/threads sudah dipindahkan ke community-service
		// public.GET("/threads", controllers.GetThreads)
		// public.GET("/threads/:id", controllers.GetThreadByID)
		// public.POST("/threads", middleware.AuthMiddleware(), controllers.CreateThread)
		// public.PUT("/threads/:id", middleware.AuthMiddleware(), controllers.UpdateThread)
		// public.DELETE("/threads/:id", middleware.AuthMiddleware(), controllers.DeleteThread)
		// public.GET("/threads/:id/comments", controllers.GetCommentsByThread)
		// public.GET("/threads/leaderboard", controllers.GetCommunityLeaderboard)

		// Comments (Auth Required)
		// public.POST("/comments", middleware.AuthMiddleware(), controllers.CreateComment)
		// public.PUT("/comments/:id", middleware.AuthMiddleware(), controllers.UpdateComment)
		// public.DELETE("/comments/:id", middleware.AuthMiddleware(), controllers.DeleteComment)

		// User Contributions (Auth Required)
		authGroup := public.Group("")
		authGroup.Use(middleware.AuthMiddleware())
		{
			// NOTE: /api/me dan /api/payments/create sudah dipindahkan ke microservice
			// authGroup.GET("/me", controllers.GetCurrentUser)
			// authGroup.PUT("/me", controllers.UpdateProfile)
			// authGroup.POST("/payments/create", controllers.CreateTransaction)

			authGroup.POST("/upload", controllers.UploadImage)

			// File Upload for Students (project submission)
			authGroup.POST("/upload-file", controllers.UploadFile)

			// Likes
			authGroup.POST("/likes/toggle", controllers.ToggleLike)
			authGroup.GET("/likes/status", controllers.GetLikeStatus)
		}
	}

	// --- ADMIN ROUTES (PROTECTED) ---
	adminGroup := r.Group("/api/admin")
	adminGroup.Use(middleware.AuthMiddleware())
	adminGroup.Use(middleware.AdminOnly()) // Izinkan admin & super_admin
	{
		// NOTE: /api/admin/posts sudah dipindahkan ke blog-service
		// adminGroup.POST("/posts", controllers.CreatePost)
		// adminGroup.GET("/posts", controllers.GetPosts)
		// adminGroup.PUT("/posts/:id", controllers.UpdatePost)
		// adminGroup.DELETE("/posts/:id", controllers.DeletePost)

		// Image & File Upload
		adminGroup.POST("/upload", controllers.UploadImage)
		adminGroup.POST("/upload-file", controllers.UploadFile)

		// Dashboard Stats
		adminGroup.GET("/stats", controllers.GetDashboardStats)



		// --- SUPER ADMIN ONLY ROUTES ---
		super := adminGroup.Group("") // Avoid double slash
		super.Use(middleware.SuperAdminOnly())
		{
			// NOTE: /api/admin/categories sudah dipindahkan ke blog-service
			// super.GET("/categories", controllers.GetCategories)
			// super.POST("/categories", controllers.CreateCategory)
			// super.PUT("/categories/:id", controllers.UpdateCategory)
			// super.DELETE("/categories/:id", controllers.DeleteCategory)

			// NOTE: /api/threads & /api/comments sudah dipindahkan ke community-service
			// super.POST("/threads", controllers.CreateThread)
			// super.PUT("/threads/:id", controllers.UpdateThread)
			// super.DELETE("/threads/:id", controllers.DeleteThread)

			// super.POST("/comments", controllers.CreateComment)
			// super.DELETE("/comments/:id", controllers.DeleteComment)
			// super.PUT("/comments/:id", controllers.UpdateComment)

			// Contact Management
			super.GET("/contacts", controllers.GetContacts)
			super.GET("/contacts/:id", controllers.GetContactByID)
			super.PUT("/contacts/:id/status", controllers.UpdateContactStatus)
			super.DELETE("/contacts/:id", controllers.DeleteContact)

			// Payment Management
			// super.GET("/payments", controllers.GetAllPayments)
			// super.GET("/payments/stats", controllers.GetPaymentStats)

			// User Management
			// super.GET("/users", controllers.GetAllUsers)
			// super.PUT("/users/:id/role", controllers.UpdateUserRole)
			// super.DELETE("/users/:id", controllers.DeleteUser)

			// Resume Management
			super.PUT("/resume", controllers.UpdateResume)
		}
	}

	return r
}
