package utils

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	"github.com/segmentio/kafka-go"
)

func InitConsumer(topic string, groupID string, handler func(payload []byte)) {
	broker := os.Getenv("KAFKA_BROKER")
	if broker == "" {
		broker = "localhost:9094"
	}

	reader := kafka.NewReader(kafka.ReaderConfig{
		Brokers:  []string{broker},
		GroupID:  groupID,
		Topic:    topic,
		MinBytes: 10e3, // 10KB
		MaxBytes: 10e6, // 10MB
	})

	fmt.Printf("Kafka Consumer started for topic %s\n", topic)

	go func() {
		defer reader.Close()
		for {
			m, err := reader.ReadMessage(context.Background())
			if err != nil {
				log.Printf("Error reading message: %v", err)
				break
			}
			fmt.Printf("Message received on topic %s: %s\n", m.Topic, string(m.Value))
			handler(m.Value)
		}
	}()
}

// Map payload ke struct tertentu jika diperlukan
func UnmarshalPayload(data []byte, v interface{}) error {
	return json.Unmarshal(data, v)
}
