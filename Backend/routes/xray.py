from fastapi import APIRouter, UploadFile, File, HTTPException
from services.image_classifier import get_model, classify_xray

router = APIRouter()
# Loading model 
model = get_model("pneumonia_classifier.pth")


@router.post("/classify-xray")
async def classify(file: UploadFile = File(...)):
    # 1 - Limit File Size (10MB)
    MAX_SIZE = 10 * 1024 * 1024  
    contents = await file.read()
    if len(contents) > MAX_SIZE:
        raise HTTPException(status_code=413, detail="File too large. Max 10MB.")
        
    # Processing image
    diagnosis = classify_xray(contents, model)
    return {"diagnosis": diagnosis}

