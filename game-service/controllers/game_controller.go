package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-game-service/config"
	"github.com/imam/aiot-game-service/models"
)

func GetGames(c *gin.Context) {
	var games []models.Game
	if err := config.DB.Where("is_active = ?", true).Find(&games).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil data game"})
		return
	}
	c.JSON(http.StatusOK, games)
}

func GetGameByID(c *gin.Context) {
	id := c.Param("id")
	var game models.Game
	if err := config.DB.First(&game, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Game tidak ditemukan"})
		return
	}
	c.JSON(http.StatusOK, game)
}

func CreateGame(c *gin.Context) {
	var game models.Game
	if err := c.ShouldBindJSON(&game); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := config.DB.Create(&game).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat game"})
		return
	}
	c.JSON(http.StatusCreated, game)
}

func UpdateGame(c *gin.Context) {
	id := c.Param("id")
	var game models.Game
	if err := config.DB.First(&game, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Game tidak ditemukan"})
		return
	}

	if err := c.ShouldBindJSON(&game); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	config.DB.Save(&game)
	c.JSON(http.StatusOK, game)
}

func DeleteGame(c *gin.Context) {
	id := c.Param("id")
	if err := config.DB.Delete(&models.Game{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menghapus game"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Game berhasil dihapus"})
}
