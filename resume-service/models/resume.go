package models

import (
	"time"
	"gorm.io/gorm"
)

type Resume struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	UserID    uint           `gorm:"not null" json:"user_id"`
	Slug      string         `gorm:"size:100;uniqueIndex;not null" json:"slug" binding:"required"`
	Title     string         `gorm:"size:255;not null" json:"title" binding:"required"`
	Data      string         `gorm:"type:text;not null" json:"data"` // JSON string of CV content
	IsPublic  bool           `gorm:"default:true" json:"is_public"`
	Theme     string         `gorm:"size:50;default:'default'" json:"theme"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
}
