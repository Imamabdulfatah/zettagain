package routes

import (
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-blog-service/controllers"
	"github.com/imam/aiot-blog-service/middleware"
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
		c.JSON(http.StatusOK, gin.H{"message": "AIoT Chain Blog Service is running"})
	})

	api := r.Group("/api")
	{
		// Public routes
		api.GET("/posts", controllers.GetPosts)
		api.GET("/posts/slug/:slug", controllers.GetPostBySlug)
		api.GET("/categories", controllers.GetCategories)
		api.POST("/subscribe", controllers.Subscribe)

		// Admin routes
		admin := api.Group("/admin")
		admin.Use(middleware.AuthMiddleware())
		admin.Use(middleware.AdminOnly())
		{
			admin.POST("/posts", controllers.CreatePost)
			admin.PUT("/posts/:id", controllers.UpdatePost)
			admin.DELETE("/posts/:id", controllers.DeletePost)

			admin.POST("/categories", controllers.CreateCategory)
			admin.PUT("/categories/:id", controllers.UpdateCategory)
			admin.DELETE("/categories/:id", controllers.DeleteCategory)
		}
	}

	return r
}
