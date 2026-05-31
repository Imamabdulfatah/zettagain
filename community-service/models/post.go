package models

import (
	"time"
)

type Post struct {
	ID                uint      `gorm:"primaryKey" json:"id"`
	UserID            uint      `gorm:"not null" json:"user_id"`
	OriginalImageURL  string    `gorm:"type:text;not null" json:"original_image_url"`
	SanitizedImageURL string    `gorm:"type:text" json:"sanitized_image_url"`
	Status            string    `gorm:"size:50;not null;default:'pending'" json:"status"`
	CreatedAt         time.Time `json:"created_at"`
	UpdatedAt         time.Time `json:"updated_at"`

	// Optional relation if needed
	User User `gorm:"foreignKey:UserID" json:"user,omitempty"`
}
