
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FileText,
  Sparkles,
  BrainCircuit,
  Code2,
  Target,
  BookOpen,
  ArrowRight,
  UploadCloud,
  AlertCircle,
  CheckCircle2,
  Briefcase,
  Lightbulb
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';

const getRoleName = (item) => {
  if (typeof item === 'string') return item;

  return (
    item?.job_role ||
    item?.role_name ||
    item?.predicted_role ||
    item?.role ||
    item?.name ||
    item?.title ||
    'Unknown role'
  );
};

const getScore = (item) => {
  if (typeof item === 'number') return item;

  return (
    item?.match_percentage ??
    item?.match_score ??
    item?.score ??
    item?.confidence ??
    item?.prediction_score ??
    null
  );
};

const formatScore = (score) => {
  if (
    score === null ||
    score === undefined ||
    Number.isNaN(Number(score))
  ) {
    return null;
  }

  const numericScore = Number(score);
  const percentage =
    numericScore <= 1 ? numericScore * 100 : numericScore;

  return `${percentage.toFixed(1)}%`;
};

const SectionCard = ({ title, subtitle, icon: Icon, children }) => (
  <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </div>

      <div>
        <h2 className="font-bold text-slate-900">{title}</h2>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>

    <div className="p-5">
      {children}
    </div>
  </section>
);

const EmptyState = ({ message }) => (
  <p className="text-sm text-slate-500 italic">{message}</p>
);

export const AnalysisPage = () => {
  const navigate = useNavigate();

  const { analysisResult, uploadedFile } = useResume();

  // Use the actual backend analysis response.
  const result = analysisResult;

  if (!result) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <AlertCircle className="w-8 h-8" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mt-5">
            No resume analysis found
          </h1>

          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
            Upload your resume and complete the analysis first.
            Your actual backend results will appear on this page.
          </p>

          <Link
            to="/upload"
            className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition"
          >
            <UploadCloud className="w-4 h-4" />
            Upload Resume
          </Link>
        </div>
      </div>
    );
  }

  const filename =
    uploadedFile?.name ||
    result.filename ||
    'Uploaded resume';

  const skills = Array.isArray(result.extracted_skills)
    ? result.extracted_skills
    : [];

  const predictedRoles = Array.isArray(result.predicted_roles)
    ? result.predicted_roles
    : [];

  const developerMatches = Array.isArray(result.developer_role_matches)
    ? result.developer_role_matches
    : [];

  const allRoleAnalysis =
    result.all_role_analysis &&
    typeof result.all_role_analysis === 'object'
      ? result.all_role_analysis
      : {};

  const roleAnalysisEntries = Object.entries(allRoleAnalysis);

  const interviewQuestions = Array.isArray(
    result.resume_based_interview_questions
  )
    ? result.resume_based_interview_questions
    : [];

  const allRoleScores =
    result.all_role_scores &&
    typeof result.all_role_scores === 'object'
      ? result.all_role_scores
      : {};

  const scoreEntries = Object.entries(allRoleScores)
    .filter(([, score]) => typeof score === 'number')
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const handleContinue = () => {
    navigate('/jobs');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-7 pb-12 animate-fadeIn">

      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Actual Resume Analysis
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
            Your Resume Analysis
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            These results are received from the CareerPulse AI backend
            after analyzing your uploaded resume.
          </p>
        </div>

        <button
          onClick={() => navigate('/upload')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
        >
          <UploadCloud className="w-4 h-4" />
          Upload Another Resume
        </button>
      </div>

      {/* FILE INFORMATION */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-white text-emerald-700 flex items-center justify-center">
          <FileText className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
            Analyzed file
          </p>

          <p className="text-sm font-bold text-slate-900 break-all mt-1">
            {filename}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 text-emerald-700 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4" />
          {result.resume_status || 'Analysis completed'}
        </div>
      </div>

      {/* BACKEND LIMITATION NOTICE */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />

        <div>
          <h3 className="text-sm font-bold text-blue-900">
            What this version extracts
          </h3>

          <p className="text-xs text-blue-800 leading-relaxed mt-1">
            The current backend extracts technical skills and performs
            career role matching. It does not yet extract personal
            contact details, education, projects, certifications, or
            internship history. Those sections are not displayed as
            extracted information.
          </p>
        </div>
      </div>

      {/* CAREER FAMILY */}
      <SectionCard
        title="Predicted Career Family"
        subtitle="Career category predicted by the machine learning model."
        icon={BrainCircuit}
      >
        {result.predicted_career_family ? (
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
              Predicted career family
            </p>

            <h3 className="text-2xl font-extrabold text-indigo-950 mt-2">
              {String(result.predicted_career_family)}
            </h3>
          </div>
        ) : (
          <EmptyState message="The backend did not return a career family prediction." />
        )}
      </SectionCard>

      {/* PREDICTED ROLES */}
      <SectionCard
        title="Recommended Job Roles"
        subtitle="Roles predicted from your resume by the trained ML model."
        icon={Briefcase}
      >
        {predictedRoles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {predictedRoles.map((item, index) => {
              const roleName = getRoleName(item);
              const score = getScore(item);

              return (
                <div
                  key={`${roleName}-${index}`}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">
                        ROLE {index + 1}
                      </p>

                      <h3 className="text-sm font-bold text-slate-900 mt-1">
                        {roleName}
                      </h3>
                    </div>

                    {formatScore(score) && (
                      <span className="text-sm font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg">
                        {formatScore(score)}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 mt-3">
                    Model prediction score, not hiring probability.
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            message={
              result.role_prediction_status ||
              'No predicted roles were returned.'
            }
          />
        )}
      </SectionCard>

      {/* EXTRACTED SKILLS */}
      <SectionCard
        title="Technical Skills Identified"
        subtitle={`${skills.length} technical skills returned by the resume skill extractor.`}
        icon={Code2}
      >
        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="inline-flex items-center px-3 py-2 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-800 text-sm font-semibold"
              >
                {String(skill)}
              </span>
            ))}
          </div>
        ) : (
          <EmptyState message="No recognized technical skills were returned." />
        )}
      </SectionCard>

      {/* DEVELOPER ROLE MATCHES */}
      <SectionCard
        title="Developer Role Matching"
        subtitle="Role matches based on technical skills and supporting resume evidence."
        icon={Target}
      >
        {developerMatches.length > 0 ? (
          <div className="space-y-3">
            {developerMatches.map((item, index) => {
              const roleName = getRoleName(item);
              const score = getScore(item);

              const evidence = Array.isArray(item?.matched_evidence)
                ? item.matched_evidence
                : [];

              return (
                <div
                  key={`${roleName}-${index}`}
                  className="p-4 rounded-xl border border-slate-200"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900">
                      {roleName}
                    </h3>

                    {formatScore(score) && (
                      <span className="text-sm font-bold text-emerald-700">
                        Match score: {formatScore(score)}
                      </span>
                    )}
                  </div>

                  {evidence.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {evidence.map((evidenceItem, i) => (
                        <span
                          key={`${evidenceItem}-${i}`}
                          className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                        >
                          {String(evidenceItem)}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-slate-400 mt-3">
                    Weighted resume skill/evidence match. This is not a
                    hiring probability or a measure of skill proficiency.
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            message={
              result.developer_role_matching_status ||
              'No developer role matches were returned.'
            }
          />
        )}
      </SectionCard>

      {/* ROLE SCORES */}
      {scoreEntries.length > 0 && (
        <SectionCard
          title="Role Prediction Scores"
          subtitle="Scores returned by the backend model for the available job roles."
          icon={Target}
        >
          <div className="space-y-4">
            {scoreEntries.map(([role, score]) => (
              <div key={role}>
                <div className="flex justify-between items-center gap-3 mb-1.5">
                  <span className="text-sm font-semibold text-slate-700">
                    {role}
                  </span>

                  <span className="text-xs font-bold text-indigo-700">
                    {formatScore(score)}
                  </span>
                </div>

                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(
                          100,
                          Number(score) <= 1
                            ? Number(score) * 100
                            : Number(score)
                        )
                      )}%`
                    }}
                  />
                </div>
              </div>
            ))}

            <p className="text-xs text-slate-400">
              These are model scores. They should not be interpreted
              as hiring probabilities.
            </p>
          </div>
        </SectionCard>
      )}

      {/* ROLE-BASED SKILL GAP ANALYSIS */}
      <SectionCard
        title="Role-Based Skill Gap Analysis"
        subtitle="Matched and missing skills for the job roles analyzed by the backend."
        icon={Lightbulb}
      >
        {roleAnalysisEntries.length > 0 ? (
          <div className="space-y-5">
            {roleAnalysisEntries.slice(0, 5).map(([role, analysis]) => {

              // IMPORTANT:
              // Backend returns skill information inside
              // analysis.skill_gap_analysis, not directly inside analysis.

              const skillGap = analysis?.skill_gap_analysis || {};

              const matched = Array.isArray(skillGap.matched_skills)
                ? skillGap.matched_skills
                : [];

              const missing = Array.isArray(skillGap.missing_skills)
                ? skillGap.missing_skills
                : [];

              const matchPercentage =
                skillGap.match_percentage ?? null;

              return (
                <div
                  key={role}
                  className="border border-slate-200 rounded-xl p-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {role}
                    </h3>

                    {matchPercentage !== null && (
                      <span className="text-sm font-bold text-indigo-700">
                        {matchPercentage}% skill coverage
                      </span>
                    )}
                  </div>

                  {matchPercentage !== null && (
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden mt-3">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{
                          width: `${Math.max(
                            0,
                            Math.min(100, Number(matchPercentage))
                          )}%`
                        }}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {/* MATCHED SKILLS */}
                    <div>
                      <p className="text-xs font-bold text-emerald-700 mb-2">
                        MATCHED SKILLS ({matched.length})
                      </p>

                      {matched.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {matched.map((skill, i) => (
                            <span
                              key={`${skill}-${i}`}
                              className="text-xs px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-100"
                            >
                              {String(skill)}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <EmptyState message="No matched skills listed." />
                      )}
                    </div>

                    {/* MISSING SKILLS */}
                    <div>
                      <p className="text-xs font-bold text-rose-700 mb-2">
                        SKILLS TO LEARN ({missing.length})
                      </p>

                      {missing.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {missing.map((skill, i) => (
                            <span
                              key={`${skill}-${i}`}
                              className="text-xs px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 border border-rose-100"
                            >
                              {String(skill)}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <EmptyState message="No missing skills listed." />
                      )}
                    </div>
                  </div>

                  {analysis?.interview_questions &&
                    Array.isArray(analysis.interview_questions) && (
                      <p className="text-xs text-slate-400 mt-3">
                        {analysis.interview_questions.length} role-specific
                        interview questions generated.
                      </p>
                    )}
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState message="The backend did not return role-based skill gap information." />
        )}
      </SectionCard>

      {/* RESUME-BASED INTERVIEW QUESTIONS */}
      <SectionCard
        title="Resume-Based Interview Questions"
        subtitle="Questions generated using the technical skills identified in your resume."
        icon={BookOpen}
      >
        {interviewQuestions.length > 0 ? (
          <div className="space-y-3">
            {interviewQuestions.map((item, index) => (
              <div
                key={index}
                className="flex gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="w-7 h-7 shrink-0 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>

                <div>
                  {item?.skill && (
                    <p className="text-xs font-bold text-indigo-700 mb-1">
                      {item.skill}
                    </p>
                  )}

                  <p className="text-sm text-slate-800 leading-relaxed">
                    {typeof item === 'string'
                      ? item
                      : item?.question || 'Question unavailable'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No resume-based interview questions were returned." />
        )}
      </SectionCard>

      {/* FOOTER ACTION */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div>
          <h3 className="font-bold text-slate-900">
            Resume analysis completed
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            Continue to explore job roles using the available analysis results.
          </p>
        </div>

        <button
          onClick={handleContinue}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition shadow-md"
        >
          Continue to Job Roles
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
