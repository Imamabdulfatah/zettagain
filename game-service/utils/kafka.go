package utils

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"os"

	"github.com/segmentio/kafka-go"
)

var writer *kafka.Writer

func InitKafka() {
	broker := os.Getenv("KAFKA_BROKER")
	if broker == "" {
		broker = "localhost:9094" // Default for local dev if not set
	}

	writer = &kafka.Writer{
		Addr:     kafka.TCP(broker),
		Balancer: &kafka.LeastBytes{},
	}
	fmt.Printf("Kafka Producer initialized to %s\n", broker)
}

func PublishEvent(topic string, data interface{}) error {
	if writer == nil {
		return fmt.Errorf("kafka writer not initialized")
	}

	payload, err := json.Marshal(data)
	if err != nil {
		return err
	}

	err = writer.WriteMessages(context.Background(),
		kafka.Message{
			Topic: topic,
			Value: payload,
		},
	)

	if err != nil {
		log.Printf("Failed to publish message to topic %s: %v", topic, err)
		return err
	}

	log.Printf("Message published to topic %s", topic)
	return nil
}

func CloseKafka() {
	if writer != nil {
		writer.Close()
	}
}
