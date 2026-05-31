package main

import (
	"fmt"
	"log"
	"os"

	"github.com/imam/aiot-resume-service/config"
	"github.com/imam/aiot-resume-service/routes"
	"github.com/joho/godotenv"
)

func main() {
	_ = godotenv.Load()

	config.ConnectDB()

	sqlDB, _ := config.DB.DB()
	defer sqlDB.Close()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8087"
	}

	addr := ":" + port
	fmt.Println("[Resume Service] Server berjalan di", addr)

	r := routes.SetupRouter()
	if err := r.Run(addr); err != nil {
		log.Fatal("[Resume Service] Gagal menjalankan server: ", err)
	}
}
