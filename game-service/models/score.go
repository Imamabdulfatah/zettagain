package models

import (
	"time"
	"gorm.io/gorm"
)

type Score struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	GameID    uint           `gorm:"not null" json:"game_id"`
	UserID    uint           `gorm:"not null" json:"user_id"`
	Username  string         `gorm:"size:255" json:"username"`
	Points    int            `gorm:"not null" json:"points"`
	Metadata  string         `gorm:"type:text" json:"metadata"` // For extra info like level reached, time taken, etc.
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`

	// Relations
	Game Game `gorm:"foreignKey:GameID" json:"game,omitempty"`
}

type LeaderboardEntry struct {
	UserID   uint   `json:"user_id"`
	Username string `json:"username"`
	MaxScore int    `json:"max_score"`
	Rank     int    `json:"rank"`
}
