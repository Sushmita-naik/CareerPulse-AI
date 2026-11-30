
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  Printer,
  FileText,
  Briefcase,
  Target,
  Award,
  CheckCircle2,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

import { useResume } from '../context/ResumeContext';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { exportReportToPDF } from '../utils/pdfExport';

const formatRoleName = (role = '') =>
  role.replaceAll('_', ' ').replace(/\b\w/g, char => char.toUpperCase());

export const ReportPage = () => {
  const {
    resumeData,
    analysisResult,
    selectedRole,
    assessmentResult,
    uploadedFile
  } = useResume();

  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState('');

  const allRoleAnalysis = analysisResult?.all_role_analysis || {};
  const roleScores = analysisResult?.all_role_scores || {};

  const roleNames = Object.keys(allRoleAnalysis);

  const activeRole =
    roleNames.find(role => role.toLowerCase() === (selectedRole || '').toLowerCase()) ||
    roleNames.find(role => role.toLowerCase() === (analysisResult?.selected_role || '').toLowerCase()) ||
    roleNames[0];

  const skillGap = activeRole
    ? allRoleAnalysis[activeRole]?.skill_gap_analysis || {}
    : {};

  const extractedSkills = analysisResult?.extracted_skills || [];

  const matchedSkills = skillGap.matched_skills || [];
  const missingSkills = skillGap.missing_skills || [];

  const hasAssessment =
    assessmentResult?.success === true ||
    Array.isArray(assessmentResult?.questionReview);

  const questionReview = assessmentResult?.questionReview || [];

  const handleDownloadPDF = async () => {
    setIsExporting(true);
    setExportNotice('Generating your report...');

    try {
      await exportReportToPDF(
        'career-report-document',
        `${(uploadedFile?.name || 'CareerPulse').replace(/\.[^/.]+$/, '')}_Career_Report.pdf`
      );

      setExportNotice('Report downloaded successfully!');
    } catch (error) {
      console.error('PDF export failed:', error);
      setExportNotice('PDF generation failed. Please try again.');
    } finally {
      setIsExporting(false);
      setTimeout(() => setExportNotice(''), 3000);
    }
  };

  const handlePrint = () => window.print();

  if (!analysisResult) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center space-y-4">
        <FileText className="w-12 h-12 mx-auto text-slate-400" />
        <h1 className="text-2xl font-bold text-slate-900">
          Career Report Not Available
        </h1>
        <p className="text-slate-600">
          Upload and analyze your resume before generating your career report.
        </p>
        <Link to="/upload">
          <Button variant="primary">Upload Resume</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn pb-16">

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase">
            Career Analysis Report
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Your Career Report
          </h1>
          <p className="text-sm text-slate-500">
            Based on your uploaded resume and completed assessment, where available.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            icon={Printer}
            onClick={handlePrint}
          >
            Print
          </Button>

          <Button
            variant="primary"
            icon={Download}
            onClick={handleDownloadPDF}
            isLoading={isExporting}
          >
            Download PDF
          </Button>
        </div>
      </div>

      {exportNotice && (
        <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          {exportNotice}
        </div>
      )}

      <div
        id="career-report-document"
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-10 text-slate-800"
      >

        {/* Report Header */}
        <div className="border-b-2 border-indigo-600 pb-6 flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black">
                CP
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900">
                  CAREERPULSE AI
                </h2>
                <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider">
                  Resume Analysis and Career Report
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-4">
              This report summarizes the information extracted from the uploaded resume,
              role analysis, skill gaps, and assessment results when available.
            </p>
          </div>

          <div className="text-xs space-y-1 sm:text-right">
            <p>
              <span className="text-slate-400">Generated:</span>{' '}
              {new Date().toLocaleDateString()}
            </p>
            <p>
              <span className="text-slate-400">Source file:</span>{' '}
              {uploadedFile?.name || analysisResult.filename || 'Not available'}
            </p>
            <p>
              <span className="text-slate-400">Selected role:</span>{' '}
              {activeRole ? formatRoleName(activeRole) : 'Not selected'}
            </p>
          </div>
        </div>

        {/* Section 1: Resume Analysis */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 border-b pb-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            1. Resume Analysis Summary
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
              <h4 className="font-bold text-slate-800">Uploaded Resume</h4>
              <p className="text-slate-600">
                {uploadedFile?.name || analysisResult.filename || 'File name unavailable'}
              </p>
              <p className="text-slate-500 text-xs">
                Analysis status: {analysisResult.resume_status || 'Analysis completed'}
              </p>
              <p className="text-slate-500 text-xs">
                Predicted career family:{' '}
                {analysisResult.predicted_career_family || 'Not available'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
              <h4 className="font-bold text-slate-800">Resume Profile</h4>
              <p className="text-slate-600">
                {resumeData?.personalInfo?.fullName || 'Name not available from current analysis'}
              </p>
              <p className="text-slate-500 text-xs">
                {resumeData?.personalInfo?.email || ''}
              </p>
              <p className="text-slate-500 text-xs">
                Profile details are displayed only when available in the extracted resume data.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border space-y-3">
            <h4 className="font-bold text-sm">
              Extracted Technical Skills ({extractedSkills.length})
            </h4>

            {extractedSkills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {extractedSkills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="px-3 py-1 rounded-lg bg-white border text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No technical skills were returned by the resume analysis.
              </p>
            )}
          </div>
        </section>

        {/* Section 2: Recommended Roles */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 border-b pb-2">
            <Briefcase className="w-5 h-5 text-indigo-600" />
            2. Recommended Career Roles
          </h3>

          {roleNames.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {roleNames.map(role => {
                const score = Number(roleScores[role]);
                const hasScore = Number.isFinite(score);

                return (
                  <div
                    key={role}
                    className="p-4 rounded-xl border border-slate-200 space-y-2"
                  >
                    <h4 className="font-bold text-sm">
                      {formatRoleName(role)}
                    </h4>

                    {hasScore && (
                      <>
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>Model role score</span>
                          <span>{score.toFixed(1)}%</span>
                        </div>
                        <ProgressBar
                          value={Math.min(100, Math.max(0, score))}
                          size="sm"
                          showPercentage={false}
                        />
                      </>
                    )}

                    {role === activeRole && (
                      <span className="text-xs font-semibold text-indigo-600">
                        Currently selected role
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Role recommendations are not available in this analysis.
            </p>
          )}

          <p className="text-xs text-slate-500">
            Role scores represent the model's matching output. They are not hiring
            probabilities, placement guarantees, or employer decisions.
          </p>
        </section>

        {/* Section 3: Skill Gap */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 border-b pb-2">
            <Target className="w-5 h-5 text-indigo-600" />
            3. Skill Gap Analysis
            {activeRole && `: ${formatRoleName(activeRole)}`}
          </h3>

          {activeRole ? (
            <>
              {Number.isFinite(Number(skillGap.match_percentage)) && (
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Skill coverage</span>
                    <span>{Number(skillGap.match_percentage).toFixed(1)}%</span>
                  </div>
                  <ProgressBar
                    value={Math.min(100, Math.max(0, Number(skillGap.match_percentage)))}
                    size="lg"
                  />
                  <p className="text-xs text-slate-600">
                    This indicates skill coverage for the selected role, not overall
                    career readiness.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                  <h4 className="font-bold text-emerald-800 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Matched Skills ({matchedSkills.length})
                  </h4>

                  {matchedSkills.length > 0 ? (
                    <ul className="text-sm text-emerald-800 space-y-1">
                      {matchedSkills.map((skill, index) => (
                        <li key={`${skill}-${index}`}>• {skill}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500">No matched skills returned.</p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 space-y-2">
                  <h4 className="font-bold text-rose-800 text-sm flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Missing Skills ({missingSkills.length})
                  </h4>

                  {missingSkills.length > 0 ? (
                    <ul className="text-sm text-rose-800 space-y-1">
                      {missingSkills.map((skill, index) => (
                        <li key={`${skill}-${index}`}>• {skill}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500">No missing skills returned.</p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">
              Select a career role and complete the skill gap analysis to see these results.
            </p>
          )}
        </section>

        {/* Section 4: Assessment */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 border-b pb-2">
            <Award className="w-5 h-5 text-indigo-600" />
            4. Technical Assessment Performance
          </h3>

          {hasAssessment ? (
            <>
              <div className="p-5 rounded-xl bg-slate-50 border space-y-3">
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  Assessment for {assessmentResult.job_role || 'Selected Role'}
                </p>

                <div className="text-2xl font-black text-slate-900">
                  {Number(assessmentResult.score_percentage ?? 0).toFixed(1)}%
                </div>

                <ProgressBar
                  value={Math.min(100, Math.max(0, Number(assessmentResult.score_percentage ?? 0)))}
                  size="lg"
                />

                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="text-emerald-700 font-semibold">
                    Correct: {assessmentResult.correct_answers ?? 0}
                  </span>
                  <span className="text-rose-700 font-semibold">
                    Incorrect: {assessmentResult.incorrect_answers ?? 0}
                  </span>
                  <span className="text-slate-600">
                    Total: {assessmentResult.total_questions ?? questionReview.length}
                  </span>
                </div>
              </div>

              {questionReview.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-bold text-sm">Question-wise Review</h4>

                  {questionReview.map((question, index) => (
                    <div
                      key={question.id || index}
                      className="p-4 rounded-xl border border-slate-200 space-y-2"
                    >
                      <div className="flex justify-between gap-3">
                        <p className="text-sm font-semibold">
                          {index + 1}. {question.question}
                        </p>
                        <span className={`text-xs font-bold ${
                          question.isCorrect ? 'text-emerald-600' : 'text-rose-600'
                        }`}>
                          {question.isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500">
                        Your answer:{' '}
                        {question.options?.[question.selectedOptionIndex] || 'Not answered'}
                      </p>

                      {!question.isCorrect && (
                        <p className="text-xs text-emerald-700">
                          Correct answer:{' '}
                          {question.options?.[question.correctOptionIndex] || 'Not available'}
                        </p>
                      )}

                      {question.explanation && (
                        <p className="text-xs text-slate-600">
                          Explanation: {question.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="p-5 rounded-xl bg-amber-50 border border-amber-200">
              <p className="font-semibold text-amber-800 text-sm">
                Assessment not completed
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Complete the technical assessment to include your actual score and
                question-wise performance in this report.
              </p>
              <Link
                to="/assessment"
                className="inline-block mt-3 text-sm text-indigo-600 font-semibold"
              >
                Go to Assessment →
              </Link>
            </div>
          )}
        </section>

        {/* Footer */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-400">
          <span>CareerPulse AI | Resume Analysis and Career Guidance</span>
          <span>End of Report</span>
        </div>

      </div>
    </div>
  );
};
