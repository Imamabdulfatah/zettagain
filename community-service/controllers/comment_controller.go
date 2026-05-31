package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-community-service/config"
	"github.com/imam/aiot-community-service/models"
)

func GetCommentsByPost(c *gin.Context) {
	postID := c.Param("id")
	var comments []models.Comment
	if err := config.DB.Where("post_id = ?", postID).Preload("User").Order("created_at DESC").Find(&comments).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil komentar"})
		return
	}
	c.JSON(http.StatusOK, formatComments(comments))
}

func GetCommentsByAsset(c *gin.Context) {
	assetID := c.Param("id")
	var comments []models.Comment
	if err := config.DB.Where("asset_id = ?", assetID).Preload("User").Order("created_at DESC").Find(&comments).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil komentar"})
		return
	}
	c.JSON(http.StatusOK, formatComments(comments))
}

func GetCommentsByPath(c *gin.Context) {
	pathID := c.Param("id")
	var comments []models.Comment
	if err := config.DB.Where("learning_path_id = ?", pathID).Preload("User").Order("created_at DESC").Find(&comments).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil ulasan"})
		return
	}
	c.JSON(http.StatusOK, formatComments(comments))
}

func GetCommentsByThread(c *gin.Context) {
	threadID := c.Param("id")
	var comments []models.Comment
	if err := config.DB.Where("thread_id = ?", threadID).Preload("User").Order("created_at ASC").Find(&comments).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil komentar"})
		return
	}
	c.JSON(http.StatusOK, formatComments(comments))
}

func CreateComment(c *gin.Context) {
	userIDRaw, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	var input struct {
		Content        string `json:"content" binding:"required"`
		PostID         *uint  `json:"post_id"`
		AssetID        *uint  `json:"asset_id"`
		LearningPathID *uint  `json:"learning_path_id"`
		ThreadID       *uint  `json:"thread_id"`
		Rating         int    `json:"rating"`
		ImageURL       string `json:"image_url"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Konten komentar diperlukan"})
		return
	}

	comment := models.Comment{
		PostID:         input.PostID,
		AssetID:        input.AssetID,
		LearningPathID: input.LearningPathID,
		ThreadID:       input.ThreadID,
		UserID:         userID,
		Content:        input.Content,
		Rating:         input.Rating,
		ImageURL:       input.ImageURL,
	}

	if err := config.DB.Create(&comment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat komentar"})
		return
	}

	config.DB.Preload("User").First(&comment, comment.ID)
	c.JSON(http.StatusCreated, formatComment(comment))
}

func formatComments(comments []models.Comment) []models.CommentWithUser {
	response := []models.CommentWithUser{}
	for _, c := range comments {
		response = append(response, formatComment(c))
	}
	return response
}

func formatComment(c models.Comment) models.CommentWithUser {
	return models.CommentWithUser{
		ID:             c.ID,
		PostID:         c.PostID,
		AssetID:        c.AssetID,
		LearningPathID: c.LearningPathID,
		ThreadID:       c.ThreadID,
		UserID:         c.UserID,
		Content:        c.Content,
		Rating:         c.Rating,
		ImageURL:       c.ImageURL,
		CreatedAt:      c.CreatedAt.Format("2006-01-02 15:04:05"),
		Username:       c.User.Username,
	}
}

func DeleteComment(c *gin.Context) {
	commentID := c.Param("id")
	userIDRaw, _ := c.Get("user_id")
	userRole, _ := c.Get("role")

	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	var comment models.Comment
	if err := config.DB.First(&comment, commentID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Komentar tidak ditemukan"})
		return
	}

	if userRole != "admin" && userRole != "super_admin" && comment.UserID != userID {
		c.JSON(http.StatusForbidden, gin.H{"error": "Akses ditolak"})
		return
	}

	config.DB.Delete(&comment)
	c.JSON(http.StatusOK, gin.H{"message": "Komentar dihapus"})
}
