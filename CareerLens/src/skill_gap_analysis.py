
# Role-based skill requirements and skill gap analysis

JOB_ROLES = {
    "Data Scientist": {
        "core": [
            "Python", "SQL", "Statistics",
            "Machine Learning"
        ],
        "supporting": [
            "Pandas", "NumPy", "Data Visualization",
            "Scikit-learn", "TensorFlow"
        ]
    },

    "Data Analyst": {
        "core": [
            "SQL", "Excel", "Data Analysis"
        ],
        "supporting": [
            "Python", "Pandas", "NumPy",
            "Power BI", "Tableau", "Data Visualization"
        ]
    },

    "Machine Learning Engineer": {
        "core": [
            "Python", "Machine Learning",
            "Scikit-learn"
        ],
        "supporting": [
            "Deep Learning", "NumPy", "Pandas",
            "TensorFlow", "PyTorch", "Git",
            "Docker", "FastAPI"
        ]
    },

    "Python Developer": {
        "core": [
            "Python", "Data Structures",
            "Object Oriented Programming"
        ],
        "supporting": [
            "SQL", "Flask", "FastAPI",
            "Django", "Git", "GitHub"
        ]
    },

    "Java Developer": {
        "core": [
            "Java", "Object Oriented Programming",
            "Data Structures"
        ],
        "supporting": [
            "SQL", "Spring Boot", "Git",
            "MySQL", "REST API"
        ]
    },

    "Frontend Developer": {
        "core": [
            "HTML", "CSS", "JavaScript"
        ],
        "supporting": [
            "React", "Angular", "Vue.js",
            "TypeScript", "Git", "REST API"
        ]
    },

    "Web Developer": {
        "core": [
            "HTML", "CSS", "JavaScript"
        ],
        "supporting": [
            "React", "Node.js", "Python",
            "Flask", "Django", "Git", "REST API"
        ]
    },

    "Backend Developer": {
        "core": [
            "Python", "Java", "REST API"
        ],
        "supporting": [
            "FastAPI", "Flask", "Django",
            "Node.js", "SQL", "MongoDB",
            "PostgreSQL", "Docker", "Git"
        ]
    },

    "Game Developer": {
        "core": [
            "C#", "C++", "Unity",
            "Game Development"
        ],
        "supporting": [
            "Unreal Engine", "Blender",
            "Game Physics", "Git",
            "2D Game Development",
            "3D Game Development"
        ]
    },

    "Data Engineer": {
        "core": [
            "Python", "SQL", "ETL"
        ],
        "supporting": [
            "Apache Spark", "Hadoop",
            "Airflow", "Docker",
            "AWS", "Azure", "Git"
        ]
    },

    "DevOps Engineer": {
        "core": [
            "Linux", "Docker", "CI/CD"
        ],
        "supporting": [
            "Kubernetes", "AWS", "Azure",
            "Jenkins", "Terraform", "Git"
        ]
    },

    "Cloud Developer": {
        "core": [
            "AWS", "Azure", "Google Cloud"
        ],
        "supporting": [
            "Docker", "Kubernetes",
            "Linux", "Python", "Git"
        ]
    },

    "Computer Vision Developer": {
        "core": [
            "Python", "Computer Vision", "OpenCV"
        ],
        "supporting": [
            "Deep Learning", "PyTorch",
            "TensorFlow", "NumPy",
            "Machine Learning"
        ]
    },

    "NLP Developer": {
        "core": [
            "Python", "Natural Language Processing"
        ],
        "supporting": [
            "Machine Learning", "Deep Learning",
            "Transformers", "PyTorch",
            "TensorFlow", "Large Language Models"
        ]
    },

    "Cybersecurity Analyst": {
        "core": [
            "Cybersecurity", "Networking", "Linux"
        ],
        "supporting": [
            "Python", "SQL", "AWS",
            "Azure"
        ]
    }
}


# Alternative names for common skills
SKILL_ALIASES = {
    "scikit learn": "scikit-learn",
    "sklearn": "scikit-learn",
    "js": "javascript",
    "nodejs": "node.js",
    "reactjs": "react",
    "powerbi": "power bi",
    "ml": "machine learning",
    "ai": "artificial intelligence",
    "postgres": "postgresql",
    "oop": "object oriented programming",
    "object-oriented programming": "object oriented programming",
    "natural language processing (nlp)": "natural language processing",
    "opencv-python": "opencv"
}


LEARNING_RESOURCES = {
    "Python": ("Official Python Tutorial",
               "https://docs.python.org/3/tutorial/"),
    "SQL": ("SQLBolt", "https://sqlbolt.com/"),
    "Pandas": ("Pandas Getting Started",
               "https://pandas.pydata.org/docs/getting_started/"),
    "NumPy": ("NumPy Quickstart",
              "https://numpy.org/doc/stable/user/quickstart.html"),
    "Machine Learning": ("Google ML Crash Course",
                          "https://developers.google.com/machine-learning/crash-course"),
    "Statistics": ("Khan Academy Statistics",
                   "https://www.khanacademy.org/math/statistics-probability"),
    "Data Visualization": ("Matplotlib Tutorials",
                           "https://matplotlib.org/stable/tutorials/"),
    "Excel": ("Microsoft Excel Learning",
              "https://support.microsoft.com/en-us/excel"),
    "Power BI": ("Microsoft Learn Power BI",
                 "https://learn.microsoft.com/en-us/training/powerplatform/power-bi"),
    "Deep Learning": ("TensorFlow Tutorials",
                      "https://www.tensorflow.org/tutorials"),
    "Scikit-learn": ("Scikit-learn Tutorials",
                     "https://scikit-learn.org/stable/tutorial/index.html"),
    "TensorFlow": ("TensorFlow Tutorials",
                   "https://www.tensorflow.org/tutorials"),
    "PyTorch": ("PyTorch Tutorials",
                "https://pytorch.org/tutorials/"),
    "Git": ("Git Documentation", "https://git-scm.com/doc"),
    "GitHub": ("GitHub Skills", "https://skills.github.com/"),
    "Flask": ("Flask Tutorial",
              "https://flask.palletsprojects.com/en/stable/tutorial/"),
    "FastAPI": ("FastAPI Tutorial",
                "https://fastapi.tiangolo.com/tutorial/"),
    "HTML": ("MDN HTML Tutorial",
             "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"),
    "CSS": ("MDN CSS Tutorial",
            "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics"),
    "JavaScript": ("MDN JavaScript Guide",
                   "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"),
    "Java": ("Dev.java Learning",
             "https://dev.java/learn/"),
    "C#": ("Microsoft Learn C#",
           "https://learn.microsoft.com/en-us/dotnet/csharp/"),
    "C++": ("Learn C++", "https://www.learncpp.com/"),
    "Unity": ("Unity Learn", "https://learn.unity.com/"),
    "Unreal Engine": ("Unreal Engine Learning",
                      "https://dev.epicgames.com/community/learning"),
    "Blender": ("Blender Tutorials",
                "https://www.blender.org/support/tutorials/"),
    "React": ("React Documentation", "https://react.dev/learn"),
    "Node.js": ("Node.js Learn", "https://nodejs.org/en/learn"),
    "Django": ("Django Documentation",
               "https://docs.djangoproject.com/en/stable/"),
    "Docker": ("Docker Get Started",
               "https://docs.docker.com/get-started/"),
    "Kubernetes": ("Kubernetes Tutorials",
                   "https://kubernetes.io/docs/tutorials/"),
    "AWS": ("AWS Skill Builder",
            "https://skillbuilder.aws/"),
    "Azure": ("Microsoft Learn Azure",
              "https://learn.microsoft.com/en-us/training/azure/"),
    "Linux": ("Linux Journey", "https://linuxjourney.com/"),
    "Apache Spark": ("Apache Spark Documentation",
                     "https://spark.apache.org/docs/latest/"),
    "Hadoop": ("Apache Hadoop Documentation",
               "https://hadoop.apache.org/docs/"),
    "Airflow": ("Apache Airflow Tutorial",
                "https://airflow.apache.org/docs/"),
    "Tableau": ("Tableau Training",
                "https://www.tableau.com/learn/training"),
    "Computer Vision": ("OpenCV Tutorials",
                        "https://docs.opencv.org/4.x/d9/df8/tutorial_root.html"),
    "OpenCV": ("OpenCV Tutorials",
               "https://docs.opencv.org/4.x/d9/df8/tutorial_root.html"),
    "Natural Language Processing": ("Hugging Face NLP Course",
                                    "https://huggingface.co/learn/nlp-course/"),
    "Transformers": ("Hugging Face Transformers",
                     "https://huggingface.co/docs/transformers/index"),
    "Large Language Models": ("Hugging Face LLM Course",
                              "https://huggingface.co/learn/llm-course/"),
    "ETL": ("Microsoft Learn Data Integration",
            "https://learn.microsoft.com/en-us/azure/data-factory/"),
    "CI/CD": ("GitHub Actions Documentation",
              "https://docs.github.com/en/actions")
}


def normalize_skill(skill):
    """Normalize skill names and common abbreviations."""
    normalized = str(skill).strip().lower()

    return SKILL_ALIASES.get(normalized, normalized)


def analyze_skill_gap(candidate_skills, job_role):
    """
    Calculate role skill coverage.

    Core skills contribute 70% of the score.
    Supporting skills contribute 30%.

    This is a skill coverage score, not a hiring probability.
    """

    if job_role not in JOB_ROLES:
        raise ValueError(f"Unknown job role: {job_role}")

    profile = JOB_ROLES[job_role]
    core_skills = profile["core"]
    supporting_skills = profile["supporting"]

    candidate_skill_set = {
        normalize_skill(skill)
        for skill in candidate_skills
        if skill
    }

    matched_core = [
        skill for skill in core_skills
        if normalize_skill(skill) in candidate_skill_set
    ]

    missing_core = [
        skill for skill in core_skills
        if normalize_skill(skill) not in candidate_skill_set
    ]

    matched_supporting = [
        skill for skill in supporting_skills
        if normalize_skill(skill) in candidate_skill_set
    ]

    missing_supporting = [
        skill for skill in supporting_skills
        if normalize_skill(skill) not in candidate_skill_set
    ]

    core_score = (
        len(matched_core) / len(core_skills) * 70
        if core_skills else 0
    )

    supporting_score = (
        len(matched_supporting) / len(supporting_skills) * 30
        if supporting_skills else 0
    )

    match_percentage = core_score + supporting_score

    missing_skills = missing_core + missing_supporting

    learning_resources = []

    for skill in missing_skills:
        resource = LEARNING_RESOURCES.get(skill)

        if resource:
            learning_resources.append({
                "skill": skill,
                "title": resource[0],
                "url": resource[1]
            })

    return {
        "job_role": job_role,
        "matched_skills": matched_core + matched_supporting,
        "missing_skills": missing_skills,
        "core_skills_matched": matched_core,
        "core_skills_missing": missing_core,
        "supporting_skills_matched": matched_supporting,
        "supporting_skills_missing": missing_supporting,
        "match_percentage": round(match_percentage, 2),
        "score_type": "Weighted skill coverage, not hiring probability",
        "learning_resources": learning_resources
    }


if __name__ == "__main__":
    sample_skills = [
        "Python", "SQL", "Pandas", "NumPy",
        "Machine Learning", "Statistics",
        "Data Visualization", "sklearn"
    ]

    for role in ["Data Scientist", "Machine Learning Engineer",
                 "Java Developer"]:
        print("\n", "=" * 45)
        print("ROLE:", role)

        result = analyze_skill_gap(sample_skills, role)

        print("Matched:", result["matched_skills"])
        print("Missing:", result["missing_skills"])
        print("Core missing:", result["core_skills_missing"])
        print("Match:", result["match_percentage"], "%")
