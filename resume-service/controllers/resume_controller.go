package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-resume-service/config"
	"github.com/imam/aiot-resume-service/models"
)

func GetUserResumes(c *gin.Context) {
	userIDRaw, _ := c.Get("user_id")
	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	var resumes []models.Resume
	if err := config.DB.Where("user_id = ?", userID).Find(&resumes).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil data resume"})
		return
	}
	c.JSON(http.StatusOK, resumes)
}

func GetResumeBySlug(c *gin.Context) {
	slug := c.Param("slug")
	var resume models.Resume
	if err := config.DB.Where("slug = ? AND is_public = ?", slug, true).First(&resume).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Resume tidak ditemukan atau tidak publik"})
		return
	}
	c.JSON(http.StatusOK, resume)
}

func CreateResume(c *gin.Context) {
	userIDRaw, _ := c.Get("user_id")
	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	var resume models.Resume
	if err := c.ShouldBindJSON(&resume); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	resume.UserID = userID
	if err := config.DB.Create(&resume).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat resume. Mungkin slug sudah digunakan."})
		return
	}
	c.JSON(http.StatusCreated, resume)
}

func UpdateResume(c *gin.Context) {
	id := c.Param("id")
	userIDRaw, _ := c.Get("user_id")
	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	var resume models.Resume
	if err := config.DB.Where("id = ? AND user_id = ?", id, userID).First(&resume).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Resume tidak ditemukan"})
		return
	}

	if err := c.ShouldBindJSON(&resume); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	config.DB.Save(&resume)
	c.JSON(http.StatusOK, resume)
}

func DeleteResume(c *gin.Context) {
	id := c.Param("id")
	userIDRaw, _ := c.Get("user_id")
	var userID uint
	if v, ok := userIDRaw.(float64); ok { userID = uint(v) } else if v, ok := userIDRaw.(uint); ok { userID = v }

	if err := config.DB.Where("id = ? AND user_id = ?", id, userID).Delete(&models.Resume{}).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menghapus resume"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Resume berhasil dihapus"})
}
