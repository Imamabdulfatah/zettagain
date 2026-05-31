package models

import (
	"time"
	"gorm.io/gorm"
)

type Achievement struct {
	gorm.Model
	UserID      uint   `gorm:"not null" json:"user_id"`
	Title       string `gorm:"size:255;not null" json:"title" binding:"required"`
	Description string `gorm:"type:text" json:"description"`
	IconURL     string `gorm:"size:255" json:"icon_url"`
	GameID      *uint  `json:"game_id"` // Optional: if specific to a game
}

type UserAchievement struct {
	ID            uint      `gorm:"primaryKey" json:"id"`
	UserID        uint      `gorm:"not null" json:"user_id"`
	AchievementID uint      `gorm:"not null" json:"achievement_id"`
	DateEarned    time.Time `json:"date_earned"`

	Achievement Achievement `gorm:"foreignKey:AchievementID" json:"achievement"`
}
