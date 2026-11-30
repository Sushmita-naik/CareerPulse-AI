
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Target,
  Info,
  BrainCircuit,
  CheckCircle,
  AlertCircle,
  ArrowRight
} from 'lucide-react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import { useResume } from '../context/ResumeContext';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { getScoreBadgeStyle } from '../utils/formatters';

export const JobsPage = () => {
  const navigate = useNavigate();

  const {
    analysisResult,
    selectedRole,
    setSelectedRole
  } = useResume();

  // Read actual backend response
  const roleAnalysis = analysisResult?.all_role_analysis || {};

  // Backend structure:
  // all_role_analysis[roleName].skill_gap_analysis
  const roles = Object.entries(roleAnalysis)
    .map(([roleName, details]) => {
      const gap = details?.skill_gap_analysis || {};

      return {
        id: roleName,
        title: roleName,
        matchPercentage: Number(gap.match_percentage ?? 0),
        matchedSkills: gap.matched_skills || [],
        missingSkills: gap.missing_skills || [],
        coreSkillsMatched: gap.core_skills_matched || [],
        coreSkillsMissing: gap.core_skills_missing || [],
        supportingSkillsMatched: gap.supporting_skills_matched || [],
        supportingSkillsMissing: gap.supporting_skills_missing || [],
        scoreType: gap.score_type || 'Weighted skill coverage',
        learningResources: gap.learning_resources || []
      };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  // Read ML predictions separately
  const predictedRoles = Array.isArray(analysisResult?.predicted_roles)
    ? analysisResult.predicted_roles
    : [];

  const getPredictedRoleName = (role) => {
    if (typeof role === 'string') return role;

    return (
      role?.role ||
      role?.job_role ||
      role?.title ||
      role?.name ||
      'Unknown role'
    );
  };

  const handleSelectRoleAndProceed = (roleName) => {
    setSelectedRole(roleName);
    navigate('/skill-gap');
  };

  // No analysis available
  if (!analysisResult) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 mx-auto text-amber-500" />

        <h1 className="text-2xl font-bold text-slate-900">
          Resume Analysis Required
        </h1>

        <p className="text-slate-500">
          Upload and analyze your resume before viewing job recommendations.
        </p>

        <Link to="/upload">
          <Button>Upload Resume</Button>
        </Link>
      </div>
    );
  }

  // No role analysis available
  if (roles.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 mx-auto text-amber-500" />

        <h1 className="text-2xl font-bold text-slate-900">
          No Role Analysis Available
        </h1>

        <p className="text-slate-500">
          The backend did not return role-wise skill-gap information.
          Please analyze your resume again.
        </p>

        <Link to="/analysis">
          <Button>View Resume Analysis</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn pb-12">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
            Step 3: Resume Skill Match
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Recommended Job Roles
          </h1>

          <p className="text-sm text-slate-500">
            Role-wise compatibility calculated from your actual resume skills.
          </p>
        </div>

        <Link to="/analysis">
          <Button variant="secondary">
            Back to Resume Analysis
          </Button>
        </Link>
      </div>

      {/* Information notice */}
      <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-3">
        <Info className="w-5 h-5 shrink-0 mt-0.5" />

        <div className="text-sm">
          <span className="font-bold block">
            Actual backend-generated results
          </span>

          Match percentages represent weighted skill coverage.
          They are not hiring probabilities or guarantees of employment.
        </div>
      </div>

      {/* ML predictions */}
      {predictedRoles.length > 0 && (
        <Card className="border-slate-200">
          <CardHeader
            title="ML Predicted Career Roles"
            subtitle="Predictions returned by the trained machine learning model."
          />

          <CardContent>
            <div className="flex flex-wrap gap-2">
              {predictedRoles.map((role, index) => {
                const roleName = getPredictedRoleName(role);

                return (
                  <span
                    key={`${roleName}-${index}`}
                    className="px-3 py-2 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-sm font-semibold"
                  >
                    <BrainCircuit className="w-4 h-4 inline mr-1" />
                    {roleName}
                  </span>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Role comparison chart */}
      <Card className="border-slate-200">
        <CardHeader
          title="Role Compatibility Overview"
          subtitle="Comparison of resume skill coverage across evaluated roles."
        />

        <CardContent>
          <div className="h-80 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={roles.slice(0, 10).map(role => ({
                  role: role.title,
                  match: role.matchPercentage
                }))}
                margin={{
                  top: 10,
                  right: 20,
                  left: 0,
                  bottom: 45
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="role"
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                  height={75}
                  tick={{ fontSize: 10 }}
                />

                <YAxis
                  domain={[0, 100]}
                  unit="%"
                />

                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(1)}%`,
                    'Skill Coverage'
                  ]}
                />

                <Bar
                  dataKey="match"
                  name="Resume Skill Coverage"
                  fill="#6366f1"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Role cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Role-wise Resume Analysis
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {roles.map((role) => {
            const badge = getScoreBadgeStyle(role.matchPercentage);
            const isSelected = selectedRole === role.id;

            const matchedSkills = [
              ...new Set([
                ...role.coreSkillsMatched,
                ...role.supportingSkillsMatched,
                ...role.matchedSkills
              ])
            ];

            const missingSkills = [
              ...new Set([
                ...role.coreSkillsMissing,
                ...role.supportingSkillsMissing,
                ...role.missingSkills
              ])
            ];

            return (
              <Card
                key={role.id}
                hoverEffect
                className={`border transition-all duration-200 ${
                  isSelected
                    ? 'ring-2 ring-indigo-600 border-indigo-600'
                    : 'border-slate-200'
                }`}
              >
                <CardContent className="p-6 space-y-4">

                  {/* Title and score */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {role.title}
                      </h3>

                      {isSelected && (
                        <span className="text-xs font-bold text-indigo-600">
                          Active Target
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-sm font-extrabold px-3 py-1 rounded-full border ${
                        badge.bg
                      } ${badge.text} ${badge.border}`}
                    >
                      {role.matchPercentage.toFixed(1)}% Match
                    </span>
                  </div>

                  {/* Progress */}
                  <div className="space-y-1">
                    <ProgressBar
                      value={Math.max(
                        0,
                        Math.min(100, role.matchPercentage)
                      )}
                      color={
                        role.matchPercentage >= 80
                          ? 'emerald'
                          : role.matchPercentage >= 50
                          ? 'amber'
                          : 'orange'
                      }
                      size="md"
                      showPercentage={false}
                    />

                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Resume skill coverage</span>
                      <span>{badge.label}</span>
                    </div>
                  </div>

                  {/* Matched skills */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                      <CheckCircle className="w-4 h-4" />
                      Matched Skills ({matchedSkills.length})
                    </div>

                    {matchedSkills.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {matchedSkills.map((skill, index) => (
                          <span
                            key={`${skill}-${index}`}
                            className="text-xs px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">
                        No matched skills listed.
                      </p>
                    )}
                  </div>

                  {/* Missing skills */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-amber-700">
                      <Target className="w-4 h-4" />
                      Skills to Improve ({missingSkills.length})
                    </div>

                    {missingSkills.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {missingSkills.map((skill, index) => (
                          <span
                            key={`${skill}-${index}`}
                            className="text-xs px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">
                        No missing skills listed.
                      </p>
                    )}
                  </div>

                  {/* Score explanation */}
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500">
                      Score source: {role.scoreType}
                    </p>
                  </div>

                  {/* Select role */}
                  <div className="pt-2">
                    <Button
                      variant={isSelected ? 'primary' : 'outline'}
                      className="w-full"
                      onClick={() =>
                        handleSelectRoleAndProceed(role.id)
                      }
                      icon={Target}
                      iconPosition="left"
                    >
                      {isSelected
                        ? 'Inspect Skill Gap (Selected)'
                        : `Analyze Skill Gap for ${role.title}`}
                    </Button>
                  </div>

                </CardContent>
              </Card>
            );
          })}

        </div>
      </div>

      {/* Continue */}
      <div className="flex justify-end pt-2">
        <Button
          onClick={() => navigate('/skill-gap')}
          icon={ArrowRight}
          iconPosition="right"
        >
          Continue to Skill Gap Analysis
        </Button>
      </div>

    </div>
  );
};
