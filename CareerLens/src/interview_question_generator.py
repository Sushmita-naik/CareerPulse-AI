
# ============================================================
# CAREERPULSE AI
# ADVANCED ROLE-SPECIFIC TECHNICAL ASSESSMENT GENERATOR
# ============================================================
#
# Features:
# 1. Role-specific technical questions
# 2. Resume-skill-based questions
# 3. Python, Java, C, C++, JavaScript and C# code questions
# 4. DSA and problem-solving questions
# 5. SQL query and database questions
# 6. AI, ML, Data Science and Analytics
# 7. Web, Backend, Frontend and API development
# 8. Cloud, DevOps and Cybersecurity
# 9. Game Development, Computer Vision and NLP
# 10. Exactly 20 questions when sufficient questions exist
#
# IMPORTANT:
# correctOptionIndex is for backend evaluation only.
# Never send it to the frontend.
# ============================================================


# ------------------------------------------------------------
# 1. ROLE-SPECIFIC INTERVIEW QUESTIONS
# ------------------------------------------------------------

ROLE_QUESTIONS = {
    "Data Scientist": [
        "How would you design an end-to-end machine learning pipeline?",
        "How would you identify and prevent data leakage?",
        "How would you select features for a classification problem?",
        "How would you explain an ML model's predictions to a non-technical stakeholder?",
        "How would you handle an imbalanced classification dataset?",
        "How would you compare Logistic Regression, Random Forest and XGBoost?",
        "How would you validate a model when the dataset contains time-dependent observations?",
        "How would you investigate a model with high training accuracy but poor test accuracy?"
    ],

    "Data Analyst": [
        "How would you investigate a sudden decrease in monthly revenue?",
        "How would you validate the accuracy of a business dataset?",
        "How would you use SQL to identify customer retention patterns?",
        "How would you select appropriate visualizations for business metrics?",
        "How would you investigate duplicate and missing records?",
        "How would you design a dashboard for management?",
        "How would you explain an unexpected correlation in a dataset?",
        "How would you automate a recurring data analysis task?"
    ],

    "Machine Learning Engineer": [
        "How would you build a reproducible model training pipeline?",
        "How would you deploy a trained model through a REST API?",
        "How would you monitor model drift in production?",
        "How would you optimize model inference latency?",
        "How would you version datasets, models and experiments?",
        "How would you prevent training-serving skew?",
        "How would you design an automated model retraining workflow?",
        "How would you containerize and deploy an ML application?"
    ],

    "Python Developer": [
        "Explain Python's memory management and garbage collection.",
        "When would you use generators instead of lists?",
        "How do decorators work in Python?",
        "How would you design reusable Python modules?",
        "How would you handle concurrency in a Python application?",
        "Explain the difference between multiprocessing and multithreading.",
        "How would you test and debug a Python application?",
        "How would you optimize a slow Python function?"
    ],

    "Java Developer": [
        "Explain JVM memory areas and garbage collection.",
        "How does Java's HashMap work internally?",
        "Explain the contract between equals() and hashCode().",
        "When would you use an interface instead of an abstract class?",
        "How does multithreading work in Java?",
        "Explain checked and unchecked exceptions.",
        "How would you design a REST API using Spring Boot?",
        "How would you manage database transactions in Java?"
    ],

    "Frontend Developer": [
        "Explain the JavaScript event loop and asynchronous execution.",
        "How would you optimize React rendering performance?",
        "How do controlled and uncontrolled React components differ?",
        "How would you manage shared state in a React application?",
        "How would you implement accessible and responsive interfaces?",
        "How would you handle API errors in a frontend application?",
        "Explain event bubbling and event delegation.",
        "How would you prevent unnecessary component re-renders?"
    ],

    "Web Developer": [
        "Explain how a browser communicates with a web server.",
        "How would you design a secure authentication workflow?",
        "How do REST APIs differ from GraphQL APIs?",
        "How would you improve frontend loading performance?",
        "How would you handle form validation on client and server?",
        "Explain cookies, sessions and local storage.",
        "How would you protect a web application against common vulnerabilities?",
        "How would you design a responsive full-stack application?"
    ],

    "Backend Developer": [
        "How would you design a scalable REST API?",
        "How would you implement authentication and authorization?",
        "How would you investigate a slow database query?",
        "Explain database indexing and its trade-offs.",
        "How would you implement caching in a backend service?",
        "How would you handle concurrent requests?",
        "How would you design reliable error handling and logging?",
        "How would you prevent SQL injection?"
    ],

    "Game Developer": [
        "Explain the game loop and its major stages.",
        "How does collision detection work in a game engine?",
        "How would you optimize rendering performance?",
        "Explain the difference between Update and FixedUpdate in Unity.",
        "How would you implement object pooling?",
        "How would you design a basic pathfinding system?",
        "How would you manage physics interactions between game objects?",
        "How would you debug frame-rate drops?"
    ],

    "Data Engineer": [
        "How would you design a reliable ETL pipeline?",
        "How would you process datasets larger than available memory?",
        "Explain batch processing and stream processing.",
        "How would you handle schema changes in a data pipeline?",
        "How would you prevent duplicate records during ingestion?",
        "Explain partitioning and indexing in analytical databases.",
        "How would you monitor pipeline failures?",
        "How would you design an incremental data-loading process?"
    ],

    "DevOps Engineer": [
        "Explain a complete CI/CD pipeline.",
        "How do Docker containers differ from virtual machines?",
        "How would you troubleshoot a failed Kubernetes deployment?",
        "How would you manage secrets in a deployment pipeline?",
        "How would you implement application monitoring?",
        "Explain blue-green and rolling deployments.",
        "How would you automate infrastructure provisioning?",
        "How would you investigate a production outage?"
    ],

    "Cloud Developer": [
        "Explain IaaS, PaaS and SaaS with practical use cases.",
        "How would you design a highly available cloud application?",
        "How would you secure cloud storage?",
        "How would you manage cloud identity and access?",
        "How would you monitor cloud resource usage?",
        "Explain horizontal and vertical scaling.",
        "How would you design a serverless application?",
        "How would you reduce cloud infrastructure costs?"
    ],

    "Computer Vision Developer": [
        "Explain the stages of an image classification pipeline.",
        "How would you preprocess images before model training?",
        "How does convolution work in a CNN?",
        "How do object detection and image segmentation differ?",
        "How would you evaluate an object detection model?",
        "How would you handle class imbalance in image datasets?",
        "How would you improve inference speed for a vision model?",
        "How would you use OpenCV for image preprocessing?"
    ],

    "NLP Developer": [
        "Explain tokenization and subword tokenization.",
        "How do stemming and lemmatization differ?",
        "Explain attention mechanisms in transformer models.",
        "How would you prepare text for classification?",
        "How would you evaluate an NLP classification model?",
        "How would you handle out-of-vocabulary words?",
        "Explain embeddings and semantic similarity.",
        "How would you reduce bias in an NLP dataset?"
    ],

    "Cybersecurity Analyst": [
        "Explain the difference between authentication and authorization.",
        "How would you investigate suspicious network traffic?",
        "How does a SQL injection attack work?",
        "What steps would you take after detecting a security incident?",
        "Explain hashing, encryption and salting.",
        "How would you identify a phishing attempt?",
        "What is the principle of least privilege?",
        "How would you analyze authentication logs?"
    ]
}


# ------------------------------------------------------------
# 2. QUESTION CREATION HELPER
# ------------------------------------------------------------

def make_question(skill, question, options, answer, explanation,
                  question_type="technical"):
    return {
        "skill": skill,
        "question": question,
        "options": options,
        "correctOptionIndex": answer,
        "explanation": explanation,
        "type": question_type
    }


# ------------------------------------------------------------
# 3. PROGRAMMING AND CODE-OUTPUT QUESTIONS
# ------------------------------------------------------------

PROGRAMMING_QUESTIONS = {

    "Python": [
        make_question(
            "Python",
            "What is the output of this Python code?\n\n"
            "numbers = [1, 2, 3, 4]\n"
            "result = [x * x for x in numbers if x % 2 == 0]\n"
            "print(result)",
            ["[1, 4, 9, 16]", "[4, 16]", "[2, 4]", "[1, 9]"],
            1,
            "The condition selects 2 and 4, then squares them.",
            "code_output"
        ),
        make_question(
            "Python",
            "What is printed?\n\n"
            "a = [1, 2, 3]\n"
            "b = a\n"
            "b.append(4)\n"
            "print(a)",
            ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "Error"],
            1,
            "Both variables reference the same mutable list.",
            "code_output"
        ),
        make_question(
            "Python",
            "What is the output?\n\n"
            "def func(x=[]):\n"
            "    x.append(1)\n"
            "    return x\n\n"
            "print(func())\n"
            "print(func())",
            ["[1] then [1]", "[1] then [1, 1]", "[1, 1] then [1]", "Error"],
            1,
            "A mutable default argument is reused across function calls.",
            "code_output"
        ),
        make_question(
            "Python",
            "What does this expression return?\n\n"
            "list(dict.fromkeys([1, 2, 2, 3, 1]))",
            ["[1, 2, 2, 3, 1]", "[1, 2, 3]", "[3, 2, 1]", "Error"],
            1,
            "Dictionary keys preserve insertion order and remove duplicates.",
            "code_output"
        ),
        make_question(
            "Python",
            "What is the output?\n\n"
            "x = [10, 20, 30, 40]\n"
            "print(x[-2:])",
            ["[10, 20]", "[20, 30]", "[30, 40]", "[40]"],
            2,
            "Negative index -2 starts at the second-last element.",
            "code_output"
        ),
        make_question(
            "Python",
            "Which statement about Python generators is correct?",
            [
                "They always store every result in memory.",
                "They produce values lazily using yield.",
                "They cannot be iterated.",
                "They are used only for database queries."
            ],
            1,
            "Generators produce values on demand and can reduce memory usage.",
            "theory"
        ),
        make_question(
            "Python",
            "What is the output?\n\n"
            "print(bool([]), bool([0]), bool(''))",
            ["True True False", "False True False", "False False True", "True False True"],
            1,
            "Empty lists and empty strings are false; a non-empty list is true.",
            "code_output"
        )
    ],

    "Java": [
        make_question(
            "Java",
            "What is printed?\n\n"
            "int x = 5;\n"
            "System.out.println(x++ + ++x);",
            ["10", "11", "12", "13"],
            2,
            "Post-increment contributes 5, then pre-increment changes x to 7.",
            "code_output"
        ),
        make_question(
            "Java",
            "Which collection is generally appropriate for fast key-based lookup?",
            ["ArrayList", "HashMap", "LinkedList", "Stack"],
            1,
            "HashMap provides average constant-time key lookup.",
            "theory"
        ),
        make_question(
            "Java",
            "What is the purpose of the final keyword on a variable?",
            [
                "It makes the variable public.",
                "It prevents reassignment after initialization.",
                "It makes the variable static.",
                "It deletes the variable."
            ],
            1,
            "A final variable cannot be reassigned after initialization.",
            "theory"
        ),
        make_question(
            "Java",
            "Which method is the entry point of a standard Java application?",
            [
                "public void start()",
                "public static void main(String[] args)",
                "private static void run()",
                "public int main()"
            ],
            1,
            "The standard Java entry point is the main method shown.",
            "code"
        )
    ],

    "C": [
        make_question(
            "C",
            "What is printed?\n\n"
            "int a = 5;\n"
            "printf(\"%d\", a++);",
            ["4", "5", "6", "Compilation error"],
            1,
            "Post-increment returns the original value before incrementing.",
            "code_output"
        ),
        make_question(
            "C",
            "What does a pointer store?",
            [
                "A function's return value only",
                "The memory address of an object",
                "A file extension",
                "The size of an array only"
            ],
            1,
            "A pointer stores a memory address.",
            "theory"
        ),
        make_question(
            "C",
            "Which function dynamically allocates memory in C?",
            ["printf()", "scanf()", "malloc()", "strlen()"],
            2,
            "malloc() allocates a requested number of bytes dynamically.",
            "code"
        )
    ],

    "C++": [
        make_question(
            "C++",
            "What is printed?\n\n"
            "int x = 5;\n"
            "cout << ++x;",
            ["4", "5", "6", "Error"],
            2,
            "Pre-increment increases x before printing.",
            "code_output"
        ),
        make_question(
            "C++",
            "Which STL container provides average constant-time lookup by key?",
            ["vector", "map", "unordered_map", "queue"],
            2,
            "unordered_map uses hashing for average constant-time lookup.",
            "theory"
        ),
        make_question(
            "C++",
            "What is the main purpose of a virtual function?",
            [
                "Compile-time constant creation",
                "Runtime polymorphism",
                "Memory allocation",
                "File handling"
            ],
            1,
            "Virtual functions enable dynamic dispatch through base-class references or pointers.",
            "theory"
        )
    ],

    "JavaScript": [
        make_question(
            "JavaScript",
            "What is printed?\n\n"
            "console.log(typeof null);",
            ["null", "undefined", "object", "number"],
            2,
            "In JavaScript, typeof null historically returns object.",
            "code_output"
        ),
        make_question(
            "JavaScript",
            "What is the output?\n\n"
            "console.log(2 + '2');",
            ["4", "22", "NaN", "Error"],
            1,
            "The number is converted to a string during concatenation.",
            "code_output"
        ),
        make_question(
            "JavaScript",
            "Which method creates a new array by transforming each element?",
            ["filter()", "map()", "reduceRight() only", "push()"],
            1,
            "map() transforms each array element into a new array.",
            "code"
        ),
        make_question(
            "JavaScript",
            "What does Promise.all() do?",
            [
                "Runs promises sequentially only.",
                "Waits for all promises to fulfill or one to reject.",
                "Cancels every promise.",
                "Converts promises into callbacks."
            ],
            1,
            "Promise.all resolves when all input promises fulfill and rejects if one rejects.",
            "theory"
        )
    ],

    "C#": [
        make_question(
            "C#",
            "Which keyword is used to define an asynchronous method in C#?",
            ["async", "awaitable", "thread", "parallel"],
            0,
            "The async keyword marks a method as asynchronous.",
            "code"
        ),
        make_question(
            "C#",
            "Which collection stores unique elements?",
            ["List<T>", "HashSet<T>", "Queue<T>", "Stack<T>"],
            1,
            "HashSet<T> stores unique values.",
            "theory"
        )
    ]
}


# ------------------------------------------------------------
# 4. DATA STRUCTURES AND ALGORITHMS
# ------------------------------------------------------------

DSA_QUESTIONS = [
    make_question(
        "DSA",
        "What is the time complexity of binary search on a sorted array?",
        ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
        1,
        "Binary search halves the search space at each step.",
        "complexity"
    ),
    make_question(
        "DSA",
        "What is the output of this Python code?\n\n"
        "arr = [4, 1, 3, 2]\n"
        "arr.sort()\n"
        "print(arr[-2])",
        ["1", "2", "3", "4"],
        2,
        "After sorting, the array is [1, 2, 3, 4]. The second-last value is 3.",
        "code_output"
    ),
    make_question(
        "DSA",
        "Which data structure is most suitable for implementing a FIFO queue?",
        ["Stack", "Queue", "Tree", "Heap"],
        1,
        "A queue follows First In, First Out.",
        "theory"
    ),
    make_question(
        "DSA",
        "Which data structure is commonly used for depth-first search?",
        ["Queue", "Stack", "Hash table only", "Priority queue only"],
        1,
        "DFS uses a stack, either explicitly or through recursion.",
        "theory"
    ),
    make_question(
        "DSA",
        "What is the average time complexity of searching in a hash table?",
        ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
        2,
        "Hash table lookup is average O(1), assuming a good hash distribution.",
        "complexity"
    ),
    make_question(
        "DSA",
        "Which sorting algorithm guarantees O(n log n) worst-case time?",
        ["Bubble sort", "Insertion sort", "Merge sort", "Selection sort"],
        2,
        "Merge sort has O(n log n) time complexity in the worst case.",
        "theory"
    ),
    make_question(
        "DSA",
        "What is the output?\n\n"
        "def f(n):\n"
        "    if n == 0:\n"
        "        return 1\n"
        "    return n * f(n - 1)\n\n"
        "print(f(4))",
        ["10", "16", "24", "120"],
        2,
        "The recursive function calculates 4 factorial, which is 24.",
        "code_output"
    ),
    make_question(
        "DSA",
        "Which traversal of a binary search tree produces values in sorted order?",
        ["Preorder", "Postorder", "Inorder", "Level order"],
        2,
        "Inorder traversal visits left subtree, root and right subtree.",
        "theory"
    ),
    make_question(
        "DSA",
        "What is the space complexity of an iterative binary search?",
        ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        0,
        "Iterative binary search uses a constant number of extra variables.",
        "complexity"
    ),
    make_question(
        "DSA",
        "Which algorithm finds shortest paths from a source in a graph with non-negative edge weights?",
        ["DFS", "Dijkstra's algorithm", "Bubble sort", "Binary search"],
        1,
        "Dijkstra's algorithm finds shortest paths when edge weights are non-negative.",
        "theory"
    )
]


# ------------------------------------------------------------
# 5. SQL AND DATABASE QUESTIONS
# ------------------------------------------------------------

SQL_QUESTIONS = [
    make_question(
        "SQL",
        "Given Employees(id, name, salary), which query finds the second-highest "
        "distinct salary?",
        [
            "SELECT MAX(salary) FROM Employees;",
            "SELECT MAX(salary) FROM Employees WHERE salary < "
            "(SELECT MAX(salary) FROM Employees);",
            "SELECT MIN(salary) FROM Employees;",
            "SELECT salary FROM Employees ORDER BY salary LIMIT 1;"
        ],
        1,
        "The subquery finds the highest salary; the outer query finds the highest "
        "salary below it.",
        "sql_query"
    ),
    make_question(
        "SQL",
        "Which clause filters groups after aggregate calculations?",
        ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
        1,
        "HAVING filters grouped results after aggregation.",
        "theory"
    ),
    make_question(
        "SQL",
        "What does this query return?\n\n"
        "SELECT department, COUNT(*)\n"
        "FROM Employees\n"
        "GROUP BY department;",
        [
            "One row per employee",
            "Employee count for each department",
            "Only departments with one employee",
            "The highest salary in each department"
        ],
        1,
        "GROUP BY department creates one group per department and COUNT counts rows.",
        "sql_output"
    ),
    make_question(
        "SQL",
        "Which join returns all rows from the left table and matching rows from the right table?",
        ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
        1,
        "LEFT JOIN preserves every row from the left table.",
        "theory"
    ),
    make_question(
        "SQL",
        "Which window function assigns a unique sequential number to rows within a partition?",
        ["COUNT()", "ROW_NUMBER()", "SUM()", "AVG()"],
        1,
        "ROW_NUMBER() assigns a sequential row number within each partition.",
        "theory"
    ),
    make_question(
        "SQL",
        "What is the purpose of a database index?",
        [
            "To always reduce storage size",
            "To improve data retrieval speed",
            "To remove duplicate tables",
            "To encrypt every database column"
        ],
        1,
        "Indexes can speed up searches, although they require storage and maintenance.",
        "theory"
    ),
    make_question(
        "SQL",
        "Which query identifies duplicate email addresses?",
        [
            "SELECT email FROM Users;",
            "SELECT email FROM Users GROUP BY email HAVING COUNT(*) > 1;",
            "SELECT DISTINCT email FROM Users;",
            "DELETE FROM Users WHERE email IS NULL;"
        ],
        1,
        "GROUP BY and HAVING COUNT(*) > 1 identify repeated email values.",
        "sql_query"
    ),
    make_question(
        "SQL",
        "What does this query return?\n\n"
        "SELECT COALESCE(NULL, 10, 20);",
        ["NULL", "10", "20", "Error"],
        1,
        "COALESCE returns the first non-NULL argument.",
        "sql_output"
    ),
    make_question(
        "SQL",
        "Which ACID property ensures a transaction is completed entirely or not at all?",
        ["Consistency", "Isolation", "Atomicity", "Durability"],
        2,
        "Atomicity ensures all-or-nothing transaction execution.",
        "theory"
    ),
    make_question(
        "SQL",
        "Which SQL command permanently removes a table definition and its data?",
        ["DELETE", "UPDATE", "DROP", "SELECT"],
        2,
        "DROP removes the table itself from the database.",
        "theory"
    )
]


# ------------------------------------------------------------
# 6. DATA SCIENCE, MACHINE LEARNING AND STATISTICS
# ------------------------------------------------------------

ML_QUESTIONS = [
    make_question(
        "Machine Learning",
        "A model has 99% training accuracy and 65% test accuracy. What is the most likely issue?",
        ["Underfitting", "Overfitting", "Perfect generalization", "Data normalization"],
        1,
        "A large training-test performance gap commonly indicates overfitting.",
        "scenario"
    ),
    make_question(
        "Machine Learning",
        "Which technique helps prevent data leakage when scaling features?",
        [
            "Fit the scaler on the entire dataset before splitting.",
            "Fit the scaler only on training data and transform test data.",
            "Scale only the target labels.",
            "Remove the test dataset."
        ],
        1,
        "Preprocessing parameters must be learned from training data only.",
        "scenario"
    ),
    make_question(
        "Machine Learning",
        "Which metric is especially useful when false negatives are costly?",
        ["Recall", "Specificity only", "R-squared", "Mean squared error"],
        0,
        "Recall measures the proportion of actual positive cases correctly identified.",
        "theory"
    ),
    make_question(
        "Machine Learning",
        "What is the purpose of regularization?",
        [
            "Increase model complexity without limits",
            "Penalize excessive model complexity",
            "Remove all training examples",
            "Replace model evaluation"
        ],
        1,
        "Regularization discourages overly complex models and can reduce overfitting.",
        "theory"
    ),
    make_question(
        "Machine Learning",
        "Which algorithm is commonly used for clustering?",
        ["K-Means", "Linear Regression", "Logistic Regression", "Naive Bayes"],
        0,
        "K-Means is an unsupervised clustering algorithm.",
        "theory"
    ),
    make_question(
        "Machine Learning",
        "What is the purpose of a validation dataset?",
        [
            "To tune model choices and hyperparameters",
            "To replace all training data",
            "To guarantee 100% accuracy",
            "To store source code"
        ],
        0,
        "Validation data helps select models and tune hyperparameters.",
        "theory"
    ),
    make_question(
        "Statistics",
        "For a highly right-skewed distribution, which measure is usually more robust as a measure of central tendency?",
        ["Mean", "Median", "Range", "Variance"],
        1,
        "The median is less sensitive to extreme values.",
        "theory"
    ),
    make_question(
        "Statistics",
        "What does a p-value represent in hypothesis testing?",
        [
            "The probability that the null hypothesis is true",
            "The probability of observing results at least as extreme as the data, assuming the null hypothesis",
            "The model's accuracy",
            "The size of the sample"
        ],
        1,
        "A p-value is calculated under the assumption that the null hypothesis is true.",
        "theory"
    ),
    make_question(
        "Statistics",
        "What does a high variance in a dataset indicate?",
        [
            "Observations are tightly clustered",
            "Observations are widely spread around the mean",
            "Every observation is identical",
            "There are no numerical values"
        ],
        1,
        "Variance measures the average squared deviation from the mean.",
        "theory"
    ),
    make_question(
        "Machine Learning",
        "Which method is appropriate for evaluating a regression model?",
        ["F1-score", "Mean Absolute Error", "Confusion matrix", "Precision"],
        1,
        "Mean Absolute Error measures average absolute prediction error in regression.",
        "theory"
    )
]


# ------------------------------------------------------------
# 7. PANDAS AND NUMPY QUESTIONS
# ------------------------------------------------------------

DATA_LIBRARY_QUESTIONS = {
    "Pandas": [
        make_question(
            "Pandas",
            "What is the output of this code?\n\n"
            "import pandas as pd\n"
            "s = pd.Series([10, 20, 30])\n"
            "print(s.mean())",
            ["10", "20", "30", "20.0"],
            3,
            "The mean of 10, 20 and 30 is 20.0.",
            "code_output"
        ),
        make_question(
            "Pandas",
            "Which method identifies missing values in a DataFrame?",
            ["drop_duplicates()", "isnull()", "sort_values()", "reset_index()"],
            1,
            "isnull() returns a Boolean result indicating missing values.",
            "code"
        ),
        make_question(
            "Pandas",
            "What does groupby() commonly allow you to do?",
            [
                "Group records and perform aggregate operations",
                "Delete every missing value",
                "Convert Python into SQL",
                "Create a neural network"
            ],
            0,
            "groupby() supports split-apply-combine operations.",
            "theory"
        ),
        make_question(
            "Pandas",
            "Which operation removes duplicate rows?",
            ["df.drop_duplicates()", "df.remove_null()", "df.delete_all()", "df.unique_rows()"],
            0,
            "drop_duplicates() removes duplicate rows.",
            "code"
        )
    ],

    "NumPy": [
        make_question(
            "NumPy",
            "What is the output?\n\n"
            "import numpy as np\n"
            "a = np.array([1, 2, 3])\n"
            "print(a * 2)",
            ["[1, 2, 3, 2]", "[2, 4, 6]", "[1, 4, 9]", "Error"],
            1,
            "NumPy performs element-wise multiplication.",
            "code_output"
        ),
        make_question(
            "NumPy",
            "What is broadcasting in NumPy?",
            [
                "Automatically aligning compatible array shapes for operations",
                "Sending arrays over a network",
                "Converting arrays into strings",
                "Sorting every array"
            ],
            0,
            "Broadcasting allows operations on arrays with compatible shapes.",
            "theory"
        ),
        make_question(
            "NumPy",
            "Which attribute gives the dimensions of a NumPy array?",
            ["size", "shape", "dtype", "item"],
            1,
            "The shape attribute gives the size of each array dimension.",
            "code"
        )
    ]
}


# ------------------------------------------------------------
# 8. WEB, BACKEND AND FRONTEND QUESTIONS
# ------------------------------------------------------------

WEB_QUESTIONS = {
    "HTML": [
        make_question(
            "HTML",
            "Which element is semantically appropriate for a website's main navigation?",
            ["<div>", "<nav>", "<span>", "<b>"],
            1,
            "The nav element represents a section of navigation links.",
            "theory"
        ),
        make_question(
            "HTML",
            "Which attribute associates a label with a form control?",
            ["src", "for", "href", "target"],
            1,
            "The label's for attribute references the control's id.",
            "theory"
        )
    ],

    "CSS": [
        make_question(
            "CSS",
            "Which layout system is designed for two-dimensional row and column layouts?",
            ["Float", "Flexbox", "CSS Grid", "Inline-block"],
            2,
            "CSS Grid supports two-dimensional layouts.",
            "theory"
        ),
        make_question(
            "CSS",
            "Which CSS property controls the space inside an element's border?",
            ["margin", "padding", "outline", "gap only"],
            1,
            "Padding is the space between content and border.",
            "theory"
        )
    ],

    "React": [
        make_question(
            "React",
            "What is the purpose of the useEffect hook?",
            [
                "Manage side effects in function components",
                "Create CSS files",
                "Define database tables",
                "Compile JSX into SQL"
            ],
            0,
            "useEffect is used for side effects such as data fetching and subscriptions.",
            "theory"
        ),
        make_question(
            "React",
            "What happens when a React component's state changes?",
            [
                "The component may re-render.",
                "The browser closes.",
                "The database is automatically deleted.",
                "The component becomes a class."
            ],
            0,
            "A state update schedules a re-render when React processes the update.",
            "theory"
        )
    ],

    "FastAPI": [
        make_question(
            "FastAPI",
            "Which decorator defines a POST endpoint?",
            ["@app.get()", "@app.post()", "@app.read()", "@app.fetch()"],
            1,
            "@app.post() registers a POST route.",
            "code"
        ),
        make_question(
            "FastAPI",
            "What is Pydantic commonly used for in FastAPI?",
            [
                "Data validation and serialization",
                "Image rendering",
                "Database server hosting",
                "CSS styling"
            ],
            0,
            "Pydantic models validate and serialize structured data.",
            "theory"
        )
    ],

    "Node.js": [
        make_question(
            "Node.js",
            "What is the Node.js event loop responsible for?",
            [
                "Managing asynchronous callbacks and tasks",
                "Compiling CSS",
                "Creating HTML tags",
                "Managing SQL table indexes"
            ],
            0,
            "The event loop coordinates asynchronous operations and callbacks.",
            "theory"
        )
    ],

    "Django": [
        make_question(
            "Django",
            "What does ORM stand for?",
            [
                "Object Relational Mapping",
                "Online Request Management",
                "Object Runtime Method",
                "Operational Resource Model"
            ],
            0,
            "ORM maps application objects to relational database records.",
            "theory"
        )
    ]
}


# ------------------------------------------------------------
# 9. CLOUD, DEVOPS AND SECURITY
# ------------------------------------------------------------

INFRA_QUESTIONS = {
    "Docker": [
        make_question(
            "Docker",
            "Which command builds a Docker image from a Dockerfile?",
            ["docker run", "docker build", "docker ps", "docker stop"],
            1,
            "docker build creates an image from a Dockerfile and build context.",
            "code"
        ),
        make_question(
            "Docker",
            "What is the difference between an image and a container?",
            [
                "An image is a template; a container is a running or stopped instance.",
                "They are always identical.",
                "A container is a source-code editor.",
                "An image is a network connection."
            ],
            0,
            "Containers are created from images.",
            "theory"
        )
    ],

    "Git": [
        make_question(
            "Git",
            "Which command creates a new commit from staged changes?",
            ["git push", "git commit", "git fetch", "git status"],
            1,
            "git commit records staged changes in the local repository history.",
            "code"
        ),
        make_question(
            "Git",
            "What is a merge conflict?",
            [
                "An issue when Git cannot automatically reconcile competing changes",
                "A deleted Git installation",
                "A successful push",
                "A database connection"
            ],
            0,
            "A merge conflict requires manual resolution of incompatible changes.",
            "theory"
        )
    ],

    "Cybersecurity": [
        make_question(
            "Cybersecurity",
            "Which practice helps defend against SQL injection?",
            [
                "Building SQL queries through unsafe string concatenation",
                "Using parameterized queries",
                "Disabling database validation",
                "Giving every user administrator access"
            ],
            1,
            "Parameterized queries separate SQL code from user-supplied data.",
            "security"
        ),
        make_question(
            "Cybersecurity",
            "What is the primary purpose of hashing passwords?",
            [
                "Store passwords in a non-reversible derived form",
                "Make passwords publicly readable",
                "Increase network bandwidth",
                "Replace all authentication"
            ],
            0,
            "Passwords should be stored using a suitable password-hashing algorithm.",
            "theory"
        )
    ],

    "Cloud Computing": [
        make_question(
            "Cloud Computing",
            "Which cloud model provides a managed platform for application development?",
            ["IaaS", "PaaS", "On-premises only", "Local file system"],
            1,
            "PaaS provides a managed platform for building and deploying applications.",
            "theory"
        )
    ],

    "Kubernetes": [
        make_question(
            "Kubernetes",
            "What is the primary purpose of a Kubernetes Pod?",
            [
                "The smallest deployable unit that can contain one or more containers",
                "A physical hard drive",
                "A programming language",
                "A database query"
            ],
            0,
            "A Pod is Kubernetes' smallest deployable compute unit.",
            "theory"
        )
    ]
}


# ------------------------------------------------------------
# 10. COMPUTER VISION AND NLP
# ------------------------------------------------------------

AI_SPECIALIZATION_QUESTIONS = {
    "Computer Vision": [
        make_question(
            "Computer Vision",
            "What is the main purpose of convolutional layers in a CNN?",
            [
                "Extract spatial features using learnable filters",
                "Store database records",
                "Sort image filenames",
                "Convert all images into text"
            ],
            0,
            "Convolutional layers learn spatial patterns such as edges and textures.",
            "theory"
        ),
        make_question(
            "Computer Vision",
            "Which metric is commonly used to compare predicted and ground-truth bounding boxes?",
            ["IoU", "BLEU", "ROUGE", "R-squared"],
            0,
            "Intersection over Union measures overlap between bounding boxes.",
            "theory"
        )
    ],

    "OpenCV": [
        make_question(
            "OpenCV",
            "Which OpenCV function reads an image from a file?",
            ["cv2.imread()", "cv2.readfile()", "cv2.open()", "cv2.load_image()"],
            0,
            "cv2.imread() reads an image into a NumPy array.",
            "code"
        )
    ],

    "Natural Language Processing": [
        make_question(
            "Natural Language Processing",
            "What is the purpose of word embeddings?",
            [
                "Represent words as dense numerical vectors",
                "Compress video files",
                "Create relational database keys",
                "Sort programming statements"
            ],
            0,
            "Embeddings represent semantic and syntactic information in vector form.",
            "theory"
        ),
        make_question(
            "Natural Language Processing",
            "What does attention allow a transformer model to do?",
            [
                "Weight relationships between tokens when computing representations",
                "Remove every token",
                "Execute SQL queries",
                "Compile Python code"
            ],
            0,
            "Attention allows the model to incorporate information from relevant tokens.",
            "theory"
        )
    ]
}


# ------------------------------------------------------------
# 11. ROLE TO RELEVANT SKILLS
# ------------------------------------------------------------

ROLE_RELEVANT_SKILLS = {
    "Data Scientist": [
        "Python", "SQL", "Pandas", "NumPy", "Machine Learning",
        "Statistics", "Data Analysis", "Data Visualization",
        "Scikit-learn", "TensorFlow", "PyTorch"
    ],
    "Data Analyst": [
        "Python", "SQL", "Pandas", "NumPy", "Data Analysis",
        "Data Visualization", "Statistics", "Excel", "Power BI"
    ],
    "Machine Learning Engineer": [
        "Python", "Machine Learning", "Deep Learning", "NumPy",
        "Pandas", "Scikit-learn", "TensorFlow", "PyTorch",
        "FastAPI", "Docker", "SQL"
    ],
    "Python Developer": [
        "Python", "SQL", "FastAPI", "Flask", "Django", "Git"
    ],
    "Java Developer": [
        "Java", "SQL", "Git", "Spring Boot", "DSA"
    ],
    "Frontend Developer": [
        "HTML", "CSS", "JavaScript", "React"
    ],
    "Web Developer": [
        "HTML", "CSS", "JavaScript", "React", "Node.js",
        "Python", "FastAPI", "SQL"
    ],
    "Backend Developer": [
        "Python", "Java", "SQL", "FastAPI", "Flask",
        "Django", "Node.js", "Docker", "Git"
    ],
    "Game Developer": [
        "C#", "C++", "Unity", "Blender", "DSA"
    ],
    "Data Engineer": [
        "Python", "SQL", "Apache Spark", "Hadoop",
        "Pandas", "Docker"
    ],
    "DevOps Engineer": [
        "Linux", "Docker", "Kubernetes", "Git",
        "Cloud Computing", "AWS", "Azure"
    ],
    "Cloud Developer": [
        "AWS", "Azure", "Docker", "Kubernetes",
        "Linux", "Python"
    ],
    "Computer Vision Developer": [
        "Python", "OpenCV", "PyTorch", "TensorFlow",
        "Machine Learning", "Computer Vision", "NumPy"
    ],
    "NLP Developer": [
        "Python", "Machine Learning", "PyTorch",
        "TensorFlow", "Natural Language Processing"
    ],
    "Cybersecurity Analyst": [
        "Python", "SQL", "Linux", "Networking",
        "Cybersecurity", "Git"
    ]
}


# ------------------------------------------------------------
# 12. SKILL QUESTION BANK
# ------------------------------------------------------------

SKILL_QUESTIONS = {
    "Python": PROGRAMMING_QUESTIONS["Python"],
    "Java": PROGRAMMING_QUESTIONS["Java"],
    "C": PROGRAMMING_QUESTIONS["C"],
    "C++": PROGRAMMING_QUESTIONS["C++"],
    "JavaScript": PROGRAMMING_QUESTIONS["JavaScript"],
    "C#": PROGRAMMING_QUESTIONS["C#"],
    "SQL": SQL_QUESTIONS,
    "DSA": DSA_QUESTIONS,
    "Machine Learning": ML_QUESTIONS,
    "Statistics": ML_QUESTIONS,
    "Pandas": DATA_LIBRARY_QUESTIONS["Pandas"],
    "NumPy": DATA_LIBRARY_QUESTIONS["NumPy"],
    "HTML": WEB_QUESTIONS["HTML"],
    "CSS": WEB_QUESTIONS["CSS"],
    "React": WEB_QUESTIONS["React"],
    "FastAPI": WEB_QUESTIONS["FastAPI"],
    "Node.js": WEB_QUESTIONS["Node.js"],
    "Django": WEB_QUESTIONS["Django"],
    "Docker": INFRA_QUESTIONS["Docker"],
    "Git": INFRA_QUESTIONS["Git"],
    "Cybersecurity": INFRA_QUESTIONS["Cybersecurity"],
    "Cloud Computing": INFRA_QUESTIONS["Cloud Computing"],
    "Kubernetes": INFRA_QUESTIONS["Kubernetes"],
    "Computer Vision": AI_SPECIALIZATION_QUESTIONS["Computer Vision"],
    "OpenCV": AI_SPECIALIZATION_QUESTIONS["OpenCV"],
    "Natural Language Processing": AI_SPECIALIZATION_QUESTIONS[
        "Natural Language Processing"
    ]
}


# ------------------------------------------------------------
# 13. ROLE-SPECIFIC QUESTION COLLECTIONS
# ------------------------------------------------------------

ROLE_QUESTION_BANK = {
    "Data Scientist": (
        ML_QUESTIONS + SQL_QUESTIONS + DSA_QUESTIONS
        + PROGRAMMING_QUESTIONS["Python"]
    ),

    "Data Analyst": (
        SQL_QUESTIONS + DATA_LIBRARY_QUESTIONS["Pandas"]
        + DATA_LIBRARY_QUESTIONS["NumPy"]
        + ML_QUESTIONS
    ),

    "Machine Learning Engineer": (
        ML_QUESTIONS + PROGRAMMING_QUESTIONS["Python"]
        + DSA_QUESTIONS + SQL_QUESTIONS
    ),

    "Python Developer": (
        PROGRAMMING_QUESTIONS["Python"] + DSA_QUESTIONS
        + SQL_QUESTIONS
    ),

    "Java Developer": (
        PROGRAMMING_QUESTIONS["Java"] + DSA_QUESTIONS
        + SQL_QUESTIONS
    ),

    "Frontend Developer": (
        WEB_QUESTIONS["HTML"] + WEB_QUESTIONS["CSS"]
        + WEB_QUESTIONS["React"]
        + PROGRAMMING_QUESTIONS["JavaScript"]
    ),

    "Web Developer": (
        WEB_QUESTIONS["HTML"] + WEB_QUESTIONS["CSS"]
        + WEB_QUESTIONS["React"]
        + WEB_QUESTIONS["Node.js"]
        + SQL_QUESTIONS
    ),

    "Backend Developer": (
        WEB_QUESTIONS["FastAPI"] + WEB_QUESTIONS["Django"]
        + SQL_QUESTIONS + PROGRAMMING_QUESTIONS["Python"]
        + DSA_QUESTIONS
    ),

    "Game Developer": (
        PROGRAMMING_QUESTIONS["C#"] + PROGRAMMING_QUESTIONS["C++"]
        + DSA_QUESTIONS
    ),

    "Data Engineer": (
        SQL_QUESTIONS + PROGRAMMING_QUESTIONS["Python"]
        + DATA_LIBRARY_QUESTIONS["Pandas"] + DSA_QUESTIONS
    ),

    "DevOps Engineer": (
        INFRA_QUESTIONS["Docker"] + INFRA_QUESTIONS["Kubernetes"]
        + INFRA_QUESTIONS["Git"] + INFRA_QUESTIONS["Cloud Computing"]
    ),

    "Cloud Developer": (
        INFRA_QUESTIONS["Cloud Computing"] + INFRA_QUESTIONS["Docker"]
        + INFRA_QUESTIONS["Kubernetes"] + PROGRAMMING_QUESTIONS["Python"]
    ),

    "Computer Vision Developer": (
        AI_SPECIALIZATION_QUESTIONS["Computer Vision"]
        + AI_SPECIALIZATION_QUESTIONS["OpenCV"]
        + ML_QUESTIONS + PROGRAMMING_QUESTIONS["Python"]
    ),

    "NLP Developer": (
        AI_SPECIALIZATION_QUESTIONS["Natural Language Processing"]
        + ML_QUESTIONS + PROGRAMMING_QUESTIONS["Python"]
    ),

    "Cybersecurity Analyst": (
        INFRA_QUESTIONS["Cybersecurity"] + SQL_QUESTIONS
        + PROGRAMMING_QUESTIONS["Python"]
    )
}


# ------------------------------------------------------------
# 14. SKILL NAME NORMALIZATION
# ------------------------------------------------------------

SKILL_ALIASES = {
    "python programming": "Python",
    "python 3": "Python",
    "structured query language": "SQL",
    "mysql": "SQL",
    "postgresql": "SQL",
    "postgres": "SQL",
    "microsoft sql server": "SQL",
    "js": "JavaScript",
    "javascript es6": "JavaScript",
    "c plus plus": "C++",
    "cpp": "C++",
    "c sharp": "C#",
    "csharp": "C#",
    "machine learning": "Machine Learning",
    "ml": "Machine Learning",
    "deep learning": "Machine Learning",
    "artificial intelligence": "Machine Learning",
    "ai": "Machine Learning",
    "data science": "Machine Learning",
    "data analytics": "Data Analysis",
    "data analysis": "Data Analysis",
    "data visualization": "Data Visualization",
    "opencv": "OpenCV",
    "computer vision": "Computer Vision",
    "nlp": "Natural Language Processing",
    "natural language processing": "Natural Language Processing",
    "scikit learn": "Scikit-learn",
    "sklearn": "Scikit-learn",
    "powerbi": "Power BI",
    "power bi": "Power BI",
    "amazon web services": "AWS",
    "aws": "AWS",
    "microsoft azure": "Azure",
    "k8s": "Kubernetes",
    "reactjs": "React",
    "react.js": "React",
    "nodejs": "Node.js",
    "node.js": "Node.js",
    "fast api": "FastAPI",
    "data structures and algorithms": "DSA",
    "data structures": "DSA",
    "algorithms": "DSA"
}


def normalize_skill(skill):
    if not isinstance(skill, str):
        return ""

    cleaned = skill.strip().lower()

    if not cleaned:
        return ""

    return SKILL_ALIASES.get(cleaned, skill.strip())


def normalize_skills(candidate_skills):
    if not isinstance(candidate_skills, (list, tuple, set)):
        return []

    normalized = []

    for skill in candidate_skills:
        value = normalize_skill(skill)

        if value and value.lower() not in {
            item.lower() for item in normalized
        }:
            normalized.append(value)

    return normalized


# ------------------------------------------------------------
# 15. OPEN-ENDED INTERVIEW QUESTION GENERATOR
# ------------------------------------------------------------

def generate_interview_questions(candidate_skills, job_role=None):
    """
    Generate role-specific open-ended interview questions.

    Questions are selected from the chosen role and skills
    identified in the candidate's resume.
    """

    questions = []
    seen = set()

    def add(skill, question):
        normalized = question.strip().lower()

        if normalized not in seen:
            seen.add(normalized)
            questions.append({
                "skill": skill,
                "question": question
            })

    if job_role in ROLE_QUESTIONS:
        for question in ROLE_QUESTIONS[job_role]:
            add(job_role, question)

    skills = normalize_skills(candidate_skills)

    relevant = (
        ROLE_RELEVANT_SKILLS.get(job_role, skills)
        if job_role else skills
    )

    for skill in relevant:
        if skill.lower() not in {s.lower() for s in skills}:
            continue

        for question in SKILL_QUESTIONS.get(skill, []):
            for item in question if isinstance(question, list) else [question]:
                add(skill, item["question"])

    return questions[:20]


# ------------------------------------------------------------
# 16. ASSESSMENT QUESTION GENERATOR
# ------------------------------------------------------------

def generate_assessment_questions(candidate_skills, job_role):
    """
    Generate a technical assessment for a selected role.

    Selection order:
    1. Questions relevant to the selected role.
    2. Questions related to skills detected in the resume.
    3. Relevant coding and DSA questions.

    Maximum: 20 questions.

    correctOptionIndex is included for backend scoring.
    Remove it before returning questions to the frontend.
    """

    if not isinstance(candidate_skills, (list, tuple, set)):
        candidate_skills = []

    if job_role not in ROLE_QUESTION_BANK:
        return []

    skills = normalize_skills(candidate_skills)
    skill_set = {skill.lower() for skill in skills}

    questions = []
    seen = set()

    def add(question, source):
        text = question.get("question", "").strip()
        normalized = text.lower()

        if not text or normalized in seen:
            return

        options = question.get("options", [])
        answer = question.get("correctOptionIndex")

        if (
            len(options) != 4
            or not isinstance(answer, int)
            or answer < 0
            or answer >= 4
        ):
            return

        seen.add(normalized)

        questions.append({
            "id": f"assessment_{len(questions) + 1}",
            "subject": question["skill"],
            "skill": question["skill"],
            "question": text,
            "options": list(options),
            "correctOptionIndex": answer,
            "explanation": question["explanation"],
            "type": question.get("type", "technical"),
            "source": source
        })

    # A. Add selected-role questions first.
    for question in ROLE_QUESTION_BANK[job_role]:
        add(question, "role")

        if len(questions) >= 20:
            return questions[:20]

    # B. Add questions for skills detected in the resume.
    relevant_skills = ROLE_RELEVANT_SKILLS.get(job_role, [])

    for skill in relevant_skills:
        if skill.lower() not in skill_set:
            continue

        for question in SKILL_QUESTIONS.get(skill, []):
            add(question, "resume_skill")

            if len(questions) >= 20:
                return questions[:20]

    # C. Fill remaining places with relevant role questions.
    for question in ROLE_QUESTION_BANK[job_role]:
        add(question, "role_extension")

        if len(questions) >= 20:
            break

    return questions[:20]


# ------------------------------------------------------------
# 17. REMOVE ANSWERS BEFORE SENDING TO FRONTEND
# ------------------------------------------------------------

def get_public_assessment_questions(questions):
    """
    Return questions without correct answers or explanations.

    Use this function in the /assessment/questions endpoint.

    The backend should retain the original questions for evaluation.
    """

    public_questions = []

    for question in questions:
        public_questions.append({
            "id": question["id"],
            "subject": question["subject"],
            "skill": question["skill"],
            "question": question["question"],
            "options": list(question["options"]),
            "type": question.get("type", "technical")
        })

    return public_questions


# ------------------------------------------------------------
# 18. ASSESSMENT VALIDATION
# ------------------------------------------------------------

def validate_assessment_questions(questions):
    """
    Validate the generated assessment question structure.
    """

    if not isinstance(questions, list):
        return False

    for question in questions:
        if not isinstance(question, dict):
            return False

        options = question.get("options", [])
        answer = question.get("correctOptionIndex")

        if len(options) != 4:
            return False

        if not isinstance(answer, int):
            return False

        if answer < 0 or answer >= len(options):
            return False

        if not question.get("question"):
            return False

        if not question.get("skill"):
            return False

        if not question.get("explanation"):
            return False

    return True


# ------------------------------------------------------------
# 19. ASSESSMENT EVALUATION
# ------------------------------------------------------------

def evaluate_assessment_questions(questions, answers):
    """
    Evaluate MCQ answers on the backend.

    answers example:
    {
        "assessment_1": 2,
        "assessment_2": 0
    }

    The answer value is the selected option index.
    """

    if not isinstance(questions, list):
        raise ValueError("Questions must be a list.")

    if not isinstance(answers, dict):
        raise ValueError("Answers must be a dictionary.")

    correct = 0
    incorrect = 0
    review = []
    subject_scores = {}

    for question in questions:
        question_id = question["id"]
        skill = question.get("skill", "General")
        correct_index = question["correctOptionIndex"]

        selected = answers.get(question_id)
        is_answered = selected is not None

        is_correct = (
            is_answered
            and isinstance(selected, int)
            and not isinstance(selected, bool)
            and selected == correct_index
        )

        if is_correct:
            correct += 1
        else:
            incorrect += 1

        if skill not in subject_scores:
            subject_scores[skill] = {
                "correct": 0,
                "total": 0
            }

        subject_scores[skill]["total"] += 1

        if is_correct:
            subject_scores[skill]["correct"] += 1

        review.append({
            "id": question_id,
            "question": question["question"],
            "skill": skill,
            "selectedOptionIndex": selected,
            "correctOptionIndex": correct_index,
            "isCorrect": is_correct,
            "explanation": question["explanation"]
        })

    total = len(questions)

    percentage = (
        round((correct / total) * 100, 2)
        if total else 0
    )

    for skill, score in subject_scores.items():
        total_for_skill = score["total"]

        score["score_percentage"] = (
            round((score["correct"] / total_for_skill) * 100, 2)
            if total_for_skill else 0
        )

    return {
        "total_questions": total,
        "correct_answers": correct,
        "incorrect_answers": incorrect,
        "score_percentage": percentage,
        "questionReview": review,
        "subjectScores": subject_scores
    }


# ------------------------------------------------------------
# 20. LOCAL TEST
# ------------------------------------------------------------

if __name__ == "__main__":

    sample_skills = [
        "Python",
        "SQL",
        "Pandas",
        "NumPy",
        "Machine Learning",
        "Statistics",
        "Data Analysis"
    ]

    role = "Data Scientist"

    print("\n" + "=" * 65)
    print("CAREERPULSE AI TECHNICAL ASSESSMENT")
    print("=" * 65)

    print("\nSelected role:", role)
    print("Resume skills:", sample_skills)

    interview_questions = generate_interview_questions(
        sample_skills,
        job_role=role
    )

    print("\nOPEN-ENDED INTERVIEW QUESTIONS")
    print("-" * 65)

    for number, item in enumerate(interview_questions, start=1):
        print(
            f"{number}. [{item['skill']}] "
            f"{item['question']}"
        )

    assessment_questions = generate_assessment_questions(
        sample_skills,
        role
    )

    print("\nTECHNICAL ASSESSMENT")
    print("-" * 65)

    print("Total questions:", len(assessment_questions))
    print(
        "Validation:",
        validate_assessment_questions(assessment_questions)
    )

    for number, question in enumerate(assessment_questions, start=1):
        print(f"\n{number}. [{question['skill']}]")
        print(question["question"])

        for index, option in enumerate(question["options"]):
            print(f"   {index}. {option}")

        print(
            "   Answer key:",
            question["correctOptionIndex"]
        )

    print("\n" + "=" * 65)
    print("PUBLIC FRONTEND QUESTION FORMAT")
    print("=" * 65)

    public_questions = get_public_assessment_questions(
        assessment_questions
    )

    print("Public question count:", len(public_questions))
    print(
        "Answer key exposed:",
        any(
            "correctOptionIndex" in question
            for question in public_questions
        )
    )

    print("\n" + "=" * 65)
    print("TEST EVALUATION")
    print("=" * 65)

    # Test only: choose the correct answer for every question.
    test_answers = {
        question["id"]: question["correctOptionIndex"]
        for question in assessment_questions
    }

    test_result = evaluate_assessment_questions(
        assessment_questions,
        test_answers
    )

    print("Test score:", test_result["score_percentage"])
    print("Correct:", test_result["correct_answers"])
    print("Incorrect:", test_result["incorrect_answers"])
