import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os

DATASET_PATH = r"D:\projects\Minor_project\synthetic_micro_doppler_dataset (1).csv"
MODEL_PATH = "rf_model.pkl"

def main():
    print(f"Loading dataset from {DATASET_PATH}...")
    if not os.path.exists(DATASET_PATH):
        print("Dataset not found!")
        return

    # No header in dataset, so header=None
    # This might take a few moments as it is ~19MB
    df = pd.read_csv(DATASET_PATH, header=None, low_memory=False)
    print(f"Dataset shape: {df.shape}")

    # If first row contains strings (like 'label', etc.), we can drop it
    if df.iloc[0].apply(lambda x: isinstance(x, str)).any():
        print("Detected header row, dropping it...")
        df = df.iloc[1:].reset_index(drop=True)

    X = df.iloc[:, :-1].apply(pd.to_numeric, errors='coerce').fillna(0)
    y = df.iloc[:, -1].astype(int)
    
    print(f"Features shape: {X.shape}, Target shape: {y.shape}")

    # Split into train-test config
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    print("Training Random Forest Classifier...")
    # n_jobs=-1 uses all CPU cores
    clf = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
    clf.fit(X_train, y_train)

    print("Evaluating model...")
    y_pred = clf.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"Accuracy: {acc * 100:.2f}%")
    print("Classification Report:")
    print(classification_report(y_test, y_pred))

    print(f"Saving model to {MODEL_PATH}...")
    joblib.dump(clf, MODEL_PATH)
    print("Done!")

if __name__ == "__main__":
    main()
