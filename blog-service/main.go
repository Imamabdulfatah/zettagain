package main

import (
	"fmt"
	"log"
	"os"

	"github.com/imam/aiot-blog-service/config"
	"github.com/imam/aiot-blog-service/routes"
	"github.com/joho/godotenv"
)

func main() {
	_ = godotenv.Load()

	config.ConnectDB()

	sqlDB, _ := config.DB.DB()
	defer sqlDB.Close()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8084"
	}

	addr := ":" + port
	fmt.Println("[Blog Service] Server berjalan di", addr)

	r := routes.SetupRouter()
	if err := r.Run(addr); err != nil {
		log.Fatal("[Blog Service] Gagal menjalankan server: ", err)
	}
}
