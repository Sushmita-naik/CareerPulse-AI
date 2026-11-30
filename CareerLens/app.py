
from pathlib import Path
import sys
import tempfile

from fastapi import (
    FastAPI,
    UploadFile,
    File,
    HTTPException,
    Request,
    Form
)

from fastapi.middleware.cors import CORSMiddleware


# ============================================================
# 1. PROJECT CONFIGURATION
# ============================================================

BASE_DIR = Path(__file__).resolve().parent
SRC_DIR = BASE_DIR / "src"

if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))


# ============================================================
# 2. IMPORT PROJECT MODULES
# ============================================================

from resume_parser import extract_resume_text

from predict_roles import (
    predict_roles,
    get_all_role_scores
)

from predict_career_family import predict_career_family

from developer_role_matcher import predict_developer_roles

from skill_extractor import extract_skills

from skill_gap_analysis import (
    JOB_ROLES,
    analyze_skill_gap
)

from interview_question_generator import (
    generate_interview_questions,
    generate_assessment_questions,
    validate_assessment_questions
)


# ============================================================
# 3. FASTAPI APPLICATION
# ============================================================

app = FastAPI(
    title="CareerPulse AI Resume Analysis API",
    description=(
        "Resume analysis, career role recommendations, "
        "skill gap analysis, personalized interview questions "
        "and technical assessments."
    ),
    version="4.0"
)


# ============================================================
# 4. CORS CONFIGURATION
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# 5. FILE CONFIGURATION
# ============================================================

MAX_FILE_SIZE = 10 * 1024 * 1024

ALLOWED_EXTENSIONS = {
    ".pdf",
    ".docx"
}


# ============================================================
# 6. HELPER FUNCTIONS
# ============================================================

def validate_assessment_request(payload):

    if not isinstance(payload, dict):
        raise HTTPException(
            status_code=400,
            detail="Invalid request body."
        )

    job_role = payload.get("job_role")

    candidate_skills = payload.get(
        "candidate_skills",
        []
    )

    if not isinstance(job_role, str) or not job_role.strip():
        raise HTTPException(
            status_code=400,
            detail="Please provide a selected job role."
        )

    if job_role not in JOB_ROLES:
        raise HTTPException(
            status_code=400,
            detail="The selected role is not available."
        )

    if not isinstance(candidate_skills, list):
        raise HTTPException(
            status_code=400,
            detail="candidate_skills must be a list."
        )

    if not all(
        isinstance(skill, str) and skill.strip()
        for skill in candidate_skills
    ):
        raise HTTPException(
            status_code=400,
            detail="Every candidate skill must be a non-empty string."
        )

    return job_role, candidate_skills


def create_assessment_questions(candidate_skills, job_role):

    questions = generate_assessment_questions(
        candidate_skills,
        job_role
    )

    if not questions:
        raise HTTPException(
            status_code=404,
            detail="No assessment questions are available for this role."
        )

    if not validate_assessment_questions(questions):
        raise HTTPException(
            status_code=500,
            detail="Generated assessment questions are invalid."
        )

    return questions


def create_public_questions(questions):

    safe_questions = []

    for question in questions:

        safe_questions.append({
            "id": question["id"],
            "subject": question["subject"],
            "skill": question["skill"],
            "question": question["question"],
            "options": question["options"],
            "source": question.get("source", "assessment")
        })

    return safe_questions


# ============================================================
# 7. HOME ENDPOINT
# ============================================================

@app.get("/")
def home():

    return {
        "message": "CareerPulse AI API is running!",
        "version": "4.0",
        "features": [
            "Resume analysis",
            "Career role prediction",
            "Developer role matching",
            "Skill gap analysis",
            "Role-specific interview questions",
            "Technical MCQ assessment",
            "Assessment evaluation",
            "Subject-wise performance analysis"
        ]
    }


# ============================================================
# 8. AVAILABLE CAREER ROLES
# ============================================================

@app.get("/roles")
def get_roles():

    available_roles = list(JOB_ROLES.keys())

    return {
        "total_roles": len(available_roles),
        "available_roles": available_roles
    }


# ============================================================
# 9. RESUME ANALYSIS ENDPOINT
# ============================================================

@app.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    selected_role: str = Form(None)
):

    temp_path = None

    try:

        # STEP 1: VALIDATE FILE

        if not file.filename:

            raise HTTPException(
                status_code=400,
                detail="Please upload a resume file."
            )

        extension = Path(file.filename).suffix.lower()

        if extension not in ALLOWED_EXTENSIONS:

            raise HTTPException(
                status_code=400,
                detail="Only PDF and DOCX files are supported."
            )

        # STEP 2: READ FILE

        file_bytes = await file.read(MAX_FILE_SIZE + 1)

        if not file_bytes:

            raise HTTPException(
                status_code=400,
                detail="The uploaded resume is empty."
            )

        if len(file_bytes) > MAX_FILE_SIZE:

            raise HTTPException(
                status_code=413,
                detail="File size must not exceed 10 MB."
            )

        # STEP 3: SAVE TEMPORARILY

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=extension
        ) as temp_file:

            temp_file.write(file_bytes)
            temp_path = Path(temp_file.name)

        # STEP 4: EXTRACT RESUME TEXT

        resume_text = extract_resume_text(temp_path)

        if not resume_text or not resume_text.strip():

            raise HTTPException(
                status_code=400,
                detail=(
                    "No readable text found in the resume. "
                    "Please upload a text-based PDF or DOCX."
                )
            )

        # STEP 5: EXTRACT SKILLS

        skills = extract_skills(resume_text)

        if not skills:

            raise HTTPException(
                status_code=400,
                detail=(
                    "No recognised technical skills were found. "
                    "Please check the resume content."
                )
            )

        # STEP 6: PREDICT CAREER FAMILY

        predicted_career_family = predict_career_family(
            resume_text
        )

        # STEP 7: PREDICT CAREER ROLES

        all_role_scores = get_all_role_scores(
            resume_text
        )

        predicted_roles = predict_roles(
            resume_text,
            top_k=3
        )

        role_prediction_status = (
            "Top job roles predicted using the trained ML model."
            if predicted_roles
            else "No job-role predictions were generated."
        )

        # STEP 8: DEVELOPER ROLE MATCHING

        developer_role_matches = predict_developer_roles(
            resume_text
        )

        top_developer_roles = developer_role_matches[:5]

        developer_role_matching_status = (
            "Developer roles matched using resume skill and keyword evidence."
            if developer_role_matches
            else "Insufficient developer-role evidence found."
        )

        # STEP 9: VALIDATE SELECTED ROLE

        available_roles = list(JOB_ROLES.keys())

        if selected_role and selected_role not in available_roles:

            raise HTTPException(
                status_code=400,
                detail=f"Invalid job role: {selected_role}"
            )

        # STEP 10: ROLE-WISE ANALYSIS

        all_role_analysis = {}

        for role in available_roles:

            skill_gap = analyze_skill_gap(
                skills,
                role
            )

            role_questions = generate_interview_questions(
                candidate_skills=skills,
                job_role=role
            )

            all_role_analysis[role] = {
                "skill_gap_analysis": skill_gap,
                "interview_questions": role_questions
            }

        # STEP 11: SELECTED ROLE ANALYSIS

        selected_role_analysis = None

        if selected_role:

            selected_role_analysis = all_role_analysis[selected_role]

        # STEP 12: RESUME-BASED QUESTIONS

        resume_based_questions = generate_interview_questions(
            candidate_skills=skills,
            job_role=None
        )

        # STEP 13: RETURN RESULT

        return {
            "filename": file.filename,
            "resume_status": "Successfully analyzed",
            "predicted_career_family": predicted_career_family,
            "predicted_roles": predicted_roles,
            "all_role_scores": all_role_scores,
            "role_prediction_status": role_prediction_status,
            "developer_role_matches": developer_role_matches,
            "top_developer_roles": top_developer_roles,
            "developer_role_matching_status": (
                developer_role_matching_status
            ),
            "extracted_skills": skills,
            "total_roles_compared": len(available_roles),
            "all_role_analysis": all_role_analysis,
            "selected_role": selected_role,
            "selected_role_analysis": selected_role_analysis,
            "resume_based_interview_questions": resume_based_questions
        }

    except HTTPException:
        raise

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:

        print(f"Resume analysis error: {error}")

        raise HTTPException(
            status_code=500,
            detail="Resume analysis failed. Check the backend terminal."
        )

    finally:

        if temp_path and temp_path.exists():
            temp_path.unlink()

        await file.close()


# ============================================================
# 10. GENERATE ROLE-SPECIFIC ASSESSMENT QUESTIONS
# ============================================================

@app.post("/assessment/questions")
async def get_assessment_questions(request: Request):

    try:

        payload = await request.json()

        job_role, candidate_skills = validate_assessment_request(
            payload
        )

        # Generate questions using the assessment generator.

        questions = create_assessment_questions(
            candidate_skills,
            job_role
        )

        # Remove correct answers and explanations.

        safe_questions = create_public_questions(
            questions
        )

        return {
            "success": True,
            "job_role": job_role,
            "total_questions": len(safe_questions),
            "questions": safe_questions
        }

    except HTTPException:
        raise

    except Exception as error:

        print(f"Assessment generation error: {error}")

        raise HTTPException(
            status_code=500,
            detail="Unable to generate assessment questions."
        )


# ============================================================
# 11. EVALUATE SUBMITTED ASSESSMENT
# ============================================================

@app.post("/assessment/evaluate")
async def evaluate_assessment(request: Request):

    try:

        payload = await request.json()

        job_role, candidate_skills = validate_assessment_request(
            payload
        )

        answers = payload.get("answers", {})

        if not isinstance(answers, dict):

            raise HTTPException(
                status_code=400,
                detail="Answers must be provided as an object."
            )

        # Regenerate the same assessment for evaluation.
        # The generator must be deterministic for identical inputs.

        questions = create_assessment_questions(
            candidate_skills,
            job_role
        )

        score = 0

        question_review = []

        subject_scores = {}

        # STEP 1: EVALUATE EACH QUESTION

        for question in questions:

            question_id = question["id"]

            subject = question["subject"]

            selected_answer = answers.get(question_id)

            correct_answer = question["correctOptionIndex"]

            is_valid_answer = (
                isinstance(selected_answer, int)
                and not isinstance(selected_answer, bool)
                and 0 <= selected_answer < len(question["options"])
            )

            is_correct = (
                is_valid_answer
                and selected_answer == correct_answer
            )

            if is_correct:
                score += 1

            # SUBJECT-WISE PERFORMANCE

            if subject not in subject_scores:

                subject_scores[subject] = {
                    "correct": 0,
                    "total": 0
                }

            subject_scores[subject]["total"] += 1

            if is_correct:
                subject_scores[subject]["correct"] += 1

            # QUESTION REVIEW

            question_review.append({

                "id": question_id,

                "subject": subject,

                "skill": question["skill"],

                "question": question["question"],

                "options": question["options"],

                "selectedOptionIndex": (
                    selected_answer if is_valid_answer else None
                ),

                "correctOptionIndex": correct_answer,

                "isCorrect": is_correct,

                "explanation": question["explanation"]

            })

        # STEP 2: CALCULATE SCORE

        total_questions = len(questions)

        percentage = round(
            (score / total_questions) * 100,
            2
        )

        # STEP 3: SUBJECT-WISE PERCENTAGES

        for subject, result in subject_scores.items():

            result["percentage"] = round(
                (
                    result["correct"]
                    / result["total"]
                ) * 100,
                2
            )

        # STEP 4: RETURN ACTUAL RESULTS

        return {

            "success": True,

            "job_role": job_role,

            "total_questions": total_questions,

            "correct_answers": score,

            "incorrect_answers": total_questions - score,

            "score_percentage": percentage,

            "questionReview": question_review,

            "subjectScores": subject_scores

        }

    except HTTPException:
        raise

    except Exception as error:

        print(f"Assessment evaluation error: {error}")

        raise HTTPException(
            status_code=500,
            detail="Unable to evaluate the submitted assessment."
        )
