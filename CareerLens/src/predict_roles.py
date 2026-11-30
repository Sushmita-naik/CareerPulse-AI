
import joblib
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "resume_role_model.pkl"

bundle = joblib.load(MODEL_PATH)

model = bundle["model"]
vectorizer = bundle["vectorizer"]
label_encoder = bundle["label_encoder"]
threshold = float(bundle.get("threshold", 0.5))


def get_all_role_scores(resume_text):
    if not resume_text or not resume_text.strip():
        return []

    resume_vector = vectorizer.transform([resume_text])
    scores = model.predict_proba(resume_vector)[0]

    results = []

    for index, score in enumerate(scores):
        results.append({
            "job_role": str(label_encoder.classes_[index]),
            "score": round(float(score) * 100, 2),
            "score_type": "Model output score, not hiring probability"
        })

    return sorted(
        results,
        key=lambda item: item["score"],
        reverse=True
    )


def predict_roles(resume_text, top_k=3):
    results = get_all_role_scores(resume_text)

    for item in results:
        item["meets_threshold"] = (
            item["score"] >= threshold * 100
        )

    return results[:top_k]
