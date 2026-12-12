# FashionMNIST_CNN -- Fashion Image Classification

A web-based fashion image classification project that uses a
**Convolutional Neural Network (CNN)** trained on the **Fashion-MNIST**
dataset. Users can upload a clothing image through a React frontend and
receive the predicted category, confidence score, and top three
predictions from a FastAPI backend powered by PyTorch.

## Features

-   Upload a clothing image in PNG, JPG, or JPEG format.
-   Preview the selected image before prediction.
-   Classify the image into one of the ten Fashion-MNIST categories.
-   Display the predicted category and confidence score.
-   Display the top three predictions with their confidence scores.
-   Change or remove the selected image.
-   Responsive frontend layout.

## Technologies

  Area               Technologies
  ------------------ ------------------------------
  Frontend           React, Vite, JavaScript, CSS
  Backend            Python, FastAPI, Uvicorn
  Deep learning      PyTorch, CNN
  Image processing   Pillow (PIL), NumPy
  Dataset            Fashion-MNIST

## Fashion-MNIST classes

The model predicts one of these ten categories:

1.  T-shirt/top
2.  Trouser
3.  Pullover
4.  Dress
5.  Coat
6.  Sandal
7.  Shirt
8.  Sneaker
9.  Bag
10. Ankle boot

## Project structure

``` text
FashionMNIST_CNN/
├── models/
│   └── fashion_mnist_cnn.pth
├── notebooks/
│   └── 01_dataset_exploration.ipynb
├── results/
│   └── sample.png
├── src/
│   ├── Backend/
│   │   ├── main.py
│   │   └── model.py
│   └── frontend/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── App.jsx
│       │   ├── App.css
│       │   ├── index.css
│       │   └── main.jsx
│       ├── package.json
│       └── vite.config.js
├── .gitignore
└── README.md
```

The Fashion-MNIST dataset files are not included in this repository. The
trained model checkpoint is stored in `models/fashion_mnist_cnn.pth`.

## Requirements

-   Python 3.10 or later
-   Node.js and npm
-   Git

The backend uses FastAPI, Uvicorn, PyTorch, NumPy, Pillow, and
`python-multipart`.

## Run the project locally

### 1. Clone the repository

``` bash
git clone https://github.com/Aqib462-shazad/FashionMNIST_CNN.git
cd FashionMNIST_CNN
```

### 2. Set up and start the backend

Create and activate a Python virtual environment from the project root.

**Windows PowerShell:**

``` powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install the backend packages:

``` bash
pip install fastapi uvicorn python-multipart torch numpy pillow
```

Start the API:

``` bash
cd src/Backend
python -m uvicorn main:app --reload
```

The backend will be available at:

-   API: http://127.0.0.1:8000
-   Interactive API documentation: http://127.0.0.1:8000/docs

The backend loads the trained checkpoint from
`models/fashion_mnist_cnn.pth` in the project root. Keep this file at
that location.

### 3. Set up and start the frontend

Open a **second terminal**. From the project root, run:

``` bash
cd src/frontend
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal (normally
http://localhost:5173).

## Using the application

1.  Start both the backend and frontend.
2.  Open the frontend in your browser.
3.  Select a clothing image.
4.  Click **Predict Clothing**.
5.  View the predicted category, confidence score, and top three
    predictions.

## API

### `GET /`

Returns a message confirming that the API is running.

### `POST /predict`

Accepts an image file using the multipart form field `file`.

A successful response includes the predicted class, confidence, class
index, and top-three predictions. The top-three entries include the
class name, confidence score, and class index.

## Notes

-   The model is designed for Fashion-MNIST-style clothing images.
    Predictions on ordinary photographs may be less reliable because
    their appearance can differ from the dataset images.
-   The backend converts the uploaded image to grayscale and resizes it
    to 28 × 28 pixels before inference.
-   The dataset is excluded from Git tracking to avoid uploading large
    dataset files.
-   The frontend and backend must both be running for image prediction
    to work.

## Author

**Aqib Shahzad**

## Repository

<https://github.com/Aqib462-shazad/FashionMNIST_CNN>
