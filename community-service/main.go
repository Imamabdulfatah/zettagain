package main

import (
	"fmt"
	"log"
	"os"

	"github.com/imam/aiot-community-service/config"
	"github.com/imam/aiot-community-service/routes"
	"github.com/imam/aiot-community-service/utils"
	"github.com/joho/godotenv"
)

func main() {
	_ = godotenv.Load()

	config.ConnectDB()

	sqlDB, _ := config.DB.DB()
	defer sqlDB.Close()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8085"
	}

	addr := ":" + port
	fmt.Println("[Community Service] Server berjalan di", addr)

	// Inisialisasi Kafka Consumer
	utils.InitConsumer("game-scores", "community-group", func(payload []byte) {
		fmt.Printf("[Kafka Handler] Menerima data skor baru untuk diproses di Community Service: %s\n", string(payload))
		// Di sini Anda bisa menambahkan logika untuk mencatat aktivitas atau reputasi user
	})

	r := routes.SetupRouter()
	if err := r.Run(addr); err != nil {
		log.Fatal("[Community Service] Gagal menjalankan server: ", err)
	}
}
