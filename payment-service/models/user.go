package models

import (
	"time"
	"gorm.io/gorm"
)

type User struct {
	gorm.Model
	Username             string     `gorm:"unique;not null" json:"username"`
	Email                string     `gorm:"unique;not null" json:"email"`
	Password             string     `json:"-"`
	GoogleID             *string    `gorm:"uniqueIndex" json:"google_id"`
	Role                 string     `gorm:"type:varchar(50);not null;default:'user'" json:"role"`
	Phone                string     `json:"phone"`
	ResetPasswordToken   string     `json:"-"`
	ResetPasswordExpires *time.Time `json:"-"`
}
