
from pathlib import Path
from io import BytesIO

import numpy as np
import torch

from PIL import Image
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from model import CNN


# Initialize FastAPI
app = FastAPI(
    title="Fashion-MNIST CNN API",
    description="Clothing image classification using PyTorch CNN",
    version="1.1"
)


# Allow frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Device configuration
device = torch.device("cpu")


# Fashion-MNIST class names
classes = [
    "T-shirt/top",
    "Trouser",
    "Pullover",
    "Dress",
    "Coat",
    "Sandal",
    "Shirt",
    "Sneaker",
    "Bag",
    "Ankle boot"
]


# Load trained CNN model
BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_PATH = BASE_DIR / "models" / "fashion_mnist_cnn.pth"

model = CNN().to(device)

if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model file not found: {MODEL_PATH}"
    )

model.load_state_dict(
    torch.load(
        MODEL_PATH,
        map_location=device,
        weights_only=True
    )
)

model.eval()

print("Fashion-MNIST CNN model loaded successfully!")


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Fashion-MNIST CNN API is running!",
        "model": "PyTorch CNN",
        "version": "1.1"
    }


# Image prediction endpoint
@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    if (
        not file.content_type
        or not file.content_type.startswith("image/")
    ):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image."
        )

    try:
        # Read uploaded image
        image_bytes = await file.read()

        if not image_bytes:
            raise HTTPException(
                status_code=400,
                detail="Uploaded image is empty."
            )

        image = Image.open(
            BytesIO(image_bytes)
        ).convert("L")

        # Resize to Fashion-MNIST dimensions
        image = image.resize((28, 28))

        # Convert image to tensor
        image_array = np.array(
            image,
            dtype=np.float32
        ) / 255.0

        image_tensor = torch.from_numpy(
            image_array
        ).unsqueeze(0).unsqueeze(0)

        image_tensor = image_tensor.to(device)

        # CNN prediction
        with torch.no_grad():

            outputs = model(image_tensor)

            probabilities = torch.softmax(
                outputs,
                dim=1
            )

            # Get Top-3 predictions
            top3_probabilities, top3_indices = torch.topk(
                probabilities,
                k=3,
                dim=1
            )

            # Prepare Top-3 results
            top_3_predictions = []

            for i in range(3):

                class_index = top3_indices[0, i].item()

                confidence = (
                    top3_probabilities[0, i].item() * 100
                )

                top_3_predictions.append({
                    "class": classes[class_index],
                    "confidence": round(confidence, 2),
                    "class_index": class_index
                })

            # Best prediction
            predicted_index = top3_indices[0, 0].item()

            confidence = (
                top3_probabilities[0, 0].item() * 100
            )

        return {
            "predicted_class": classes[predicted_index],
            "confidence": round(confidence, 2),
            "class_index": predicted_index,
            "top_3_predictions": top_3_predictions
        }

    except HTTPException:
        raise

    except Exception as error:

        raise HTTPException(
            status_code=400,
            detail=f"Image prediction failed: {str(error)}"
        )
