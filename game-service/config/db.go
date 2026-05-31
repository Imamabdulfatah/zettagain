package config

import (
	"log"
	"os"

	"github.com/imam/aiot-game-service/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("[Game Service] Gagal terhubung ke database PostgreSQL: ", err)
	}

	log.Println("[Game Service] Berhasil terhubung ke PostgreSQL!")

	// AutoMigrate models
	err = database.AutoMigrate(
		&models.Game{},
		&models.Score{},
		&models.Achievement{},
		&models.UserAchievement{},
	)

	if err != nil {
		log.Println("[Game Service] Peringatan: Gagal melakukan migrasi database:", err)
	}

	DB = database
}
