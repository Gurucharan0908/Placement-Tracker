#!/usr/bin/env python3
import sys, os, json, re, random, hashlib
import numpy as np
from PyPDF2 import PdfReader
from docx import Document
import google.generativeai as genai

# ==============================
#  SETUP
# ==============================
# ✅ Configure Gemini API key
genai.configure(api_key=os.getenv("AIzaSyDMyWRfFtds__pGGSaqKsM-GnIMvCL0ot8"))  # Run: export GEMINI_API_KEY="your_key"

MODEL_NAME = "gemini-2.5-flash"

# ✅ Deterministic (same output every time)
random.seed(42)
np.random.seed(42)

# ✅ Cache folder (to store previous Gemini responses)
CACHE_DIR = os.path.join(os.path.dirname(__file__), "cache")
if not os.path.exists(CACHE_DIR):
    os.makedirs(CACHE_DIR)


# ==============================
#  TEXT EXTRACTION
# ==============================
def extract_text(path):
    """Extract text from PDF, DOCX, or TXT file."""
    text = ""
    lower = path.lower()
    try:
        if lower.endswith(".pdf"):
            with open(path, "rb") as f:
                reader = PdfReader(f)
                for page in reader.pages:
                    t = page.extract_text()
                    if t:
                        text += t + "\n"
        elif lower.endswith(".docx"):
            doc = Document(path)
            text = "\n".join([p.text for p in doc.paragraphs])
        else:
            with open(path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read()
    except Exception as e:
        return "", str(e)
    return text, None


def clean_text(text):
    """Normalize whitespace and lowercase."""
    return " ".join(text.split()).lower()


# ==============================
#  HEURISTIC SCORING
# ==============================
def score_resume(text):
    """Compute a deterministic numeric score using keyword heuristics."""
    sections = {
        "objective": 10,
        "education": 15,
        "internship": 15,
        "projects": 20,
        "skills": 20,
        "certifications": 10,
        "activities": 5,
        "languages": 5,
    }

    score_breakdown = {}
    total_score = 0
    found_sections = []

    for sec, weight in sections.items():
        if re.search(rf"\b{sec}\b", text):
            found_sections.append(sec)
            total_score += weight
            score_breakdown[sec] = weight
        else:
            score_breakdown[sec] = 0

    keywords = [
        "embedded", "vlsi", "arduino", "c", "c++", "python",
        "matlab", "vivado", "pcb", "microcontroller", "iot",
        "digital", "electronics", "keil", "project", "internship",
    ]
    keyword_hits = [k for k in keywords if re.search(rf"\b{k}\b", text)]
    keyword_score = min(len(keyword_hits) * 2, 20)
    total_score += keyword_score
    score_breakdown["keyword_bonus"] = keyword_score

    total_score = min(total_score, 100)

    suggestions = []
    if "education" not in found_sections:
        suggestions.append("Add an Education section listing degrees, institution, and graduation year.")
    if "skills" not in found_sections:
        suggestions.append("Include a Skills section highlighting relevant tools, programming languages, and technologies.")
    if "projects" not in found_sections:
        suggestions.append("Add a Projects section detailing academic or personal projects.")
    if "internship" not in found_sections:
        suggestions.append("Include any internships or work experience for stronger practical exposure.")
    if len(keyword_hits) < 5:
        suggestions.append("Add more relevant technical keywords like tools, frameworks, and languages.")
    if total_score >= 80:
        suggestions.append("Excellent resume — well structured and comprehensive.")
    if not suggestions:
        suggestions = ["Good resume structure. Consider adding certifications and activities to stand out."]

    return {
        "score": total_score,
        "score_breakdown": score_breakdown,
        "keywords_found": keyword_hits,
        "sections_found": found_sections,
        "suggestions": suggestions,
        "word_count": len(text.split()),
    }


# ==============================
#  GEMINI AI FEEDBACK (CACHED)
# ==============================
def get_gemini_feedback(text):
    """Query Gemini AI for feedback, cached by hash of text."""
    text_hash = hashlib.sha256(text.encode("utf-8")).hexdigest()
    cache_file = os.path.join(CACHE_DIR, f"{text_hash}.json")

    # ✅ Return cached result if exists
    if os.path.exists(cache_file):
        with open(cache_file, "r", encoding="utf-8") as f:
            return json.load(f)

    model = genai.GenerativeModel(MODEL_NAME)
    prompt = (
        "You are an expert resume reviewer. Analyze the following resume text and provide exactly three sections:\n\n"
        "1️⃣ Strengths of the resume\n"
        "2️⃣ Areas for improvement\n"
        "3️⃣ Suggested additional keywords or skills to include.\n\n"
        "Your response must be concise, consistent, and identical for identical inputs. Avoid randomness.\n\n"
        f"Resume text:\n{text}"
    )

    try:
        response = model.generate_content(
            prompt,
            generation_config={
                "temperature": 0.0,  # ✅ Ensures deterministic output
                "top_p": 1.0,
                "max_output_tokens": 512,
            },
        )
        feedback = response.text.strip()
    except Exception as e:
        feedback = f"Error from Gemini: {str(e)}"

    result = {"ai_feedback": feedback}
    with open(cache_file, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2)
    return result


# ==============================
#  MAIN EXECUTION
# ==============================
def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "no filepath provided"}))
        sys.exit(1)

    fp = sys.argv[1]
    if not os.path.exists(fp):
        print(json.dumps({"error": "file not found"}))
        sys.exit(1)

    text, err = extract_text(fp)
    if err:
        print(json.dumps({"error": "extraction_failed", "detail": err}))
        sys.exit(2)

    cleaned = clean_text(text)
    heuristic_result = score_resume(cleaned)
    gemini_result = get_gemini_feedback(cleaned)
    heuristic_result.update(gemini_result)

    print(json.dumps(heuristic_result, indent=2))


if __name__ == "__main__":
    main()
