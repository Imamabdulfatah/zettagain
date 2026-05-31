package main

import (
	"fmt"
	"log"
	"os"

	"github.com/imam/aiot-game-service/config"
	"github.com/imam/aiot-game-service/routes"
	"github.com/imam/aiot-game-service/utils"
	"github.com/joho/godotenv"
)

func main() {
	_ = godotenv.Load()

	config.ConnectDB()

	sqlDB, _ := config.DB.DB()
	defer sqlDB.Close()

	utils.InitKafka()
	defer utils.CloseKafka()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8086"
	}

	addr := ":" + port
	fmt.Println("[Game Service] Server berjalan di", addr)

	r := routes.SetupRouter()
	if err := r.Run(addr); err != nil {
		log.Fatal("[Game Service] Gagal menjalankan server: ", err)
	}
}
