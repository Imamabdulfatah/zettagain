import cv2
import numpy as np
import os

class AnonymizerService:
    def __init__(self):
        # We attempt to load YOLO ONNX model if provided.
        self.onnx_model_path = os.getenv("YOLO_ONNX_PATH", "models/best.onnx")
        self.net = None
        
        # Load ONNX if file exists
        if os.path.exists(self.onnx_model_path):
            try:
                self.net = cv2.dnn.readNetFromONNX(self.onnx_model_path)
                print(f"Loaded YOLOv8 ONNX model from {self.onnx_model_path}")
            except Exception as e:
                print(f"Failed to load ONNX model: {e}")
                self.net = None
        else:
            print("YOLO ONNX model not found. Falling back to OpenCV heuristics.")

    def process(self, img: np.ndarray) -> np.ndarray:
        """
        Main processing pipeline: YOLO detection + OpenCV fallback
        """
        sanitized_img = img.copy()
        
        # 1. If YOLO is available, use it for precise detection
        if self.net:
            sanitized_img = self._process_yolo(sanitized_img)
            
        # 2. Use OpenCV heuristics to detect tabular text areas as fallback
        sanitized_img = self._process_opencv_heuristics(sanitized_img)
        
        return sanitized_img

    def _process_yolo(self, img: np.ndarray) -> np.ndarray:
        """
        Runs YOLOv8 ONNX inference and blurs detected bounding boxes.
        Classes to detect: "Saldo", "Account Number", "User Real Name"
        """
        blob = cv2.dnn.blobFromImage(img, 1/255.0, (640, 640), swapRB=True, crop=False)
        self.net.setInput(blob)
        preds = self.net.forward()
        
        # Pseudo logic for parsing YOLOv8 outputs
        # (Depends on the exact YOLOv8 output tensor format)
        # For each detection, if confidence > threshold: blur
        
        # Since we don't have the exact model, this is a placeholder loop
        # for b in bounding_boxes:
        #    x, y, w, h = b
        #    img[y:y+h, x:x+w] = self._apply_pixelation(img[y:y+h, x:x+w])
            
        return img

    def _process_opencv_heuristics(self, img: np.ndarray) -> np.ndarray:
        """
        Uses standard OpenCV techniques to find text contours and blur them.
        This acts as a fallback or enhancement for portfolio screenshots.
        """
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Use morphological operations to find text blocks
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (15, 3))
        blackhat = cv2.morphologyEx(gray, cv2.MORPH_BLACKHAT, kernel)
        
        _, thresh = cv2.threshold(blackhat, 10, 255, cv2.THRESH_BINARY | cv2.THRESH_OTSU)
        thresh = cv2.dilate(thresh, kernel, iterations=1)
        
        contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        for cnt in contours:
            x, y, w, h = cv2.boundingRect(cnt)
            # Filter bounding boxes that are likely to be text/numbers (aspect ratio & size)
            if 10 < w < 300 and 10 < h < 50:
                # Apply blur to this region
                roi = img[y:y+h, x:x+w]
                img[y:y+h, x:x+w] = self._apply_pixelation(roi)
                
        return img

    def _apply_blur(self, roi: np.ndarray) -> np.ndarray:
        """Applies Gaussian Blur"""
        return cv2.GaussianBlur(roi, (51, 51), 0)

    def _apply_pixelation(self, roi: np.ndarray, blocks: int = 7) -> np.ndarray:
        """Applies Pixelation effect"""
        h, w = roi.shape[:2]
        if h < blocks or w < blocks:
            return self._apply_blur(roi)
            
        x_step = w // blocks
        y_step = h // blocks
        
        for y in range(0, h, y_step):
            for x in range(0, w, x_step):
                box = roi[y:y+y_step, x:x+x_step]
                color = cv2.mean(box)[:3]
                cv2.rectangle(roi, (x, y), (x+x_step, y+y_step), color, -1)
                
        return roi
