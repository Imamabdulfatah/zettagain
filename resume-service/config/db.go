package config

import (
	"log"
	"os"

	"github.com/imam/aiot-resume-service/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("[Resume Service] Gagal terhubung ke database PostgreSQL: ", err)
	}

	log.Println("[Resume Service] Berhasil terhubung ke PostgreSQL!")

	// AutoMigrate models
	err = database.AutoMigrate(
		&models.Resume{},
	)

	if err != nil {
		log.Println("[Resume Service] Peringatan: Gagal melakukan migrasi database:", err)
	}

	DB = database
}
