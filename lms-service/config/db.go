package config

import (
	"log"
	"os"

	"github.com/imam/aiot-lms-service/models" // Import folder models Anda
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
		&models.LearningPath{},
		&models.PathCategory{},
		&models.Chapter{},
		&models.Quiz{},
		&models.Question{},
		&models.Enrollment{},
		&models.UserProgress{},
		&models.Certificate{},
		&models.CertificateTemplate{},
	)

	if err != nil {
		log.Println("Peringatan: Gagal melakukan migrasi database LMS:", err)
	}

	log.Println("Migrasi LMS berhasil selesai!")
	DB = database
}
