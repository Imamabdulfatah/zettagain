package main

import (
	"fmt"
	"log"
	"os"

	// Pastikan path import ini sesuai dengan nama module di go.mod Anda
	"github.com/imam/aiot-lms-service/config"
	"github.com/imam/aiot-lms-service/routes"
	"github.com/joho/godotenv"
)

func main() {

	// Pastikan Load() dipanggil pertama kali
	err := godotenv.Load()
	if err != nil {
		log.Println("Peringatan: Tidak bisa memuat file .env")
	}

	// DEBUG: Cek apakah DB_URL terbaca
	fmt.Println("DB_URL dari ENV:", os.Getenv("DB_URL"))
	// 1. Inisialisasi Koneksi Database
	config.ConnectDB()

	// Mengambil instance sql.DB dari GORM untuk bisa memanggil Close()
	sqlDB, err := config.DB.DB()
	if err != nil {
		log.Fatal("Gagal mendapatkan instance database:", err)
	}
	defer sqlDB.Close()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8082"
	}
	
	addr := port
	if port[0] != ':' {
		addr = ":" + port
	}

	fmt.Println("[LMS Service] Server mencoba berjalan di", addr)

	// 2. Setup Router dari package routes
	r := routes.SetupRouter()

	// 4. Jalankan Server
	err = r.Run(addr)
	if err != nil {
		log.Fatal("Gagal menjalankan server: ", err)
	}
}
