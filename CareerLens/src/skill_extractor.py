
import re

SKILLS = [
    # Programming languages
    "Python",
    "Java",
    "C#",
    "C++",
    "C",
    "JavaScript",
    "TypeScript",
    "Go",
    "PHP",
    "Ruby",
    "Swift",
    "Kotlin",
    "Dart",

    # Game development
    "Unity",
    "Unreal Engine",
    "Godot",
    "Blender",
    "Game Development",
    "2D Game Development",
    "3D Game Development",
    "Game Physics",
    "Gameplay Programming",
    "Collision Detection",
    "Scene Management",

    # Data science and machine learning
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "SQL",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "TensorFlow",
    "PyTorch",
    "OpenCV",
    "Data Analysis",
    "Data Visualization",
    "Statistics",
    "Power BI",
    "Tableau",
    "Seaborn",
    "Apache Spark",
    "Hadoop",
    "Airflow",
    "ETL",

    # Web development
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "Django",
    "Flask",
    "FastAPI",
    "REST API",
    "Angular",
    "Vue.js",

    # Databases
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Oracle",
    "SQLite",

    # Cloud and DevOps
    "Docker",
    "Kubernetes",
    "AWS",
    "Azure",
    "Google Cloud",
    "Linux",
    "Jenkins",
    "Terraform",
    "CI/CD",

    # Tools and concepts
    "Visual Studio",
    "Git",
    "GitHub",
    "Figma",
    "Data Structures",
    "Algorithms",
    "Object Oriented Programming",
    "Cybersecurity",
    "Networking",
    "Microservices",
    "Computer Vision",
    "Natural Language Processing",
    "Transformers",
    "Large Language Models",
]


def extract_skills(resume_text):
    if not resume_text:
        return []

    found_skills = []
    normalized_text = resume_text.lower()

    for skill in SKILLS:
        if skill == "C":
          pattern = r"(?<!\w)C(?!\w|[+#])"
        else:
           pattern = r"(?<!\w)" + re.escape(skill.lower()) + r"(?!\w)"

        if re.search(pattern, normalized_text):
            found_skills.append(skill)

    return found_skills


if __name__ == "__main__":
    sample = """
    Python, Java, C++, React, Node.js, GitHub, Git,
    Machine Learning, Scikit-learn, FastAPI, SQL,
    TensorFlow, Docker, AWS and Data Structures.
    """

    print("Detected skills:")
    for skill in extract_skills(sample):
        print("-", skill)
