package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-game-service/controllers"
	"github.com/imam/aiot-game-service/middleware"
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
		c.JSON(http.StatusOK, gin.H{"message": "AIoT Chain Game Service is running"})
	})

	api := r.Group("/api")
	{
		// Game routes
		api.GET("/games", controllers.GetGames)
		api.GET("/games/:id", controllers.GetGameByID)
		
		// Score routes
		api.GET("/leaderboard/:game_id", controllers.GetLeaderboard)

		// Protected routes
		auth := api.Group("/")
		auth.Use(middleware.AuthMiddleware())
		{
			auth.POST("/scores", controllers.SubmitScore)
			auth.GET("/my-scores", controllers.GetUserScores)
		}

		// Admin routes
		admin := api.Group("/admin")
		admin.Use(middleware.AuthMiddleware())
		admin.Use(middleware.AdminOnly())
		{
			admin.POST("/games", controllers.CreateGame)
			admin.PUT("/games/:id", controllers.UpdateGame)
			admin.DELETE("/games/:id", controllers.DeleteGame)
		}
	}

	return r
}
