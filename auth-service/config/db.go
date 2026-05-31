package config

import (
	"log"
	"os"

	"github.com/imam/aiot-auth-service/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("[Auth Service] Gagal terhubung ke database PostgreSQL: ", err)
	}

	log.Println("[Auth Service] Berhasil terhubung ke PostgreSQL!")

	// AutoMigrate hanya model User (scope Auth Service)
	log.Println("[Auth Service] Menjalankan AutoMigrate untuk User...")

	err = database.AutoMigrate(
		&models.User{},
	)

	if err != nil {
		log.Fatal("[Auth Service] Gagal melakukan migrasi database: ", err)
	}

	log.Println("[Auth Service] Migrasi berhasil selesai!")
	DB = database

	// Run Seeder
	SeedSuperAdmin()
}
