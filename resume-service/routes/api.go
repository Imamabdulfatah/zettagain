package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-resume-service/controllers"
	"github.com/imam/aiot-resume-service/middleware"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000", "http://127.0.0.1:3000", "https://aiotchain.vercel.app"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "X-CSRF-Token"},
		AllowCredentials: true,
	}))

	r.Use(middleware.CSRFMiddleware())

	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"message": "AIoT Chain Resume Service is running"})
	})

	api := r.Group("/api")
	{
		// Public route
		api.GET("/resumes/slug/:slug", controllers.GetResumeBySlug)

		// Protected routes
		auth := api.Group("/")
		auth.Use(middleware.AuthMiddleware())
		{
			auth.GET("/resumes", controllers.GetUserResumes)
			auth.POST("/resumes", controllers.CreateResume)
			auth.PUT("/resumes/:id", controllers.UpdateResume)
			auth.DELETE("/resumes/:id", controllers.DeleteResume)
		}
	}

	return r
}
