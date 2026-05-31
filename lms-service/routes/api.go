package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-lms-service/controllers"
	"github.com/imam/aiot-lms-service/middleware"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()

	// 1. PASANG CORS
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
			"message": "AIoT Chain LMS Service is running",
		})
	})

	// --- SERVE STATIC FILES ---
	r.Static("/uploads", "./uploads")

	// --- PUBLIC ROUTES ---
	public := r.Group("/api")
	{
		// Endpoint untuk inisialisasi cookie CSRF
		public.GET("/csrf-cookie", func(c *gin.Context) {
			token, _ := c.Get("csrf_token")
			c.JSON(http.StatusOK, gin.H{
				"message": "CSRF cookie set",
				"token":   token,
			})
		})

		// Learning Path & Modules (Quizzes)
		public.GET("/learning-paths", controllers.GetLearningPaths)
		public.GET("/learning-paths/:id", controllers.GetLearningPath)
		public.GET("/path-categories", controllers.GetPathCategories)
		public.GET("/certificates/:id", controllers.GetCertificateByID)
		public.GET("/certificates/template", controllers.GetCertificateTemplate)
		public.GET("/quizzes", controllers.GetQuizzes)
		public.GET("/quizzes/:id", controllers.GetQuiz)
		public.GET("/quizzes/:id/questions", controllers.GetQuizQuestions)

		// User Contributions (Auth Required)
		authGroup := public.Group("")
		authGroup.Use(middleware.AuthMiddleware())
		{
			// Lesson Progress
			authGroup.POST("/progress/complete", controllers.CompleteLesson)
			authGroup.GET("/progress/user", controllers.GetUserProgress)
			authGroup.GET("/progress/detail", controllers.GetLessonProgress)
			authGroup.GET("/progress/path", controllers.GetPathProgress)
			authGroup.GET("/progress/summary", controllers.GetUserSummaryStats)
			authGroup.GET("/progress/cooldown", controllers.CheckCooldown)
			authGroup.POST("/progress/quiz-failed", controllers.RecordQuizFailed)
			authGroup.GET("/progress/materials", controllers.GetAccessibleMaterials)

			// File Upload for Students (project submission)
			authGroup.POST("/upload-file", controllers.UploadFile)

			// Certificates
			authGroup.GET("/certificates", controllers.GetUserCertificates)
		}
	}

	// --- ADMIN ROUTES (PROTECTED) ---
	adminGroup := r.Group("/api/admin")
	adminGroup.Use(middleware.AuthMiddleware())
	adminGroup.Use(middleware.AdminOnly()) // Izinkan admin & super_admin
	{
		// Learning Path Management
		adminGroup.POST("/learning-paths", controllers.CreateLearningPath)
		adminGroup.PUT("/learning-paths/:id", controllers.UpdateLearningPath)
		adminGroup.DELETE("/learning-paths/:id", controllers.DeleteLearningPath)

		// Chapter Management
		adminGroup.POST("/chapters", controllers.CreateChapter)
		adminGroup.PUT("/chapters/:id", controllers.UpdateChapter)
		adminGroup.DELETE("/chapters/:id", controllers.DeleteChapter)

		// Quiz/Lesson Management
		adminGroup.POST("/quizzes", controllers.CreateQuiz)
		adminGroup.PUT("/quizzes/:id", controllers.UpdateQuiz)
		adminGroup.GET("/quizzes", controllers.GetQuizzes)
		adminGroup.GET("/quizzes/:id", controllers.GetQuiz)
		adminGroup.DELETE("/quizzes/:id", controllers.DeleteQuiz)

		// File Upload
		adminGroup.POST("/upload-file", controllers.UploadFile)

		// Submission Management (di LMS mungkin ada fitur pengumpulan tugas)
		// Karena kita belum yakin submission ada atau tidak, kita biarkan saja kalau controllernya ada (kita tadi belum cek detail)
		// Oh wait, get submissions ada di progress atau quiz? I will remove it for now or check if it exists in progress_controller.go

		// --- SUPER ADMIN ONLY ROUTES ---
		super := adminGroup.Group("") // Avoid double slash
		super.Use(middleware.SuperAdminOnly())
		{
			// Path Category Management
			super.GET("/path-categories", controllers.GetPathCategories)
			super.POST("/path-categories", controllers.CreatePathCategory)
			super.PUT("/path-categories/:id", controllers.UpdatePathCategory)
			super.DELETE("/path-categories/:id", controllers.DeletePathCategory)

			// Certificate Management
			super.GET("/certificates", controllers.GetAllCertificates)
			super.DELETE("/certificates/:id", controllers.RevokeCertificate)
			super.PUT("/certificates/template", controllers.UpdateCertificateTemplate)
		}
	}

	return r
}
