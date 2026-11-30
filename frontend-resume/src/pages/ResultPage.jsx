
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  FileText,
  BookOpen
} from 'lucide-react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

import { useResume } from '../context/ResumeContext';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Button } from '../components/Button';

export const ResultPage = () => {
  const navigate = useNavigate();

  const { assessmentResult, resetAssessment } = useResume();
  const [expandedQuestionId, setExpandedQuestionId] = useState(null);

  // Use only the actual backend evaluation response.
  if (!assessmentResult || !assessmentResult.questionReview) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center space-y-4">
        <BookOpen className="w-12 h-12 mx-auto text-indigo-500" />
        <h1 className="text-2xl font-bold text-slate-900">
          No Assessment Result Available
        </h1>
        <p className="text-sm text-slate-500">
          Complete a technical assessment to view your actual score and performance.
        </p>
        <Button onClick={() => navigate('/assessment')}>
          Start Assessment
        </Button>
      </div>
    );
  }

  const {
    job_role,
    total_questions = 0,
    correct_answers = 0,
    incorrect_answers = 0,
    score_percentage = 0,
    questionReview = [],
    subjectScores = {}
  } = assessmentResult;

  const percentage = Number(score_percentage) || 0;
  const score = Number(correct_answers) || 0;
  const incorrectCount = Number(incorrect_answers) || 0;

  const subjectData = Array.isArray(subjectScores)
    ? subjectScores.map(item => ({
        subject: item.subject || 'Other',
        percentage: Number(item.percentage) || 0
      }))
    : Object.entries(subjectScores).map(([subject, details]) => ({
        subject,
        percentage:
          typeof details === 'number'
            ? details
            : Number(details?.percentage) ||
              (details?.total
                ? (Number(details.correct || 0) / Number(details.total)) * 100
                : 0)
      }));

  const improvementAreas = questionReview.filter(
    question => !question.isCorrect
  );

  const handleRetakeTest = () => {
    resetAssessment();
    navigate('/assessment');
  };

  const toggleQuestionReview = id => {
    setExpandedQuestionId(previous => previous === id ? null : id);
  };

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (percentage / 100) * circumference;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn pb-12">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase">
            Step 6: Scorecard
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Technical Assessment Result
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Your actual assessment performance
            {job_role ? ` for ${job_role}` : ''}.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="sm"
            icon={RotateCcw}
            onClick={handleRetakeTest}
          >
            Retake Test
          </Button>

          <Link to="/report">
            <Button
              variant="primary"
              icon={FileText}
              iconPosition="right"
            >
              Career Report
            </Button>
          </Link>
        </div>
      </div>

      {/* Scorecard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        <Card className="lg:col-span-5 border-slate-200 flex flex-col justify-center items-center text-center p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
            Overall Assessment Score
          </h3>

          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg
              className="w-full h-full -rotate-90"
              viewBox="0 0 130 130"
            >
              <circle
                cx="65"
                cy="65"
                r={radius}
                strokeWidth="10"
                stroke="currentColor"
                className="text-slate-100"
                fill="transparent"
              />

              <circle
                cx="65"
                cy="65"
                r={radius}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                className="text-indigo-600 transition-all duration-1000"
                fill="transparent"
              />
            </svg>

            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900">
                {percentage.toFixed(1)}%
              </span>
              <span className="text-xs font-bold text-slate-500">
                {score} / {total_questions} Correct
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6 pt-4 border-t border-slate-100 w-full text-xs">
            <div className="flex items-center gap-1.5 font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              {score} Correct
            </div>

            <div className="flex items-center gap-1.5 font-bold text-rose-700">
              <XCircle className="w-4 h-4" />
              {incorrectCount} Incorrect
            </div>
          </div>
        </Card>

        {/* Subject chart */}
        <Card className="lg:col-span-7 border-slate-200">
          <CardHeader
            title="Subject-Wise Performance"
            subtitle="Performance calculated from your submitted answers"
          />

          <CardContent>
            {subjectData.length > 0 ? (
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={subjectData}
                    margin={{ top: 10, right: 10, left: -10, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="subject"
                      tick={{ fontSize: 10 }}
                      interval={0}
                    />

                    <YAxis
                      domain={[0, 100]}
                      unit="%"
                      tick={{ fontSize: 11 }}
                    />

                    <Tooltip
                      formatter={value => [
                        `${Number(value).toFixed(1)}%`,
                        'Score'
                      ]}
                    />

                    <Bar
                      dataKey="percentage"
                      radius={[6, 6, 0, 0]}
                      barSize={32}
                    >
                      {subjectData.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={
                            entry.percentage >= 80
                              ? '#10b981'
                              : entry.percentage >= 60
                              ? '#6366f1'
                              : '#f59e0b'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-sm text-slate-500 py-12 text-center">
                Subject-wise performance is not available.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Improvement areas */}
      <Card className="border-amber-200 bg-amber-50/20">
        <CardHeader
          title="Areas Requiring Improvement"
          subtitle="Topics associated with incorrectly answered questions"
        />

        <CardContent>
          {improvementAreas.length === 0 ? (
            <p className="text-sm text-slate-600">
              All submitted answers are correct. No incorrect answers were recorded.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {improvementAreas.map((question, index) => (
                <div
                  key={question.id || index}
                  className="p-4 rounded-xl bg-white border border-amber-200 space-y-2"
                >
                  <span className="text-xs font-bold uppercase text-amber-700">
                    {question.subject || question.skill || 'Topic'}
                  </span>

                  <p className="text-sm font-semibold text-slate-900">
                    {question.question}
                  </p>

                  <p className="text-xs text-slate-600">
                    <strong>Explanation:</strong>{' '}
                    {question.explanation || 'Review this concept and practise similar questions.'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Question review */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Detailed Question Review ({questionReview.length} Questions)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Select a question to see your answer and the correct answer.
          </p>
        </div>

        <div className="space-y-3">
          {questionReview.map((question, index) => {
            const isCorrect = Boolean(question.isCorrect);
            const isExpanded = expandedQuestionId === question.id;

            return (
              <Card
                key={question.id || index}
                className="border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestionReview(question.id || index)}
                  className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">
                          Q{index + 1}
                        </span>

                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {question.subject || question.skill || 'General'}
                        </span>
                      </div>

                      <p className="text-sm font-medium text-slate-900 mt-1">
                        {question.question}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </span>

                    {isExpanded
                      ? <ChevronUp className="w-4 h-4" />
                      : <ChevronDown className="w-4 h-4" />
                    }
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 space-y-4">
                    <p className="text-sm font-bold text-slate-900">
                      {question.question}
                    </p>

                    <div className="space-y-2">
                      {(question.options || []).map((option, optionIndex) => {
                        const isChosen =
                          question.selectedOptionIndex === optionIndex;

                        const isRight =
                          question.correctOptionIndex === optionIndex;

                        let style =
                          'bg-white border-slate-200 text-slate-700';

                        if (isRight) {
                          style =
                            'bg-emerald-50 border-emerald-300 text-emerald-900';
                        } else if (isChosen) {
                          style =
                            'bg-rose-50 border-rose-300 text-rose-900';
                        }

                        return (
                          <div
                            key={optionIndex}
                            className={`p-3 rounded-xl border text-sm flex justify-between gap-3 ${style}`}
                          >
                            <span>
                              {['A', 'B', 'C', 'D'][optionIndex]}. {option}
                            </span>

                            <span className="text-xs font-bold shrink-0">
                              {isRight
                                ? 'Correct Answer'
                                : isChosen
                                ? 'Your Choice'
                                : ''}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-sm text-indigo-950">
                      <strong className="block mb-1">Explanation</strong>
                      {question.explanation || 'No explanation was provided.'}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* Report CTA */}
      <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-5 h-5 text-indigo-300" />
            <h3 className="text-lg font-bold">
              Assessment Completed
            </h3>
          </div>

          <p className="text-xs text-slate-300">
            Your actual assessment result is ready to be included in your career report.
          </p>
        </div>

        <Link to="/report" className="w-full sm:w-auto">
          <Button
            size="lg"
            className="w-full sm:w-auto"
            icon={ArrowRight}
            iconPosition="right"
          >
            Open Career Report
          </Button>
        </Link>
      </div>

    </div>
  );
};
