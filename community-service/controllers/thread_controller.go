package controllers

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-community-service/config"
	"github.com/imam/aiot-community-service/models"
	"github.com/imam/aiot-community-service/utils"
)

func GetThreads(c *gin.Context) {
	threads := []models.ThreadResponse{}
	query := c.Query("q")
	userID := c.Query("userId")
	category := c.Query("category")

	db := config.DB.Table("threads").
		Select("threads.*, users.username, (SELECT COUNT(*) FROM comments WHERE comments.thread_id = threads.id AND comments.deleted_at IS NULL) as comment_count").
		Joins("left join users on users.id = threads.user_id")

	if query != "" {
		db = db.Where("threads.title ILIKE ? OR threads.content ILIKE ?", "%"+query+"%", "%"+query+"%")
	}
	if category != "" {
		db = db.Where("threads.category = ?", category)
	}
	if userID != "" {
		db = db.Where("threads.user_id = ?", userID)
	}

	if err := db.Order("threads.created_at DESC").Scan(&threads).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, threads)
}

func GetThreadByID(c *gin.Context) {
	id := c.Param("id")
	var thread models.Thread
	if err := config.DB.Preload("User").Preload("Comments.User").First(&thread, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Diskusi tidak ditemukan"})
		return
	}
	c.JSON(http.StatusOK, thread)
}

func CreateThread(c *gin.Context) {
	userIDRaw, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	var userID uint
	switch v := userIDRaw.(type) {
	case float64:
		userID = uint(v)
	case uint:
		userID = v
	default:
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Invalid user ID type"})
		return
	}

	var input struct {
		Title    string `json:"title" binding:"required,min=5,max=255"`
		Content  string `json:"content" binding:"required"`
		Category string `json:"category"`
		ImageURL string `json:"image_url"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Validasi gagal: " + err.Error()})
		return
	}

	thread := models.Thread{
		Title:    input.Title,
		Content:  utils.SanitizeHTML(input.Content),
		Category: input.Category,
		ImageURL: input.ImageURL,
		UserID:   userID,
	}

	if err := config.DB.Create(&thread).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan diskusi"})
		return
	}

	config.DB.Preload("User").First(&thread, thread.ID)
	c.JSON(http.StatusOK, thread)
}

func DeleteThread(c *gin.Context) {
	id := c.Param("id")
	userIDRaw, _ := c.Get("user_id")
	userRole, _ := c.Get("role")

	var userID uint
	if v, ok := userIDRaw.(float64); ok {
		userID = uint(v)
	} else if v, ok := userIDRaw.(uint); ok {
		userID = v
	}

	var thread models.Thread
	if err := config.DB.First(&thread, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Diskusi tidak ditemukan"})
		return
	}

	if userRole != "admin" && userRole != "super_admin" && thread.UserID != userID {
		c.JSON(http.StatusForbidden, gin.H{"error": "Anda tidak memiliki izin untuk menghapus diskusi ini"})
		return
	}

	// Soft delete for associated comments and thread
	if err := config.DB.Delete(&models.Comment{}, "thread_id = ?", id).Error; err != nil {
		log.Println("Error deleting associated comments:", err)
	}

	if err := config.DB.Delete(&thread).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menghapus diskusi"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Thread deleted"})
}

func UpdateThread(c *gin.Context) {
	id := c.Param("id")
	userIDRaw, _ := c.Get("user_id")
	userRole, _ := c.Get("role")

	var userID uint
	if v, ok := userIDRaw.(float64); ok {
		userID = uint(v)
	} else if v, ok := userIDRaw.(uint); ok {
		userID = v
	}

	var thread models.Thread
	if err := config.DB.First(&thread, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Diskusi tidak ditemukan"})
		return
	}

	if userRole != "admin" && userRole != "super_admin" && thread.UserID != userID {
		c.JSON(http.StatusForbidden, gin.H{"error": "Anda tidak memiliki izin untuk mengubah diskusi ini"})
		return
	}

	var input struct {
		Title    string `json:"title" binding:"required,min=5,max=255"`
		Content  string `json:"content" binding:"required"`
		Category string `json:"category"`
		ImageURL string `json:"image_url"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Validasi gagal: " + err.Error()})
		return
	}

	updates := map[string]interface{}{
		"title":     input.Title,
		"content":   utils.SanitizeHTML(input.Content),
		"category":  input.Category,
		"image_url": input.ImageURL,
	}

	if err := config.DB.Model(&thread).Updates(updates).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memperbarui diskusi"})
		return
	}

	c.JSON(http.StatusOK, thread)
}

func GetCommunityLeaderboard(c *gin.Context) {
	type LeaderboardUser struct {
		UserID       uint   `json:"user_id"`
		Username     string `json:"username"`
		PostCount    int64  `json:"post_count"`
		CommentCount int64  `json:"comment_count"`
		TotalScore   int64  `json:"total_score"`
	}

	var leaderboard []LeaderboardUser

	config.DB.Raw(`
		SELECT 
			u.id as user_id, 
			u.username, 
			COUNT(DISTINCT t.id) as post_count, 
			COUNT(DISTINCT c.id) as comment_count,
			(COUNT(DISTINCT t.id) * 10 + COUNT(DISTINCT c.id) * 2) as total_score
		FROM users u
		LEFT JOIN threads t ON t.user_id = u.id AND t.deleted_at IS NULL
		LEFT JOIN comments c ON c.user_id = u.id AND c.deleted_at IS NULL
		GROUP BY u.id, u.username
		HAVING (COUNT(DISTINCT t.id) + COUNT(DISTINCT c.id)) > 0
		ORDER BY total_score DESC
		LIMIT 5
	`).Scan(&leaderboard)

	c.JSON(http.StatusOK, leaderboard)
}
