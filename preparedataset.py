import os
import shutil
import random
from pathlib import Path

# ── CONFIG ──────────────────────────────────────────
DATASET_ROOT = "dataset"       # change if your path is different
VAL_SPLIT    = 0.10            # 10% of train → val
SEED         = 42
CLASSES      = ["REAL", "FAKE"]
# ────────────────────────────────────────────────────

random.seed(SEED)

def count_images(folder):
    exts = {".jpg", ".jpeg", ".png"}
    return sum(1 for f in Path(folder).iterdir() if f.suffix.lower() in exts)

def validate_structure():
    print("── Validating dataset structure ──")
    for split in ["train", "test"]:
        for cls in CLASSES:
            path = Path(DATASET_ROOT) / split / cls
            if not path.exists():
                print(f"  [MISSING] {path}")
                return False
            print(f"  [OK] {path}  ({count_images(path)} images)")
    return True

def create_val_split():
    print("\n── Creating val split ──")
    for cls in CLASSES:
        src_dir = Path(DATASET_ROOT) / "train" / cls
        val_dir = Path(DATASET_ROOT) / "val"   / cls
        val_dir.mkdir(parents=True, exist_ok=True)

        images = [f for f in src_dir.iterdir() if f.suffix.lower() in {".jpg", ".jpeg", ".png"}]
        random.shuffle(images)

        n_val = int(len(images) * VAL_SPLIT)
        val_images = images[:n_val]

        for img_path in val_images:
            shutil.move(str(img_path), str(val_dir / img_path.name))

        print(f"  {cls}: moved {n_val} images → val/")

if __name__ == "__main__":
    if validate_structure():
        create_val_split()
        print("\n── Final counts ──")
        for split in ["train", "val", "test"]:
            for cls in CLASSES:
                path = Path(DATASET_ROOT) / split / cls
                if path.exists():
                    print(f"  {split}/{cls}: {count_images(path)} images")
        print("\n[Done] Dataset is ready.")
    else:
        print("\n[Error] Fix the missing folders before continuing.")