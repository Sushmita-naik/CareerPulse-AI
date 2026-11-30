
import React from 'react';
import { Link } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Award,
  ChevronRight,
  Target
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useResume } from '../context/ResumeContext';
import { Card, CardContent, CardFooter } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';

const formatRoleName = (role = '') =>
  role.replaceAll('_', ' ').replace(/\b\w/g, c => c.toUpperCase());

export const DashboardPage = () => {
  const { user } = useAuth();

  const {
    uploadedFile,
    analysisResult,
    selectedRole,
    assessmentResult
  } = useResume();

  const hasAnalysis = Boolean(analysisResult);
  const skills = analysisResult?.extracted_skills || [];
  const roleAnalysis = analysisResult?.all_role_analysis || {};
  const roleScores = analysisResult?.all_role_scores || {};
  const roles = Object.keys(roleAnalysis);

  const activeRole =
    roles.find(r => r.toLowerCase() === (selectedRole || '').toLowerCase()) ||
    roles.find(r => r.toLowerCase() === (analysisResult?.selected_role || '').toLowerCase());

  const assessmentCompleted =
    assessmentResult?.success === true ||
    Array.isArray(assessmentResult?.questionReview);

  const assessmentScore = assessmentCompleted
    ? Number(assessmentResult.score_percentage ?? 0)
    : null;

  const milestones = [
    { name: 'Resume uploaded', completed: Boolean(uploadedFile) },
    { name: 'Resume analyzed', completed: hasAnalysis },
    { name: 'Career role identified', completed: Boolean(activeRole) },
    { name: 'Skill gap reviewed', completed: Boolean(activeRole) },
    { name: 'Assessment completed', completed: assessmentCompleted }
  ];

  const completedMilestones = milestones.filter(m => m.completed).length;

  const stats = [
    {
      label: 'Extracted Skills',
      value: hasAnalysis ? skills.length : '—',
      description: 'From uploaded resume',
      icon: CheckCircle2
    },
    {
      label: 'Career Roles',
      value: hasAnalysis ? roles.length : '—',
      description: 'Analyzed role profiles',
      icon: Briefcase
    },
    {
      label: 'Selected Role',
      value: activeRole ? formatRoleName(activeRole) : '—',
      description: 'Current career target',
      icon: Target
    },
    {
      label: 'Assessment Score',
      value: assessmentCompleted ? `${assessmentScore.toFixed(1)}%` : '—',
      description: assessmentCompleted ? 'Actual assessment result' : 'Not completed',
      icon: Award
    }
  ];

  const topRoles = roles
    .map(role => ({
      name: role,
      score: Number(roleScores[role])
    }))
    .filter(role => Number.isFinite(role.score))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  return (
    <div className="space-y-8 animate-fadeIn">

      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Welcome{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!
            </h1>
            <span className="text-xl">🚀</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Track your resume analysis, career roles, skill gaps and assessment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/upload">
            <Button variant="primary" icon={UploadCloud}>
              Upload Resume
            </Button>
          </Link>

          {hasAnalysis && (
            <Link to="/report">
              <Button variant="outline" icon={FileText}>
                View Report
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Resume Status */}
      <Card className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white border-0 shadow-soft-lg overflow-hidden">
        <CardContent className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold border border-white/10">
              <Sparkles className="w-3.5 h-3.5" />
              CareerPulse AI
            </div>

            <h2 className="text-xl sm:text-2xl font-bold">
              {hasAnalysis
                ? 'Your Resume Analysis'
                : 'Start Your Career Analysis'}
            </h2>

            <p className="text-indigo-100/80 text-sm leading-relaxed">
              {hasAnalysis
                ? `Your resume has been analyzed. ${skills.length} skills were extracted and ${roles.length} career roles were evaluated.`
                : 'Upload your resume to extract skills, explore suitable career roles and identify skill gaps.'}
            </p>

            {uploadedFile && (
              <p className="text-xs text-indigo-200">
                Current file: {uploadedFile.name}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {hasAnalysis ? (
              <>
                <Link to="/analysis">
                  <Button className="bg-white text-indigo-900 hover:bg-indigo-50">
                    View Analysis
                  </Button>
                </Link>
                <Link to="/upload">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    Upload Another
                  </Button>
                </Link>
              </>
            ) : (
              <Link to="/upload">
                <Button className="bg-white text-indigo-900 hover:bg-indigo-50">
                  Upload Resume <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Actual Statistics */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Career Progress Summary
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(stat => {
            const Icon = stat.icon;

            return (
              <Card key={stat.label} className="border-slate-200">
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 uppercase">
                      {stat.label}
                    </span>
                    <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="text-2xl font-extrabold text-slate-900 break-words">
                    {stat.value}
                  </div>

                  <p className="text-xs text-slate-500">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Workflow Progress */}
      <Card className="border-slate-200">
        <CardContent className="p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Your Career Preparation Progress
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Progress is based on completed application steps, not a hiring score.
            </p>
          </div>

          <ProgressBar
            value={(completedMilestones / milestones.length) * 100}
            label={`${completedMilestones} of ${milestones.length} steps completed`}
            color="emerald"
            size="lg"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {milestones.map((item, index) => (
              <div
                key={item.name}
                className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2 ${
                  item.completed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 shrink-0 ${
                  item.completed ? 'text-emerald-600' : 'text-slate-300'
                }`} />
                {item.name}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Career Roles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-600" />
              Career Role Recommendations
            </h2>

            {hasAnalysis && (
              <Link to="/jobs" className="text-xs font-semibold text-indigo-600">
                View All <ChevronRight className="w-3 h-3 inline" />
              </Link>
            )}
          </div>

          {topRoles.length > 0 ? (
            <div className="space-y-3">
              {topRoles.map(role => (
                <Card key={role.name} className="border-slate-200">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-900">
                        {formatRoleName(role.name)}
                      </h3>
                      <span className="text-sm font-bold text-indigo-600">
                        {role.score.toFixed(1)}%
                      </span>
                    </div>

                    <ProgressBar
                      value={Math.min(100, Math.max(0, role.score))}
                      showPercentage={false}
                      size="sm"
                    />

                    <Link
                      to="/skill-gap"
                      className="text-xs text-indigo-600 font-semibold inline-flex items-center gap-1"
                    >
                      Inspect Skill Gap <ArrowRight className="w-3 h-3" />
                    </Link>
                  </CardContent>
                </Card>
              ))}

              <p className="text-xs text-slate-500">
                Scores represent model role matching, not hiring probability.
              </p>
            </div>
          ) : (
            <Card className="border-slate-200">
              <CardContent className="p-6 text-center space-y-3">
                <Briefcase className="w-8 h-8 mx-auto text-slate-400" />
                <p className="text-sm text-slate-500">
                  Career recommendations will appear after resume analysis.
                </p>
                <Link to="/upload">
                  <Button variant="outline" size="sm">Analyze Resume</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Next Steps */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            Continue Your Journey
          </h2>

          <Card className="border-slate-200">
            <CardContent className="p-5 space-y-5">
              <Link to="/upload" className="flex items-center justify-between gap-3 group">
                <div className="flex items-center gap-3">
                  <UploadCloud className="w-5 h-5 text-indigo-600" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Upload Resume</h3>
                    <p className="text-xs text-slate-500">Start or update your analysis</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              <div className="border-t border-slate-100" />

              <Link to="/analysis" className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Resume Analysis</h3>
                    <p className="text-xs text-slate-500">Review extracted information</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              <div className="border-t border-slate-100" />

              <Link to="/skill-gap" className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-indigo-600" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Skill Gap Analysis</h3>
                    <p className="text-xs text-slate-500">Identify skills to improve</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              <div className="border-t border-slate-100" />

              <Link to="/assessment" className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-indigo-600" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Technical Assessment</h3>
                    <p className="text-xs text-slate-500">
                      {assessmentCompleted ? 'Review or retake your assessment' : 'Test your technical knowledge'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              {assessmentCompleted && (
                <>
                  <div className="border-t border-slate-100" />
                  <Link to="/result" className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-emerald-600" />
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">Assessment Result</h3>
                        <p className="text-xs text-slate-500">
                          Actual score: {assessmentScore.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                </>
              )}
            </CardContent>
            <CardFooter className="justify-center text-xs text-slate-500">
              Follow the steps to complete your career preparation.
            </CardFooter>
          </Card>
        </section>
      </div>
    </div>
  );
};
