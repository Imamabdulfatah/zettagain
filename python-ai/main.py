from fastapi import FastAPI, File, UploadFile
from fastapi.responses import Response
import cv2
import numpy as np
from services.anonymizer import AnonymizerService

app = FastAPI(title="Visual Portfolio Masker & Anonymizer API")
anonymizer_service = AnonymizerService()

@app.get("/")
def read_root():
    return {"status": "ok", "service": "Python AI Visual Masker"}

@app.post("/ai/v1/anonymize")
async def anonymize_image(image: UploadFile = File(...)):
    contents = await image.read()
    
    # Decode image to numpy array using OpenCV
    nparr = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    if img is None:
        return {"error": "Invalid image format"}
    
    # Process image with AI / OpenCV heuristics
    sanitized_img = anonymizer_service.process(img)
    
    # Encode back to JPEG
    _, img_encoded = cv2.imencode('.jpg', sanitized_img)
    
    return Response(content=img_encoded.tobytes(), media_type="image/jpeg")
