package models

import (
	"gorm.io/gorm"
)

type Post struct {
	gorm.Model
	Title     string    `json:"title" binding:"required,min=5,max=255"`
	Excerpt   string    `json:"excerpt" binding:"max=500"`
	Slug      string    `gorm:"uniqueIndex" json:"slug" binding:"required"`
	Content   string    `json:"content" binding:"required"`
	ImageURL  string    `json:"imageUrl"`
	Category  string    `json:"category" binding:"required"`
	Views     int       `json:"views" gorm:"default:0"`
}
