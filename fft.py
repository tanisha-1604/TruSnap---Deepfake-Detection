import cv2
import numpy as np

def compute_fft_magnitude(image_path: str, image_size: int = 128) -> np.ndarray:
    """
    Compute FFT magnitude spectrum for an image.

    Pipeline:
    Image → Grayscale → Resize → FFT → Shift → Magnitude → Log → Normalize → Add Channel

    Args:
        image_path : path to image file
        image_size : resize dimension (default 128)

    Returns:
        np.ndarray of shape (1, image_size, image_size), dtype=float32
    """

    # Load image in grayscale
    img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
    if img is None:
        raise ValueError(f"Could not load image: {image_path}")

    # Resize
    img = cv2.resize(img, (image_size, image_size))

    # Convert to float32 (better for FFT stability)
    img = img.astype(np.float32)

    # Apply FFT
    fft = np.fft.fft2(img)
    fft_shift = np.fft.fftshift(fft)

    # Compute magnitude spectrum
    magnitude = np.abs(fft_shift)

    # Log scaling (important)
    magnitude = np.log1p(magnitude)

    # Normalize to [0,1]
    min_val = magnitude.min()
    max_val = magnitude.max()
    magnitude = (magnitude - min_val) / (max_val - min_val + 1e-8)

    # Add channel dimension → (1, H, W)
    magnitude = np.expand_dims(magnitude, axis=0)

    return magnitude.astype(np.float32)


# 🔥 OPTIONAL: Test function (use once to verify)
if __name__ == "__main__":
    import os
    import matplotlib.pyplot as plt

    folder = r"C:\Users\Tanmay Parande\Desktop\TruSnap\dataset\test\FAKE"

    files = os.listdir(folder)
    print("Files:", files)

    test_path = os.path.join(folder, files[0])
    print("Using:", test_path)

    fft_img = compute_fft_magnitude(test_path)

    print("Shape:", fft_img.shape)

    # Show FFT image
    plt.imshow(fft_img[0], cmap='gray')
    plt.title("FFT Magnitude Spectrum")
    plt.axis("off")
    plt.show()