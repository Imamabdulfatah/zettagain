package main

import (
	"fmt"
	"log"
	"os"

	"github.com/imam/aiot-auth-service/config"
	"github.com/imam/aiot-auth-service/routes"
	"github.com/joho/godotenv"
)

func main() {

	// Load file .env (diabaikan jika tidak ada, karena Docker akan inject env vars)
	err := godotenv.Load()
	if err != nil {
		log.Println("[Auth Service] Peringatan: File .env tidak ditemukan, menggunakan environment variables")
	}

	fmt.Println("[Auth Service] DB_URL:", os.Getenv("DB_URL"))

	// 1. Inisialisasi Koneksi Database
	config.ConnectDB()

	// Mengambil instance sql.DB dari GORM untuk bisa memanggil Close()
	sqlDB, err := config.DB.DB()
	if err != nil {
		log.Fatal("[Auth Service] Gagal mendapatkan instance database:", err)
	}
	defer sqlDB.Close()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8081"
	}
	
	// Tambahkan titik dua jika belum ada
	addr := port
	if port[0] != ':' {
		addr = ":" + port
	}

	fmt.Println("[Auth Service] Server berjalan di", addr)

	// 2. Setup Router dari package routes
	r := routes.SetupRouter()

	// 3. Jalankan Server
	err = r.Run(addr)
	if err != nil {
		log.Fatal("[Auth Service] Gagal menjalankan server: ", err)
	}
}
