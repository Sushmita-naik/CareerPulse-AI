
import re


# Each role has:
# signals: distinctive technologies or terms for that role
# supporting: additional skills that strengthen the match
#
# A role needs at least one distinctive signal and
# at least two total matched terms.

ROLE_PROFILES = {
    "Frontend Developer": {
        "signals": [
            "frontend", "front end", "react", "angular",
            "vue", "javascript", "typescript"
        ],
        "supporting": [
            "html", "css", "responsive design",
            "dom manipulation", "tailwind css", "bootstrap"
        ]
    },

    "Backend Developer": {
        "signals": [
            "backend", "back end", "django", "flask",
            "fastapi", "spring boot", "express.js"
        ],
        "supporting": [
            "rest api", "database integration", "authentication",
            "server side", "api development", "postgresql"
        ]
    },

    "Full Stack Developer": {
        "signals": [
            "full stack", "fullstack"
        ],
        "supporting": [
            "react", "angular", "vue", "node.js",
            "express.js", "django", "flask", "fastapi",
            "html", "css", "javascript", "typescript"
        ]
    },

    "Web Developer": {
        "signals": [
            "web development", "web developer", "website development"
        ],
        "supporting": [
            "html", "css", "javascript", "react",
            "responsive design", "php", "bootstrap"
        ]
    },

    "Python Developer": {
        "signals": [
            "python development", "python developer",
            "python scripting"
        ],
        "supporting": [
            "python", "django", "flask", "fastapi",
            "pytest", "automation", "pip", "virtual environment"
        ]
    },

    "Java Developer": {
        "signals": [
            "java development", "java developer", "spring boot"
        ],
        "supporting": [
            "java", "hibernate", "maven", "gradle",
            "junit", "spring framework"
        ]
    },

    "C++ Developer": {
        "signals": [
            "c++ development", "cpp developer", "c++"
        ],
        "supporting": [
            "stl", "templates", "memory management",
            "pointers", "object oriented programming"
        ]
    },

    "C# Developer": {
        "signals": [
            "c# development", "c# developer", "c sharp"
        ],
        "supporting": [
            "c#", ".net", "asp.net", "entity framework",
            "visual studio", "linq"
        ]
    },

    "JavaScript Developer": {
        "signals": [
            "javascript developer", "javascript development",
            "node.js", "nodejs"
        ],
        "supporting": [
            "javascript", "typescript", "react",
            "angular", "vue", "express.js"
        ]
    },

    "PHP Developer": {
        "signals": [
            "php developer", "php development", "laravel",
            "symfony"
        ],
        "supporting": [
            "php", "wordpress", "mysql", "composer"
        ]
    },

    "Go Developer": {
        "signals": [
            "golang", "go language", "go programming"
        ],
        "supporting": [
            "grpc", "gin framework", "goroutines",
            "microservices"
        ]
    },

    "Mobile App Developer": {
        "signals": [
            "mobile app development", "mobile development",
            "mobile application"
        ],
        "supporting": [
            "android", "ios", "flutter", "dart",
            "react native", "firebase"
        ]
    },

    "Android Developer": {
        "signals": [
            "android development", "android developer",
            "android studio"
        ],
        "supporting": [
            "kotlin", "java", "jetpack compose",
            "android sdk", "firebase"
        ]
    },

    "iOS Developer": {
        "signals": [
            "ios development", "ios developer",
            "swiftui", "xcode"
        ],
        "supporting": [
            "swift", "objective-c", "iphone app",
            "app store"
        ]
    },

    "Flutter Developer": {
        "signals": [
            "flutter developer", "flutter development", "flutter"
        ],
        "supporting": [
            "dart", "firebase", "cross platform",
            "widget development", "state management"
        ]
    },

    "React Native Developer": {
        "signals": [
            "react native", "expo"
        ],
        "supporting": [
            "javascript", "typescript", "mobile app",
            "firebase"
        ]
    },

    "Game Developer": {
        "signals": [
            "game development", "game developer",
            "gameplay programming"
        ],
        "supporting": [
            "unity", "unreal engine", "godot",
            "game physics", "collision detection",
            "2d game development", "3d game development"
        ]
    },

    "Unity Developer": {
        "signals": [
            "unity developer", "unity development"
        ],
        "supporting": [
            "unity", "c#", "gameplay programming",
            "game development", "game physics"
        ]
    },

    "Unreal Engine Developer": {
        "signals": [
            "unreal engine", "unreal developer"
        ],
        "supporting": [
            "blueprints", "c++", "gameplay programming",
            "game development"
        ]
    },

    "AI Developer": {
        "signals": [
            "artificial intelligence", "ai development",
            "ai developer"
        ],
        "supporting": [
            "machine learning", "deep learning",
            "python", "tensorflow", "pytorch",
            "scikit-learn"
        ]
    },

    "Machine Learning Engineer": {
        "signals": [
            "machine learning engineer", "machine learning",
            "model training", "model deployment"
        ],
        "supporting": [
            "python", "deep learning", "tensorflow",
            "pytorch", "scikit-learn", "mlops",
            "feature engineering"
        ]
    },

    "Data Engineer": {
        "signals": [
            "data engineering", "data engineer",
            "data pipelines", "etl"
        ],
        "supporting": [
            "apache spark", "airflow", "sql",
            "python", "data warehouse", "hadoop"
        ]
    },

    "Cloud Developer": {
        "signals": [
            "cloud development", "cloud developer",
            "cloud computing"
        ],
        "supporting": [
            "aws", "azure", "google cloud",
            "docker", "kubernetes", "serverless"
        ]
    },

    "DevOps Engineer": {
        "signals": [
            "devops", "ci/cd", "continuous integration",
            "continuous deployment"
        ],
        "supporting": [
            "docker", "kubernetes", "jenkins",
            "terraform", "linux", "github actions"
        ]
    },

    "Embedded Systems Developer": {
        "signals": [
            "embedded systems", "embedded c",
            "embedded development"
        ],
        "supporting": [
            "microcontrollers", "arduino", "raspberry pi",
            "firmware", "rtos"
        ]
    },

    "Firmware Developer": {
        "signals": [
            "firmware development", "firmware developer",
            "firmware"
        ],
        "supporting": [
            "embedded c", "microcontrollers",
            "rtos", "hardware programming"
        ]
    },

    "Cybersecurity Software Developer": {
        "signals": [
            "secure coding", "application security",
            "security software"
        ],
        "supporting": [
            "cybersecurity", "penetration testing",
            "network security", "owasp"
        ]
    },

    "Blockchain Developer": {
        "signals": [
            "blockchain developer", "blockchain development",
            "smart contracts", "solidity"
        ],
        "supporting": [
            "ethereum", "web3", "hardhat",
            "remix ide"
        ]
    },

    "Database Developer": {
        "signals": [
            "database development", "database developer",
            "database design", "stored procedures"
        ],
        "supporting": [
            "sql", "mysql", "postgresql",
            "oracle", "database optimization"
        ]
    },

    "Software Developer": {
        "signals": [
            "software development", "software engineering",
            "software developer"
        ],
        "supporting": [
            "data structures", "algorithms",
            "object oriented programming",
            "design patterns", "git"
        ]
    },

    "API Developer": {
        "signals": [
            "api development", "api developer",
            "rest api", "graphql"
        ],
        "supporting": [
            "fastapi", "django rest framework",
            "express.js", "microservices"
        ]
    },

    "AR/VR Developer": {
        "signals": [
            "augmented reality", "virtual reality",
            "ar development", "vr development",
            "mixed reality"
        ],
        "supporting": [
            "arcore", "arkit", "openxr",
            "oculus", "3d development"
        ]
    },

    "Robotics Software Developer": {
        "signals": [
            "robotics software", "robotics",
            "robot operating system", "ros2"
        ],
        "supporting": [
            "ros", "motion planning", "robot control",
            "computer vision", "sensor integration"
        ]
    },

    "Computer Vision Developer": {
        "signals": [
            "computer vision", "image processing",
            "opencv"
        ],
        "supporting": [
            "python", "deep learning", "pytorch",
            "tensorflow", "object detection"
        ]
    },

    "NLP Developer": {
        "signals": [
            "natural language processing",
            "nlp developer", "nlp"
        ],
        "supporting": [
            "transformers", "large language models",
            "python", "pytorch", "tensorflow",
            "text classification"
        ]
    },
}


def _contains_evidence(text, phrase):
    """Match a phrase without matching inside unrelated words."""
    phrase = phrase.lower().strip()

    if not phrase:
        return False

    pattern = r"(?<!\w)" + re.escape(phrase) + r"(?!\w)"
    return re.search(pattern, text, re.IGNORECASE) is not None


def get_developer_role_matches(resume_text, limit=15):
    """
    Match developer roles using distinctive and supporting evidence.

    match_score is a weighted evidence coverage score.
    It is NOT an ML probability, proficiency score,
    or hiring prediction.
    """

    if not isinstance(resume_text, str) or not resume_text.strip():
        return []

    if not isinstance(limit, int) or limit <= 0:
        return []

    text = resume_text.lower()
    results = []

    for role, profile in ROLE_PROFILES.items():

        signals = profile["signals"]
        supporting = profile["supporting"]

        matched_signals = [
            term for term in signals
            if _contains_evidence(text, term)
        ]

        matched_supporting = [
            term for term in supporting
            if _contains_evidence(text, term)
        ]

        matched = matched_signals + matched_supporting

        # A role must have at least one distinctive signal.
        if not matched_signals:
            continue

        # Avoid weak matches based on a single keyword.
        if len(matched) < 2:
            continue

        # Distinctive signals receive higher weight.
        total_weight = (len(signals) * 3) + len(supporting)

        earned_weight = (
            len(matched_signals) * 3
            + len(matched_supporting)
        )

        score = (earned_weight / total_weight) * 100

# Ignore very weak role matches.
        if score < 15:
            continue

        results.append({
            "job_role": role,
            "match_score": round(score, 2),
            "matched_evidence": matched,
            "evidence_count": len(matched),
            "strong_evidence": matched_signals,
            "score_type": "Weighted resume skill/evidence match"
        })

    results.sort(
        key=lambda item: (
            item["match_score"],
            item["evidence_count"]
        ),
        reverse=True
    )

    return results[:limit]


def predict_developer_roles(resume_text):
    """Return evidence-supported developer-role matches."""
    return get_developer_role_matches(resume_text)


if __name__ == "__main__":

    test_resumes = {
        "Java Developer Resume": """
        Java Developer with experience in Java, Spring Boot,
        Hibernate, Maven, REST API and MySQL.
        """,

        "Frontend Developer Resume": """
        Frontend Developer skilled in HTML, CSS, JavaScript,
        React, TypeScript and responsive design.
        """,

        "Machine Learning Resume": """
        Machine Learning Engineer with Python, machine learning,
        TensorFlow, PyTorch, model training and model deployment.
        """,

        "Game Developer Resume": """
        Game Developer using Unity, C#, gameplay programming
        and game physics.
        """,

        "Python Developer Resume": """
        Python Developer experienced in Python development,
        Django, FastAPI, pytest and automation.
        """,

        "Unrelated Resume": """
        Strong communication, teamwork, leadership,
        time management and presentation skills.
        """
    }

    for resume_name, resume_text in test_resumes.items():

        print("\n" + "=" * 55)
        print(resume_name)
        print("=" * 55)

        matches = predict_developer_roles(resume_text)

        if not matches:
            print("No sufficiently supported developer role found.")
            continue

        for item in matches[:5]:
            print(
                f"\n{item['job_role']}: "
                f"{item['match_score']}%"
            )
            print("Evidence:", item["matched_evidence"])
