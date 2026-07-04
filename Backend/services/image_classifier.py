import torch
import torch.nn as nn
import torch.nn.functional as F
from torchvision import models, transforms
from PIL import Image
import io

Image.MAX_IMAGE_PIXELS = 100000000 # 100 million pixels max

def get_model(model_path):
    model = models.resnet18(weights=None)
    model.fc = nn.Linear(model.fc.in_features, 2)
    model.load_state_dict(torch.load(model_path, map_location="cpu"))
    model.eval()
    return model

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

def classify_xray(image_bytes, model):
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img_t = transform(img).unsqueeze(0)
    
    with torch.no_grad():
        output = model(img_t)
        # Apply softmax to get probabilities
        probs = F.softmax(output, dim=1)
        
    # probs[0][0] is Normal, probs[0][1] is Pneumonia
    normal_prob = probs[0][0].item()
    pneumonia_prob = probs[0][1].item()
    
    label = "Pneumonia" if pneumonia_prob > normal_prob else "Normal"
    
    return {
        "label": label,
        "normal": f"{normal_prob:.4f}",
        "pneumonia": f"{pneumonia_prob:.4f}"
    }