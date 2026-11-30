
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Send,
  Loader2
} from 'lucide-react';

import { useResume } from '../context/ResumeContext';
import { Card, CardHeader, CardContent, CardFooter } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { Modal } from '../components/Modal';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export const AssessmentPage = () => {
  const navigate = useNavigate();

  const {
    analysisResult,
    selectedRole,
    assessmentQuestions,
    setAssessmentQuestions,
    assessmentAnswers,
    setAnswer,
    setAssessmentResult
  } = useResume();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const candidateSkills = analysisResult?.extracted_skills || [];
  const jobRole = selectedRole || analysisResult?.selected_role || '';

  // Fetch real assessment questions from FastAPI.
  useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true);
      setError('');

      try {
        if (!candidateSkills.length) {
          throw new Error(
            'No resume skills found. Please upload and analyze your resume first.'
          );
        }

        if (!jobRole) {
          throw new Error(
            'Please select a career role before starting the assessment.'
          );
        }

        const response = await fetch(
          `${API_BASE_URL}/assessment/questions`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              candidate_skills: candidateSkills,
              job_role: jobRole
            })
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || 'Unable to load assessment questions.'
          );
        }

        if (!data.success || !data.questions?.length) {
          throw new Error(
            'No assessment questions are available for this role yet.'
          );
        }

        setAssessmentQuestions(data.questions);
        setCurrentIndex(0);
      } catch (err) {
        setError(err.message || 'Something went wrong while loading questions.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
  }, [jobRole, analysisResult]);

  const questions = assessmentQuestions || [];
  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];

  const selectedOption = currentQuestion
    ? assessmentAnswers[currentQuestion.id]
    : undefined;

  const answeredCount = questions.filter(
    (question) => assessmentAnswers[question.id] !== undefined
  ).length;

  const unansweredCount = totalQuestions - answeredCount;

  const handleSelectOption = (optionIndex) => {
    if (currentQuestion) {
      setAnswer(currentQuestion.id, optionIndex);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((previous) => previous + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((previous) => previous - 1);
    }
  };

  // Submit actual answers to the backend.
  const handleConfirmSubmit = async () => {
    setIsSubmitting(true);
    setError('');

    try {
      const submittedAnswers = {};

      questions.forEach((question) => {
        if (assessmentAnswers[question.id] !== undefined) {
          submittedAnswers[question.id] = assessmentAnswers[question.id];
        }
      });

      const response = await fetch(
        `${API_BASE_URL}/assessment/evaluate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            candidate_skills: candidateSkills,
            job_role: jobRole,
            answers: submittedAnswers
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || 'Unable to evaluate your assessment.'
        );
      }

      if (!data.success) {
        throw new Error('Assessment evaluation was unsuccessful.');
      }

      // Save the real backend evaluation.
      setAssessmentResult(data);

      setSubmitModalOpen(false);
      navigate('/result');

    } catch (err) {
      setError(err.message || 'Unable to submit the assessment.');
      setSubmitModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const subjectBadges = {
    Python: 'bg-blue-50 text-blue-700 border-blue-200',
    SQL: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Machine Learning': 'bg-purple-50 text-purple-700 border-purple-200',
    'Data Structures': 'bg-amber-50 text-amber-700 border-amber-200',
    Statistics: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  // Loading state.
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-900">
          Generating Your Assessment
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          Preparing questions using your resume skills and selected career role.
        </p>
      </div>
    );
  }

  // Error or empty state.
  if (error && totalQuestions === 0) {
    return (
      <div className="max-w-3xl mx-auto py-12">
        <Card className="border-amber-200">
          <CardContent className="p-8 text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-amber-600 mx-auto" />
            <h2 className="text-xl font-bold text-slate-900">
              Assessment Unavailable
            </h2>
            <p className="text-sm text-slate-600">{error}</p>
            <Button
              variant="primary"
              onClick={() => navigate('/jobs')}
            >
              Select a Career Role
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
            Step 5: Assessment
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Technical Competency Assessment
          </h1>

          <p className="text-sm text-slate-500">
            Personalized questions based on your resume and selected role.
          </p>

          <p className="text-sm font-semibold text-indigo-600 mt-1">
            Career Role: {jobRole}
          </p>
        </div>

        <Button
          variant="primary"
          icon={Send}
          iconPosition="right"
          onClick={() => setSubmitModalOpen(true)}
          className="shadow-sm shadow-indigo-600/20"
        >
          Submit Assessment
        </Button>
      </div>

      {/* API Error */}
      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      {/* Progress */}
      <Card className="border-slate-200/90 shadow-2xs">
        <CardContent className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-700">
            <span>
              <span className="text-indigo-600 font-bold">
                {answeredCount}
              </span>{' '}
              of {totalQuestions} answered
            </span>

            <span className="text-xs text-slate-500 font-medium">
              {Math.round((answeredCount / totalQuestions) * 100)}% Completed
            </span>
          </div>

          <ProgressBar
            value={answeredCount}
            max={totalQuestions}
            color="indigo"
            size="sm"
            showPercentage={false}
          />
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card className="border-slate-200 shadow-soft">
        <CardHeader className="bg-slate-50/50">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-lg bg-indigo-600 text-white">
                Q{currentIndex + 1}
              </span>

              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                  subjectBadges[currentQuestion.subject] ||
                  'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {currentQuestion.subject || currentQuestion.skill}
              </span>
            </div>

            <span className="text-xs text-slate-400 font-medium">
              Single Choice
            </span>
          </div>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 space-y-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
            {currentQuestion.question}
          </h2>

          <div
            className="space-y-3"
            role="radiogroup"
            aria-label={`Question ${currentIndex + 1}`}
          >
            {currentQuestion.options.map((option, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const optionLetters = ['A', 'B', 'C', 'D'];

              return (
                <label
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`
                    flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-150 select-none
                    ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600 shadow-2xs'
                        : 'border-slate-200/90 hover:border-indigo-300 hover:bg-slate-50/80 bg-white'
                    }
                  `}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion.id}`}
                    value={optIdx}
                    checked={isSelected}
                    onChange={() => handleSelectOption(optIdx)}
                    className="sr-only"
                  />

                  <div
                    className={`
                      w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors
                      ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }
                    `}
                  >
                    {optionLetters[optIdx]}
                  </div>

                  <span
                    className={`text-sm leading-snug flex-1 ${
                      isSelected
                        ? 'font-semibold text-slate-900'
                        : 'text-slate-700'
                    }`}
                  >
                    {option}
                  </span>
                </label>
              );
            })}
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            icon={ChevronLeft}
          >
            Previous
          </Button>

          <span className="text-xs text-slate-400 font-medium">
            Question {currentIndex + 1} of {totalQuestions}
          </span>

          {currentIndex < totalQuestions - 1 ? (
            <Button
              variant="primary"
              size="sm"
              onClick={handleNext}
              icon={ChevronRight}
              iconPosition="right"
            >
              Next Question
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setSubmitModalOpen(true)}
              icon={Send}
              iconPosition="right"
            >
              Finish & Review
            </Button>
          )}
        </CardFooter>
      </Card>

      {/* Question Navigator */}
      <Card className="border-slate-200/90 shadow-2xs">
        <CardHeader
          title="Question Navigator"
          subtitle="Click any question number to jump directly."
        />

        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {questions.map((question, idx) => {
              const isCurrent = currentIndex === idx;
              const isAnswered =
                assessmentAnswers[question.id] !== undefined;

              let btnStyle =
                'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200';

              if (isCurrent) {
                btnStyle =
                  'bg-indigo-600 text-white border-indigo-600 ring-2 ring-indigo-300 font-black shadow-xs';
              } else if (isAnswered) {
                btnStyle =
                  'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100 font-bold';
              }

              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`
                    w-10 h-10 rounded-xl border text-xs flex items-center justify-center transition-all duration-150
                    ${btnStyle}
                  `}
                  aria-label={`Go to question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-600 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-md bg-indigo-600 inline-block" />
              <span>Current</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-md bg-emerald-100 border border-emerald-300 inline-block" />
              <span>Answered ({answeredCount})</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-md bg-slate-100 border border-slate-200 inline-block" />
              <span>Unanswered ({unansweredCount})</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submission Modal */}
      <Modal
        isOpen={submitModalOpen}
        onClose={() => !isSubmitting && setSubmitModalOpen(false)}
        title="Submit Technical Assessment?"
        description="Your answers will be evaluated by the assessment API."
        confirmText="Confirm & Submit"
        onConfirm={handleConfirmSubmit}
        isConfirmLoading={isSubmitting}
      >
        <div className="space-y-4 py-2">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Total Questions:</span>
              <span className="font-bold text-slate-900">
                {totalQuestions}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-emerald-700 font-medium">
                Answered Questions:
              </span>
              <span className="font-bold text-emerald-700">
                {answeredCount}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-rose-700 font-medium">
                Unanswered Questions:
              </span>
              <span className="font-bold text-rose-700">
                {unansweredCount}
              </span>
            </div>
          </div>

          {unansweredCount > 0 && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                You have <strong>{unansweredCount} unanswered questions</strong>.
                Unanswered questions will be counted as incorrect.
              </span>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};
