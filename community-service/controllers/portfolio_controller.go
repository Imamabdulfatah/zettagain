package controllers

import (
	"bytes"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-community-service/config"
	"github.com/imam/aiot-community-service/models"
)

func SanitizeImage(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	file, err := c.FormFile("image")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "File image is required"})
		return
	}

	// Buat folder uploads jika belum ada
	uploadsDir := "uploads"
	if _, err := os.Stat(uploadsDir); os.IsNotExist(err) {
		os.Mkdir(uploadsDir, os.ModePerm)
	}

	// Simpan file asli
	ext := filepath.Ext(file.Filename)
	filename := fmt.Sprintf("original_%d%s", time.Now().UnixNano(), ext)
	originalFilePath := filepath.Join(uploadsDir, filename)

	if err := c.SaveUploadedFile(file, originalFilePath); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save image"})
		return
	}

	originalURL := "/api/uploads/" + filename

	// Simpan ke database dengan status processing
	post := models.Post{
		UserID:           uint(userID.(float64)), // dari token (float64)
		OriginalImageURL: originalURL,
		Status:           "processing",
	}

	if err := config.DB.Create(&post).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create post record"})
		return
	}

	// Buka file asli untuk dikirim ke Python AI
	fileObj, err := os.Open(originalFilePath)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to read image"})
		return
	}
	defer fileObj.Close()

	// Siapkan multipart buffer untuk HTTP Client
	body := &bytes.Buffer{}
	writer := multipart.NewWriter(body)
	part, err := writer.CreateFormFile("image", file.Filename)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create form data"})
		return
	}
	_, err = io.Copy(part, fileObj)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to copy file"})
		return
	}
	writer.Close()

	// Request ke Python Service
	pythonURL := "http://python_ai:8000/ai/v1/anonymize"
	// Untuk local dev di luar docker, bisa pakai localhost
	if os.Getenv("PYTHON_AI_URL") != "" {
		pythonURL = os.Getenv("PYTHON_AI_URL")
	}

	req, err := http.NewRequest("POST", pythonURL, body)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create request to AI service"})
		return
	}
	req.Header.Set("Content-Type", writer.FormDataContentType())

	client := &http.Client{Timeout: 30 * time.Second}
	resp, err := client.Do(req)
	if err != nil || resp.StatusCode != http.StatusOK {
		// AI Service Error - Fallback ke gambar asli tapi ubah status
		fmt.Println("[Warning] AI Service failed or not reachable, fallback to original image. Err:", err)
		post.SanitizedImageURL = originalURL
		post.Status = "failed_sanitization_fallback"
		config.DB.Save(&post)
		
		c.JSON(http.StatusOK, gin.H{
			"original_url":  originalURL,
			"sanitized_url": originalURL,
			"status":        post.Status,
		})
		return
	}
	defer resp.Body.Close()

	// Simpan hasil sanitasi
	sanitizedFilename := fmt.Sprintf("sanitized_%d%s", time.Now().UnixNano(), ext)
	sanitizedFilePath := filepath.Join(uploadsDir, sanitizedFilename)
	outFile, err := os.Create(sanitizedFilePath)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save sanitized image"})
		return
	}
	defer outFile.Close()

	_, err = io.Copy(outFile, resp.Body)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to write sanitized image"})
		return
	}

	sanitizedURL := "/api/uploads/" + sanitizedFilename
	post.SanitizedImageURL = sanitizedURL
	post.Status = "done"
	config.DB.Save(&post)

	c.JSON(http.StatusOK, gin.H{
		"original_url":  originalURL,
		"sanitized_url": sanitizedURL,
		"status":        post.Status,
	})
}
