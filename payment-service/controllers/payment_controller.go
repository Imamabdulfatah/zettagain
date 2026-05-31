package controllers

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"time"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/imam/aiot-payment-service/config"
	"github.com/imam/aiot-payment-service/models"
	"github.com/midtrans/midtrans-go"
	"github.com/midtrans/midtrans-go/coreapi"
	"github.com/midtrans/midtrans-go/snap"
)

var c coreapi.Client
var s snap.Client

func InitMidtrans() {
	serverKey := strings.TrimSpace(os.Getenv("MIDTRANS_SERVER_KEY"))
	isProd := os.Getenv("MIDTRANS_IS_PRODUCTION") == "true"
	
	env := midtrans.Sandbox
	if isProd {
		env = midtrans.Production
	}

	fmt.Printf("[Payment Service] Initializing Midtrans... Env: %s\n", 
		func() string { if isProd { return "Production" }; return "Sandbox" }())

	c.New(serverKey, env)
	s.New(serverKey, env)
}

func CreateTransaction(ctx *gin.Context) {
	var input struct {
		Amount int64  `json:"amount" binding:"required"`
		Plan   string `json:"plan" binding:"required"`
	}

	if err := ctx.ShouldBindJSON(&input); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// userID set by middleware
	userIDRaw, exists := ctx.Get("user_id")
	if !exists {
		ctx.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	var uid uint
	switch v := userIDRaw.(type) {
	case float64:
		uid = uint(v)
	case uint:
		uid = v
	default:
		ctx.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid User ID"})
		return
	}

	var user models.User
	if err := config.DB.First(&user, uid).Error; err != nil {
		ctx.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	orderID := fmt.Sprintf("%s-%d-%d", 
		func() string { if input.Plan == "donation" { return "DONATE" }; return "ORDER" }(),
		uid, 
		time.Now().Unix())

	req := &snap.Request{
		TransactionDetails: midtrans.TransactionDetails{
			OrderID:  orderID,
			GrossAmt: input.Amount,
		},
		CreditCard: &snap.CreditCardDetails{
			Secure: true,
		},
		CustomerDetail: &midtrans.CustomerDetails{
			FName: user.Username,
			Email: user.Email,
			Phone: user.Phone,
		},
		EnabledPayments: snap.AllSnapPaymentType,
	}

	snapResp, err := s.CreateTransaction(req)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Midtrans Error: " + err.Message})
		return
	}

	payment := models.Payment{
		UserID:        uid,
		OrderID:       orderID,
		Amount:        input.Amount,
		Status:        "pending",
		PaymentType:   input.Plan,
		SnapURL:       snapResp.RedirectURL,
		TransactionID: snapResp.Token,
	}

	if err := config.DB.Create(&payment).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save payment"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"token":        snapResp.Token,
		"redirect_url": snapResp.RedirectURL,
		"order_id":     orderID,
	})
}

func HandleNotification(ctx *gin.Context) {
	var notificationPayload map[string]interface{}
	if err := ctx.ShouldBindJSON(&notificationPayload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON"})
		return
	}

	orderID, _ := notificationPayload["order_id"].(string)
	transactionStatus, _ := notificationPayload["transaction_status"].(string)
	fraudStatus, _ := notificationPayload["fraud_status"].(string)

	var payment models.Payment
	if err := config.DB.Where("order_id = ?", orderID).First(&payment).Error; err != nil {
		ctx.JSON(http.StatusNotFound, gin.H{"error": "Order not found"})
		return
	}

	if transactionStatus == "capture" {
		if fraudStatus == "challenge" {
			payment.Status = "challenge"
		} else if fraudStatus == "accept" {
			payment.Status = "success"
		}
	} else if transactionStatus == "settlement" {
		payment.Status = "success"
	} else if transactionStatus == "deny" {
		payment.Status = "deny"
	} else if transactionStatus == "cancel" || transactionStatus == "expire" {
		payment.Status = "failure"
	} else if transactionStatus == "pending" {
		payment.Status = "pending"
	}

	if err := config.DB.Save(&payment).Error; err != nil {
		fmt.Printf("Failed to save payment status: %v\n", err)
	}

	if payment.Status == "success" && payment.PaymentType != "donation" {
		if err := config.DB.Model(&models.User{}).Where("id = ?", payment.UserID).Update("role", "pro").Error; err != nil {
			fmt.Printf("Failed to update user role to pro: %v\n", err)
		}
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "Notification processed"})
}

func GetPaymentStats(ctx *gin.Context) {
	var totalRevenue int64
	var activeSubs int64
	var pendingPayments int64
	var successTransactions int64

	config.DB.Model(&models.Payment{}).Where("status = ?", "success").Select("COALESCE(SUM(amount), 0)").Scan(&totalRevenue)
	config.DB.Model(&models.Payment{}).Where("status = ?", "success").Count(&successTransactions)
	config.DB.Model(&models.Payment{}).Where("status = ?", "pending").Count(&pendingPayments)
	config.DB.Model(&models.Payment{}).Where("status = ?", "success").Distinct("user_id").Count(&activeSubs)

	ctx.JSON(http.StatusOK, gin.H{
		"total_revenue":        totalRevenue,
		"active_subscriptions": activeSubs,
		"pending_payments":     pendingPayments,
		"success_transactions": successTransactions,
	})
}

func GetAllPayments(ctx *gin.Context) {
	var payments []models.Payment
	var total int64

	page, _ := strconv.Atoi(ctx.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(ctx.DefaultQuery("limit", "10"))
	offset := (page - 1) * limit
	search := ctx.Query("search")
	status := ctx.Query("status")

	query := config.DB.Model(&models.Payment{}).Preload("User")

	if search != "" {
		query = query.Joins("JOIN users ON users.id = payments.user_id").
			Where("users.username ILIKE ? OR users.email ILIKE ? OR payments.order_id ILIKE ?", "%"+search+"%", "%"+search+"%", "%"+search+"%")
	}

	if status != "" && status != "All Status" {
		query = query.Where("payments.status = ?", status)
	}

	query.Count(&total)

	if err := query.Order("created_at desc").Limit(limit).Offset(offset).Find(&payments).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch payments"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"data":  payments,
		"total": total,
		"page":  page,
		"limit": limit,
	})
}
