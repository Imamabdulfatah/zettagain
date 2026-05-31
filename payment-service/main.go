package main

import (
	"fmt"
	"log"
	"os"

	"github.com/imam/aiot-payment-service/config"
	"github.com/imam/aiot-payment-service/controllers"
	"github.com/imam/aiot-payment-service/routes"
	"github.com/joho/godotenv"
)

func main() {
	// Load .env if exists
	err := godotenv.Load()
	if err != nil {
		log.Println("[Payment Service] Peringatan: File .env tidak ditemukan, menggunakan environment variables")
	}

	// 1. Initialize DB
	config.ConnectDB()

	// 2. Initialize Midtrans
	controllers.InitMidtrans()

	sqlDB, err := config.DB.DB()
	if err != nil {
		log.Fatal("[Payment Service] Gagal mendapatkan instance database:", err)
	}
	defer sqlDB.Close()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8083"
	}
	
	addr := port
	if port[0] != ':' {
		addr = ":" + port
	}

	fmt.Println("[Payment Service] Server berjalan di", addr)

	// 3. Setup Routes
	r := routes.SetupRouter()

	// 4. Run Server
	err = r.Run(addr)
	if err != nil {
		log.Fatal("[Payment Service] Gagal menjalankan server: ", err)
	}
}
