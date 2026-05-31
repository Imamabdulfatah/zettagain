package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-community-service/controllers"
	"github.com/imam/aiot-community-service/middleware"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000", "http://127.0.0.1:3000", "http://192.168.1.209:3000", "https://aiotchain.vercel.app", "http://localhost:5000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "X-CSRF-Token"},
		AllowCredentials: true,
	}))

	r.Use(middleware.CSRFMiddleware())

	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"message": "AIoT Chain Community Service is running"})
	})

	// Serve static files for uploads
	r.Static("/api/uploads", "./uploads")

	api := r.Group("/api")
	{
		// Threads
		api.GET("/threads", controllers.GetThreads)
		api.GET("/threads/id/:id", controllers.GetThreadByID)
		api.GET("/threads/leaderboard", controllers.GetCommunityLeaderboard)

		// Comments Lookup
		api.GET("/posts/:id/comments", controllers.GetCommentsByPost)
		api.GET("/assets/:id/comments", controllers.GetCommentsByAsset)
		api.GET("/learning-paths/:id/comments", controllers.GetCommentsByPath)
		api.GET("/threads/:id/comments", controllers.GetCommentsByThread)

		// Protected routes
		auth := api.Group("/")
		auth.Use(middleware.AuthMiddleware())
		{
			// Thread actions
			auth.POST("/threads", controllers.CreateThread)
			auth.PUT("/threads/:id", controllers.UpdateThread)
			auth.DELETE("/threads/:id", controllers.DeleteThread)

			// Post / Image actions
			auth.POST("/posts/sanitize-image", controllers.SanitizeImage)

			// Comment actions
			auth.POST("/comments", controllers.CreateComment)
			auth.DELETE("/comments/:id", controllers.DeleteComment)
		}
	}

	return r
}
