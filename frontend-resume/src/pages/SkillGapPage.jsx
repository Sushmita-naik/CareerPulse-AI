
import React, { useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  Target,
  Sparkles,
  ExternalLink,
  Layers,
  Award
} from 'lucide-react';

import { useResume } from '../context/ResumeContext';
import {
  Card,
  CardHeader,
  CardContent
} from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';

const normalizeRole = (value = '') =>
  String(value).toLowerCase().replace(/[_-]/g, ' ').trim();

const getSkills = (value) => {
  if (!Array.isArray(value)) return [];

  return value
    .filter(skill => typeof skill === 'string' && skill.trim())
    .map(skill => skill.trim());
};

const getPercentage = (value) => {
  const percentage = Number(value);

  return Number.isFinite(percentage)
    ? Math.min(100, Math.max(0, percentage))
    : 0;
};

const getRoleData = (roleEntry) => {
  return roleEntry?.skill_gap_analysis || {};
};

const getRoleName = (item) => {
  if (typeof item === 'string') return item;

  return (
    item?.role ||
    item?.job_role ||
    item?.name ||
    item?.title ||
    ''
  );
};

const SkillList = ({ skills, type }) => {
  if (!skills.length) {
    return (
      <p className="text-sm text-slate-500 py-3">
        No skills were returned in this category.
      </p>
    );
  }

  const isMatched = type === 'matched';

  return (
    <div className="flex flex-wrap gap-2 pt-2">
      {skills.map((skill, index) => (
        <span
          key={`${skill}-${index}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold ${
            isMatched
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {isMatched ? (
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          )}

          {skill}
        </span>
      ))}
    </div>
  );
};

export const SkillGapPage = () => {
  const {
    analysisResult,
    selectedRole,
    setSelectedRole
  } = useResume();

  const allRoleAnalysis = analysisResult?.all_role_analysis || {};

  // Convert backend role data into a consistent structure.
  const analyzedRoles = useMemo(() => {
    return Object.entries(allRoleAnalysis).map(([role, entry]) => {
      const data = getRoleData(entry);

      const matchedSkills = getSkills(data.matched_skills);
      const missingSkills = getSkills(data.missing_skills);

      return {
        role,
        entry,
        data,
        matchedSkills,
        missingSkills,
        percentage: getPercentage(data.match_percentage)
      };
    });
  }, [allRoleAnalysis]);

  // Prioritize career roles predicted from the uploaded resume.
  const relevantRoles = useMemo(() => {
    const developerMatches = Array.isArray(
      analysisResult?.developer_role_matches
    )
      ? analysisResult.developer_role_matches
      : [];

    const predictedRoles = Array.isArray(
      analysisResult?.predicted_roles
    )
      ? analysisResult.predicted_roles
      : [];

    const developerRoleNames = developerMatches
      .map(getRoleName)
      .filter(Boolean);

    const predictedRoleNames = predictedRoles
      .map(getRoleName)
      .filter(Boolean);

    // First priority: resume-specific developer role matches.
    const findMatchingRoles = (names) => {
      const normalizedNames = new Set(
        names.map(normalizeRole)
      );

      return analyzedRoles.filter(item =>
        normalizedNames.has(normalizeRole(item.role))
      );
    };

    let matched = findMatchingRoles(developerRoleNames);

    // Second priority: machine-learning predicted roles.
    if (matched.length === 0) {
      matched = findMatchingRoles(predictedRoleNames);
    }

    if (matched.length > 0) {
      return matched.sort(
        (a, b) => b.percentage - a.percentage
      );
    }

    // Last fallback: show the strongest actual skill matches.
    return analyzedRoles
      .filter(item => item.matchedSkills.length >= 2)
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5);

  }, [
    analyzedRoles,
    analysisResult?.developer_role_matches,
    analysisResult?.predicted_roles
  ]);

  // Find the best role based on actual backend skill coverage.
  const bestRole = relevantRoles[0];

  const selectedRoleKey = useMemo(() => {
    if (!relevantRoles.length) return '';

    const existingSelection = relevantRoles.find(
      item =>
        normalizeRole(item.role) === normalizeRole(selectedRole)
    );

    if (existingSelection) {
      return existingSelection.role;
    }

    const backendSelection = relevantRoles.find(
      item =>
        normalizeRole(item.role) ===
        normalizeRole(analysisResult?.selected_role)
    );

    return backendSelection?.role || bestRole?.role || '';
  }, [
    relevantRoles,
    selectedRole,
    analysisResult?.selected_role,
    bestRole
  ]);

  const selectedRoleData = relevantRoles.find(
    item => item.role === selectedRoleKey
  );

  // Keep the shared selected role synchronized.
  useEffect(() => {
    if (selectedRoleKey && selectedRole !== selectedRoleKey) {
      setSelectedRole(selectedRoleKey);
    }
  }, [selectedRoleKey, selectedRole, setSelectedRole]);

  const roleData = selectedRoleData?.data || {};

  const matchedSkills = selectedRoleData?.matchedSkills || [];
  const missingSkills = selectedRoleData?.missingSkills || [];

  const coreMatched = getSkills(roleData.core_skills_matched);
  const coreMissing = getSkills(roleData.core_skills_missing);

  const supportingMatched = getSkills(
    roleData.supporting_skills_matched
  );

  const supportingMissing = getSkills(
    roleData.supporting_skills_missing
  );

  const learningResources = Array.isArray(roleData.learning_resources)
    ? roleData.learning_resources
    : [];

  const matchPercentage = selectedRoleData?.percentage || 0;

  const handleRoleChange = (event) => {
    setSelectedRole(event.target.value);
  };

  // No analysis available.
  if (!analysisResult || analyzedRoles.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <Target className="w-12 h-12 mx-auto text-indigo-500" />

        <h1 className="text-2xl font-bold text-slate-900">
          Skill Gap Analysis
        </h1>

        <p className="text-slate-500">
          Upload and analyze your resume first to see your actual skill-gap results.
        </p>

        <Link to="/upload">
          <Button icon={ArrowRight} iconPosition="right">
            Upload Resume
          </Button>
        </Link>
      </div>
    );
  }

  // Analysis exists, but no matching role data was returned.
  if (!selectedRoleData) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <Target className="w-12 h-12 mx-auto text-indigo-500" />

        <h1 className="text-2xl font-bold text-slate-900">
          Skill Gap Analysis
        </h1>

        <p className="text-slate-500">
          The backend did not return enough matching role data.
          Please check your resume analysis.
        </p>

        <Link to="/analysis">
          <Button>View Resume Analysis</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn pb-12">

      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase">
            Step 4: Diagnostics
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Skill Gap Analysis
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Resume skills compared with career roles predicted for your resume.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <label
            htmlFor="role-select"
            className="text-xs font-bold uppercase text-slate-600"
          >
            Target Role:
          </label>

          <select
            id="role-select"
            value={selectedRoleKey}
            onChange={handleRoleChange}
            className="bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {relevantRoles.map(item => (
              <option key={item.role} value={item.role}>
                {item.role.replace(/_/g, ' ')}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Relevant role count */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-bold text-slate-900">
            Resume-Based Career Matches
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Roles are prioritized using the career predictions for this uploaded resume.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
          {relevantRoles.length} Matching Roles
        </span>
      </div>

      {/* Role selection cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {relevantRoles.map(item => {
          const isSelected = item.role === selectedRoleKey;

          return (
            <button
              key={item.role}
              type="button"
              onClick={() => setSelectedRole(item.role)}
              className={`text-left p-4 rounded-xl border transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">

                <h3 className="font-bold text-slate-900 text-sm">
                  {item.role.replace(/_/g, ' ')}
                </h3>

                {isSelected && (
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
                )}

              </div>

              <p className="text-2xl font-black text-indigo-600 mt-3">
                {item.percentage.toFixed(1)}%
              </p>

              <p className="text-xs text-slate-500 mt-1">
                {item.matchedSkills.length} matched skills
                {' · '}
                {item.missingSkills.length} missing skills
              </p>
            </button>
          );
        })}

      </div>

      {/* Selected role summary */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-50 via-white to-blue-50 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div>
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600" />

            <h2 className="text-lg font-bold text-slate-900">
              Analysis for {roleData.job_role || selectedRoleKey}
            </h2>
          </div>

          <p className="text-sm text-slate-600 mt-2">
            {matchedSkills.length} matched skills and {missingSkills.length} skills not detected in your resume.
          </p>

          <p className="text-xs text-slate-500 mt-1">
            Weighted skill coverage, not hiring probability.
          </p>
        </div>

        <div className="text-right shrink-0">
          <span className="text-xs text-slate-500 font-medium block">
            Skill Coverage
          </span>

          <span className="text-3xl font-black text-indigo-600">
            {matchPercentage.toFixed(2)}%
          </span>
        </div>

      </div>

      {/* Skill coverage */}
      <Card className="border-slate-200">
        <CardContent className="p-5 space-y-3">

          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-800">
              Weighted Skill Coverage
            </h3>

            <span className="text-sm font-bold text-indigo-600">
              {matchPercentage.toFixed(2)}%
            </span>
          </div>

          <ProgressBar
            value={matchPercentage}
            color="indigo"
            size="md"
            showPercentage={false}
          />

        </CardContent>
      </Card>

      {/* Matched and missing skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <Card className="border-emerald-200 shadow-soft">

          <CardHeader
            className="bg-emerald-50/50"
            title="Skills Found in Your Resume"
            subtitle="Skills matched by the backend analysis"
            action={
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                {matchedSkills.length} Matched
              </span>
            }
          />

          <CardContent className="space-y-3">

            <p className="text-xs text-slate-500">
              These skills were identified in your uploaded resume and matched to this role.
            </p>

            <SkillList
              skills={matchedSkills}
              type="matched"
            />

          </CardContent>

        </Card>

        <Card className="border-rose-200 shadow-soft">

          <CardHeader
            className="bg-rose-50/50"
            title="Skills to Learn"
            subtitle="Relevant role skills not detected in your resume"
            action={
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
                {missingSkills.length} Missing
              </span>
            }
          />

          <CardContent className="space-y-3">

            <p className="text-xs text-slate-500">
              These are role-related skills that the backend did not detect in your resume.
            </p>

            <SkillList
              skills={missingSkills}
              type="missing"
            />

          </CardContent>

        </Card>

      </div>

      {/* Core and supporting skills */}
      <Card className="border-slate-200 shadow-soft">

        <CardHeader
          title="Skill Breakdown"
          subtitle="Core and supporting skills for the selected role"
          action={
            <Layers className="w-5 h-5 text-indigo-600" />
          }
        />

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-3">

            <h3 className="font-bold text-slate-800">
              Core Skills
            </h3>

            <p className="text-xs text-slate-500">
              Matched: {coreMatched.length}
              {' | '}
              Missing: {coreMissing.length}
            </p>

            <SkillList
              skills={coreMatched}
              type="matched"
            />

            <SkillList
              skills={coreMissing}
              type="missing"
            />

          </div>

          <div className="space-y-3">

            <h3 className="font-bold text-slate-800">
              Supporting Skills
            </h3>

            <p className="text-xs text-slate-500">
              Matched: {supportingMatched.length}
              {' | '}
              Missing: {supportingMissing.length}
            </p>

            <SkillList
              skills={supportingMatched}
              type="matched"
            />

            <SkillList
              skills={supportingMissing}
              type="missing"
            />

          </div>

        </CardContent>

      </Card>

      {/* Learning resources */}
      <div className="space-y-4">

        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            Recommended Learning Resources
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Learning resources returned by the backend for the selected role.
          </p>
        </div>

        {learningResources.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

            {learningResources.map((resource, index) => (
              <Card
                key={`${resource.skill || 'resource'}-${index}`}
                className="border-slate-200"
              >
                <CardContent className="p-5 space-y-3">

                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-600">
                    <Sparkles className="w-4 h-4" />
                    {resource.skill || 'Learning Resource'}
                  </div>

                  <h3 className="font-bold text-slate-900">
                    {resource.title || 'Learning Resource'}
                  </h3>

                  {resource.url && (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      Open Resource
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                </CardContent>
              </Card>
            ))}

          </div>

        ) : (

          <Card>
            <CardContent className="p-5 text-sm text-slate-500">
              No learning resources were returned for this role.
            </CardContent>
          </Card>

        )}

      </div>

      {/* Assessment CTA */}
      <div className="p-6 bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl shadow-soft-lg flex flex-col sm:flex-row items-center justify-between gap-6">

        <div className="space-y-2 max-w-xl text-center sm:text-left">

          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300">
            <Award className="w-4 h-4" />
            Next Phase: Skill Verification
          </div>

          <h3 className="text-xl font-bold text-white">
            Ready to test your technical knowledge?
          </h3>

          <p className="text-sm text-indigo-100/80">
            Take a technical assessment based on your uploaded resume and selected career role.
          </p>

        </div>

        <Link to="/assessment" className="w-full sm:w-auto shrink-0">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-white text-indigo-900 hover:bg-indigo-50 font-bold"
            icon={ArrowRight}
            iconPosition="right"
          >
            Start Assessment
          </Button>
        </Link>

      </div>

    </div>
  );
};
