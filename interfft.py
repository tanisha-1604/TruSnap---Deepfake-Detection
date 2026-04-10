import torch
import time
from modelfft import FFTCNN
from fft import compute_fft_magnitude

# Load model
model = FFTCNN()
model.load_state_dict(torch.load("best_fft_model.pth", map_location="cpu"))
model.eval()


def predict_fft(image_path):
    start_time = time.time()

    fft_img = compute_fft_magnitude(image_path)
    x = torch.tensor(fft_img).unsqueeze(0)

    with torch.no_grad():
        logits = model(x)
        prob = torch.sigmoid(logits).item()

    freq_score = round(prob, 2)

    if prob > 0.75:
        artifact_strength = "High"
        analysis = "Strong synthetic frequency patterns detected"
    elif prob > 0.5:
        artifact_strength = "Medium"
        analysis = "Moderate frequency anomalies detected"
    else:
        artifact_strength = "Low"
        analysis = "No strong synthetic frequency patterns"

    processing_time = int((time.time() - start_time) * 1000)

    return {
        "freq_score": freq_score,
        "artifact_strength": artifact_strength,
        "analysis_summary": analysis,
        "processing_time_ms": processing_time
    }


# ✅ THIS PART WAS MISSING / IMPORTANT
if __name__ == "__main__":
    print("Script started...")

    test_image = r"C:\Users\Tanmay Parande\Desktop\tanyai.jpeg"

    try:
        print("Running inference...")
        result = predict_fft(test_image)
        print(result)
    except Exception as e:
        print("Error:", e)