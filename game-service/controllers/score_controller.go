package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-game-service/config"
	"github.com/imam/aiot-game-service/models"
	"github.com/imam/aiot-game-service/utils"
)

func SubmitScore(c *gin.Context) {
	userIDRaw, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	username, _ := c.Get("username")

	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	var input struct {
		GameID   uint   `json:"game_id" binding:"required"`
		Points   int    `json:"points" binding:"required"`
		Metadata string `json:"metadata"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Input tidak valid"})
		return
	}

	score := models.Score{
		GameID:   input.GameID,
		UserID:   userID,
		Username: username.(string),
		Points:   input.Points,
		Metadata: input.Metadata,
	}

	if err := config.DB.Create(&score).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan skor"})
		return
	}

	// Kirim event ke Kafka
	utils.PublishEvent("game-scores", score)

	c.JSON(http.StatusCreated, score)
}

func GetLeaderboard(c *gin.Context) {
	gameID := c.Param("game_id")
	
	var leaderboard []models.LeaderboardEntry
	
	// Query to get max score per user for a specific game
	query := `
		SELECT user_id, username, MAX(points) as max_score, 
		RANK() OVER (ORDER BY MAX(points) DESC) as rank
		FROM scores
		WHERE game_id = ? AND deleted_at IS NULL
		GROUP BY user_id, username
		ORDER BY max_score DESC
		LIMIT 10
	`
	
	if err := config.DB.Raw(query, gameID).Scan(&leaderboard).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil leaderboard"})
		return
	}

	c.JSON(http.StatusOK, leaderboard)
}

func GetUserScores(c *gin.Context) {
	userIDRaw, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	var scores []models.Score
	if err := config.DB.Where("user_id = ?", userID).Preload("Game").Order("created_at DESC").Find(&scores).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil data skor"})
		return
	}

	c.JSON(http.StatusOK, scores)
}
