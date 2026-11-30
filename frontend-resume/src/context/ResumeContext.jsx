
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const ResumeContext = createContext(null);

const STORAGE_KEYS = {
  analysis: 'careerpulse_analysis_v1',
  uploadedFile: 'careerpulse_uploaded_file_v1',
  selectedRole: 'careerpulse_selected_role_v1',
  assessmentAnswers: 'careerpulse_assessment_answers_v1',
  assessmentQuestions: 'careerpulse_assessment_questions_v1',
  assessmentResult: 'careerpulse_assessment_result_v1'
};

const emptyResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: ''
  },
  education: [],
  technicalSkills: []
};

const readStorage = (key, fallback = null) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error(`Could not read ${key}:`, error);
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (error) {
    console.error(`Could not save ${key}:`, error);
  }
};

export const ResumeProvider = ({ children }) => {
  // Actual resume information
  const [resumeData, setResumeData] = useState(emptyResumeData);

  // Actual backend analysis
  const [analysisResult, setAnalysisResult] = useState(() =>
    readStorage(STORAGE_KEYS.analysis)
  );

  // Uploaded resume metadata
  const [uploadedFile, setUploadedFile] = useState(() =>
    readStorage(STORAGE_KEYS.uploadedFile)
  );

  // Selected career role
  const [selectedRole, setSelectedRole] = useState(() =>
    readStorage(STORAGE_KEYS.selectedRole)
  );

  // Assessment questions and answers
  const [assessmentQuestions, setAssessmentQuestions] = useState(() =>
    readStorage(STORAGE_KEYS.assessmentQuestions, [])
  );

  const [assessmentAnswers, setAssessmentAnswers] = useState(() =>
    readStorage(STORAGE_KEYS.assessmentAnswers, {})
  );

  // No result exists until an assessment is submitted
  const [assessmentResult, setAssessmentResult] = useState(() =>
    readStorage(STORAGE_KEYS.assessmentResult)
  );

  // Save actual analysis
  useEffect(() => {
    writeStorage(STORAGE_KEYS.analysis, analysisResult);
  }, [analysisResult]);

  // Save uploaded file information, not the actual File object
  useEffect(() => {
    writeStorage(STORAGE_KEYS.uploadedFile, uploadedFile);
  }, [uploadedFile]);

  // Save selected role
  useEffect(() => {
    writeStorage(STORAGE_KEYS.selectedRole, selectedRole);
  }, [selectedRole]);

  // Save assessment progress
  useEffect(() => {
    writeStorage(STORAGE_KEYS.assessmentQuestions, assessmentQuestions);
  }, [assessmentQuestions]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.assessmentAnswers, assessmentAnswers);
  }, [assessmentAnswers]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.assessmentResult, assessmentResult);
  }, [assessmentResult]);

  // Update one answer
  const setAnswer = (questionId, optionIndex) => {
    setAssessmentAnswers(previous => ({
      ...previous,
      [questionId]: optionIndex
    }));
  };

  // Evaluate the actual questions supplied by the assessment page
  const evaluateAssessment = (questions = assessmentQuestions) => {
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error(
        'No assessment questions are available. Please generate the assessment first.'
      );
    }

    let correctCount = 0;
    const subjectBreakdown = {};
    const questionReview = [];

    questions.forEach(question => {
      const subject =
        question.subject || question.skill || 'General';

      const userChoice = assessmentAnswers[question.id];

      const isCorrect =
        userChoice !== undefined &&
        userChoice === question.correctOptionIndex;

      if (isCorrect) {
        correctCount += 1;
      }

      if (!subjectBreakdown[subject]) {
        subjectBreakdown[subject] = {
          correct: 0,
          total: 0
        };
      }

      subjectBreakdown[subject].total += 1;

      if (isCorrect) {
        subjectBreakdown[subject].correct += 1;
      }

      questionReview.push({
        ...question,
        userChoice,
        isCorrect
      });
    });

    const totalQuestions = questions.length;
    const incorrectCount = totalQuestions - correctCount;

    const percentage = Number(
      ((correctCount / totalQuestions) * 100).toFixed(1)
    );

    const subjectScores = Object.entries(subjectBreakdown).map(
      ([subject, stats]) => ({
        subject,
        score: stats.correct,
        total: stats.total,
        percentage: Math.round(
          (stats.correct / stats.total) * 100
        )
      })
    );

    const improvementAreas = questionReview
      .filter(question => !question.isCorrect)
      .map(question => ({
        subject: question.subject || question.skill || 'General',
        topic: question.question,
        recommendation:
          question.explanation ||
          'Review this topic and practise related questions.'
      }));

    const result = {
      totalQuestions,
      score: correctCount,
      percentage,
      correctCount,
      incorrectCount,
      completionDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      subjectScores,
      improvementAreas,
      questionReview
    };

    setAssessmentResult(result);

    return result;
  };

  // Reset assessment when the user starts a new attempt
  const resetAssessment = () => {
    setAssessmentAnswers({});
    setAssessmentQuestions([]);
    setAssessmentResult(null);
  };

  // Update a section of resume information
  const updateResumeSection = (sectionKey, updatedContent) => {
    setResumeData(previous => ({
      ...previous,
      [sectionKey]: updatedContent
    }));
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        updateResumeSection,

        uploadedFile,
        setUploadedFile,

        analysisResult,
        setAnalysisResult,

        selectedRole,
        setSelectedRole,

        assessmentQuestions,
        setAssessmentQuestions,

        assessmentAnswers,
        setAnswer,

        evaluateAssessment,
        resetAssessment,

        assessmentResult,
        setAssessmentResult
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);

  if (!context) {
    throw new Error(
      'useResume must be used within a ResumeProvider'
    );
  }

  return context;
};
