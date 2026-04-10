import torch
from torch.utils.data import DataLoader
import torch.nn as nn
import torch.optim as optim

from fftdataset import FFTDataset 
from modelfft import FFTCNN


# -------- CONFIG --------
TRAIN_PATH = r"C:\Users\Tanmay Parande\Desktop\TruSnap\dataset\train"
VAL_PATH   = r"C:\Users\Tanmay Parande\Desktop\TruSnap\dataset\val"

BATCH_SIZE = 16
EPOCHS = 10
LR = 1e-3

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")


# -------- DATA --------
train_dataset = FFTDataset(TRAIN_PATH)
val_dataset   = FFTDataset(VAL_PATH)

train_loader = DataLoader(train_dataset, batch_size=BATCH_SIZE, shuffle=True)
val_loader   = DataLoader(val_dataset, batch_size=BATCH_SIZE)
print("Starting...")

for i, (x, y) in enumerate(train_loader):
    print(f"Batch {i} loaded")
    break


# -------- MODEL --------
model = FFTCNN().to(DEVICE)

criterion = nn.BCEWithLogitsLoss()
optimizer = optim.Adam(model.parameters(), lr=LR)


# -------- TRAIN FUNCTION --------
def train_one_epoch():
    model.train()
    total_loss = 0

    for x, y in train_loader:
        x = x.to(DEVICE)   
        y = y.unsqueeze(1).to(DEVICE)

        optimizer.zero_grad()

        outputs = model(x)
       
        loss = criterion(outputs, y)
        

        loss.backward()
        optimizer.step()

        total_loss += loss.item()

    return total_loss / len(train_loader)


# -------- VALIDATION --------
def validate():
    model.eval()
    correct = 0
    total = 0

    with torch.no_grad():
        for x, y in val_loader:
            x = x.to(DEVICE)
            y = y.unsqueeze(1).to(DEVICE)

            outputs = model(x)
            probs = torch.sigmoid(outputs)

            preds = (probs > 0.5).float()

            correct += (preds == y).sum().item()
            total += y.size(0)

    return correct / total


# -------- TRAIN LOOP --------
best_acc = 0

for epoch in range(EPOCHS):
    train_loss = train_one_epoch()
    val_acc = validate()

    print(f"Epoch {epoch+1}/{EPOCHS}")
    print(f"Loss: {train_loss:.4f} | Val Acc: {val_acc:.4f}")

    # Save best model
    if val_acc > best_acc:
        best_acc = val_acc
        torch.save(model.state_dict(), "best_fft_model.pth")
        print("✅ Model Saved!")