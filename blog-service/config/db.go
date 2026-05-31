package config

import (
	"log"
	"os"

	"github.com/imam/aiot-blog-service/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("[Blog Service] Gagal terhubung ke database PostgreSQL: ", err)
	}

	log.Println("[Blog Service] Berhasil terhubung ke PostgreSQL!")

	// AutoMigrate models
	err = database.AutoMigrate(
		&models.Post{},
		&models.Category{},
		&models.Subscriber{},
	)

	if err != nil {
		log.Println("[Blog Service] Peringatan: Gagal melakukan migrasi database:", err)
	}

	DB = database
	SeedBlogData()
}
