package config

import (
	"log"
	"os"

	"github.com/imam/aiot-community-service/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("[Community Service] Gagal terhubung ke database PostgreSQL: ", err)
	}

	log.Println("[Community Service] Berhasil terhubung ke PostgreSQL!")

	// AutoMigrate models
	err = database.AutoMigrate(
		&models.Thread{},
		&models.Comment{},
		&models.Post{},
	)

	if err != nil {
		log.Println("[Community Service] Peringatan: Gagal melakukan migrasi database:", err)
	}

	DB = database
}
