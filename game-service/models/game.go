package models

import (
	"gorm.io/gorm"
)

type Game struct {
	gorm.Model
	Title       string `gorm:"size:255;not null" json:"title" binding:"required"`
	Description string `gorm:"type:text" json:"description"`
	ImageURL    string `gorm:"size:255" json:"image_url"`
	Category    string `gorm:"size:100" json:"category"`
	IsActive    bool   `gorm:"default:true" json:"is_active"`
}
