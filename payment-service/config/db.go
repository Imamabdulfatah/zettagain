package config

import (
	"log"
	"os"

	"github.com/imam/aiot-payment-service/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("[Payment Service] Gagal terhubung ke database: ", err)
	}

	log.Println("[Payment Service] Berhasil terhubung ke PostgreSQL!")

	// AutoMigrate only relevant models
	err = database.AutoMigrate(
		&models.User{},
		&models.Payment{},
	)

	if err != nil {
		log.Println("[Payment Service] Peringatan: Gagal melakukan migrasi database:", err)
	}

	DB = database
}
