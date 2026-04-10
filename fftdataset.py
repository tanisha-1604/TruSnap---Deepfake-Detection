import os
import torch
from torch.utils.data import Dataset
from fft import compute_fft_magnitude   

class FFTDataset(Dataset):
    def __init__(self, root_dir):
        self.samples = []

        real_path = os.path.join(root_dir, "REAL")
        fake_path = os.path.join(root_dir, "FAKE")

        # REAL = 0
        for file in os.listdir(real_path):
            if file.lower().endswith(('.png', '.jpg', '.jpeg')):
                self.samples.append((os.path.join(real_path, file), 0))

        # FAKE = 1
        for file in os.listdir(fake_path):
            if file.lower().endswith(('.png', '.jpg', '.jpeg')):
                self.samples.append((os.path.join(fake_path, file), 1))
        import random
        random.shuffle(self.samples)
        self.samples = self.samples[:20000]    

    def __len__(self):
        return len(self.samples)
    

    def __getitem__(self, idx):
        path, label = self.samples[idx]

        try:
            fft_img = compute_fft_magnitude(path)
        except Exception as e:
            print(f"❌ Error loading {path}: {e}")
            return self.__getitem__((idx + 1) % len(self.samples))  # skip bad file

        fft_tensor = torch.tensor(fft_img)

        return fft_tensor, torch.tensor(label, dtype=torch.float32)