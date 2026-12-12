
import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Handle image selection
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    setPrediction(null);
    setError("");
  };

  // Remove selected image
  const handleRemoveImage = () => {
    setSelectedImage(null);
    setPreview(null);
    setPrediction(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Predict clothing image
  const handlePredict = async () => {
    if (!selectedImage) {
      setError("Please upload an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedImage);

    try {
      setLoading(true);
      setError("");
      setPrediction(null);

      const response = await fetch(
        "http://127.0.0.1:8000/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Prediction failed. Please try again."
        );
      }

      setPrediction(data);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Format confidence percentage
  const formatConfidence = (value) => {
    return Number(value).toFixed(2);
  };

  // Top 3 predictions from backend
  const topPredictions = prediction?.top_3_predictions || [];

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-icon">FC</span>
          <h2>Fashion<span>AI</span></h2>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#classifier">Classifier</a>
          <a href="#about">About</a>
        </nav>

        <div className="status">
          <span className="status-dot"></span>
          CNN Model
        </div>
      </header>

      <main id="home">

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <span className="tag">
              DEEP LEARNING PROJECT
            </span>

            <h1>
              Fashion Image
              <span> Classification</span>
            </h1>

            <p>
              Upload a clothing image and let our CNN model
              identify its category using deep learning.
            </p>

            <a href="#classifier" className="hero-button">
              Start Classification →
            </a>
          </div>

          <div className="hero-visual">
            <div className="visual-circle">
              <span>AI</span>
              <p>Powered by CNN</p>
            </div>
          </div>
        </section>

        {/* Classifier Section */}
        <section id="classifier" className="classifier">

          <div className="section-heading">
            <span className="tag">
              IMAGE CLASSIFICATION
            </span>

            <h2>Upload Your Image</h2>

            <p>
              Select a clothing image to predict its category.
            </p>
          </div>

          <div className="classifier-grid">

            {/* Image Upload Card */}
            <div className="upload-card">
              <h3>Image Upload</h3>

              <label className="upload-area">

                {preview ? (
                  <img
                    src={preview}
                    alt="Selected clothing"
                    className="preview-image"
                  />
                ) : (
                  <>
                    <div className="upload-icon">↑</div>

                    <h4>Choose an Image</h4>

                    <p>Click here to browse your files</p>

                    <small>
                      PNG, JPG, JPEG supported
                    </small>
                  </>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleImageChange}
                  hidden
                />
              </label>

              {selectedImage && (
                <>
                  <p className="file-name">
                    {selectedImage.name}
                  </p>

                  <div className="image-actions">

                    <button
                      className="change-button"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Change Image
                    </button>

                    <button
                      className="remove-button"
                      onClick={handleRemoveImage}
                    >
                      Remove Image
                    </button>

                  </div>
                </>
              )}

              <button
                className="predict-button"
                onClick={handlePredict}
                disabled={!selectedImage || loading}
              >
                {loading
                  ? "Analyzing Image..."
                  : "Predict Clothing"}
              </button>

              {error && (
                <p className="error">{error}</p>
              )}
            </div>

            {/* Prediction Results Card */}
            <div className="result-card">

              <h3>Prediction Results</h3>

              {prediction ? (
                <div className="result-content">

                  <div className="result-icon">✓</div>

                  <p className="result-label">
                    Best Prediction
                  </p>

                  <h2>
                    {prediction.predicted_class}
                  </h2>

                  <p className="confidence-label">
                    Confidence Score
                  </p>

                  <div className="confidence-bar">
                    <div
                      className="confidence-fill"
                      style={{
                        width: `${prediction.confidence}%`
                      }}
                    />
                  </div>

                  <h3 className="confidence-value">
                    {formatConfidence(prediction.confidence)}%
                  </h3>

                  {/* Top 3 Predictions */}
                  <div className="top-predictions">

                    <div className="top-predictions-heading">
                      <h3>Top 3 Predictions</h3>
                      <span>AI Analysis</span>
                    </div>

                    {topPredictions.map((item, index) => (
                      <div
                        className={`prediction-item ${
                          index === 0 ? "first-prediction" : ""
                        }`}
                        key={item.class_index}
                      >

                        <div className="prediction-info">

                          <div className="prediction-name">
                            <span className="prediction-rank">
                              #{index + 1}
                            </span>

                            <span>{item.class}</span>
                          </div>

                          <span className="prediction-percentage">
                            {formatConfidence(item.confidence)}%
                          </span>

                        </div>

                        <div className="prediction-progress">
                          <div
                            className={`prediction-progress-fill rank-${index + 1}`}
                            style={{
                              width: `${item.confidence}%`
                            }}
                          />
                        </div>

                      </div>
                    ))}

                  </div>

                </div>
              ) : (
                <div className="empty-result">

                  <div className="result-placeholder">?</div>

                  <h4>No Prediction Yet</h4>

                  <p>
                    Upload an image and click Predict Clothing
                    to see the classification result.
                  </p>

                </div>
              )}

            </div>

          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about">

          <span className="tag">
            ABOUT THE PROJECT
          </span>

          <h2>
            Powered by Convolutional Neural Networks
          </h2>

          <p>
            This project uses a CNN model trained on the
            Fashion-MNIST dataset to classify clothing images
            into ten different categories.
          </p>

        </section>

      </main>

      {/* Footer */}
      <footer>
        <p>
          FashionAI | Fashion-MNIST CNN Classification Project
        </p>
      </footer>

    </div>
  );
}

export default App;
