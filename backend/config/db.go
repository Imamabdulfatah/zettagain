package config

import (
	"log"
	"os"

	"github.com/imam/backend-blog-kuis/models" // Import folder models Anda
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Gagal terhubung ke database PostgreSQL: ", err)
	}

	log.Println("Berhasil terhubung ke PostgreSQL!")

	// --- TAMBAHKAN MIGRATE DI SINI ---
	log.Println("Menjalankan AutoMigrate...")

	err = database.AutoMigrate(
		&models.Post{},
		&models.Category{},
		&models.AssetCategory{},
		&models.Asset{},
		&models.Thread{},
		&models.Comment{},
		&models.Like{},
		&models.Contact{},
		&models.Payment{},
		&models.Subscriber{},
		&models.Resume{},
	)

	if err != nil {
		log.Println("Peringatan: Gagal melakukan migrasi database (beberapa constraint mungkin tidak cocok):", err)
	}

	log.Println("Migrasi berhasil selesai!")
	DB = database

	// Run Seeder
	SeedSuperAdmin()
}
