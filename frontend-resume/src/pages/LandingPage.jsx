
import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Briefcase,
  Target,
  CheckCircle,
  HelpCircle,
  Download,
  BookOpen,
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react';

import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { useAuth } from '../context/AuthContext';

export const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: FileText,
      title: 'Resume Parsing',
      description:
        'Upload a PDF or DOCX resume to extract technical skills and analyse your career profile.',
      badge: 'Step 1'
    },
    {
      icon: Briefcase,
      title: 'Job Role Prediction',
      description:
        'Use machine learning and resume evidence matching to identify job roles relevant to your technical skills.',
      badge: 'Step 2'
    },
    {
      icon: Target,
      title: 'Skill Gap Analysis',
      description:
        'Compare your extracted skills against role-specific requirements and identify areas to improve.',
      badge: 'Step 3'
    },
    {
      icon: HelpCircle,
      title: 'Technical Assessment',
      description:
        'Evaluate your technical knowledge through interactive questions and review your assessment performance.',
      badge: 'Step 4'
    },
    {
      icon: Download,
      title: 'Career Report',
      description:
        'Bring together your resume analysis, role matches, skill gaps and assessment results in a career report.',
      badge: 'Step 5'
    },
    {
      icon: BookOpen,
      title: 'Learning Recommendations',
      description:
        'Explore learning resources that can help you develop the skills required for your target career roles.',
      badge: 'Continuous'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Upload Your Resume',
      desc: 'Upload your PDF or DOCX resume (up to 5MB) for automated text extraction and technical skill analysis.'
    },
    {
      number: '02',
      title: 'Review Your Analysis',
      desc: 'Explore extracted technical skills, predicted career roles and your compatibility with different job profiles.'
    },
    {
      number: '03',
      title: 'Identify Skill Gaps',
      desc: 'Compare your current skills with role-specific requirements and explore technical assessment opportunities.'
    },
    {
      number: '04',
      title: 'Build Your Career Report',
      desc: 'Review your career analysis and assessment performance to understand your strengths and improvement areas.'
    }
  ];

  const targetRoles = [
    {
      name: 'Data Analyst',
      match: 'Role Analysis',
      tag: 'Analytical Skills',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-800'
    },
    {
      name: 'ML Engineer',
      match: 'Role Analysis',
      tag: 'Machine Learning',
      color: 'border-amber-200 bg-amber-50/50 text-amber-800'
    },
    {
      name: 'Data Scientist',
      match: 'Role Analysis',
      tag: 'Data Science',
      color: 'border-indigo-200 bg-indigo-50/50 text-indigo-800'
    },
    {
      name: 'Python Developer',
      match: 'Role Analysis',
      tag: 'Development',
      color: 'border-orange-200 bg-orange-50/50 text-orange-800'
    }
  ];

  return (
    <div className="space-y-24 pb-20">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-16 lg:pb-24 bg-gradient-to-b from-indigo-50/60 via-white to-slate-50">

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] opacity-70" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 border border-indigo-200 text-xs font-semibold text-indigo-800 shadow-xs animate-fadeIn">
            <Sparkles
              className="w-4 h-4 text-indigo-600 animate-spin"
              style={{ animationDuration: '6s' }}
            />
            <span>
              AI-Powered Career Readiness For College Graduates & Freshers
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-[1.15]">
            Bridging the Gap Between{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-brand-500">
              College Degrees
            </span>{' '}
            & Industry Hiring
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Upload your resume to discover relevant job role compatibility,
            identify technical skill gaps, evaluate your competencies through
            interactive assessments, and explore your career readiness.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">

            <Link
              to={isAuthenticated ? '/upload' : '/signup'}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto shadow-lg shadow-indigo-600/25"
                icon={ArrowRight}
                iconPosition="right"
              >
                Start Free Career Assessment
              </Button>
            </Link>

            <Link
              to={isAuthenticated ? '/dashboard' : '/login'}
              className="w-full sm:w-auto"
            >
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Dashboard
              </Button>
            </Link>

          </div>

          {/* PLATFORM CAPABILITIES */}
          <div className="pt-10 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-slate-200/80 text-left">

            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/60 shadow-card">
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600">
                AI
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                Resume Analysis
              </div>
            </div>

            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/60 shadow-card">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                ML
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                Job Role Prediction
              </div>
            </div>

            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/60 shadow-card">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                Skills
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                Skill Gap Analysis
              </div>
            </div>

            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/60 shadow-card">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                PDF
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                Career Reporting
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECT INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="lg:col-span-7 space-y-4">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
              Project Introduction
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Fresher Career Readiness Needs Precision AI
            </h2>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              College graduates often struggle to identify which technical
              skills are relevant to their target jobs. Traditional resumes
              may not clearly communicate their technical strengths or
              highlight the competencies they need to improve.
            </p>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              <strong>CareerPulse AI</strong> helps freshers understand their
              career readiness through resume text extraction, technical
              skill identification, machine learning-based role prediction,
              skill gap analysis and technical assessments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-700 font-medium">

              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Resume-based skill identification</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Transparent role matching</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Role-specific skill gap analysis</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Technical readiness assessment</span>
              </div>

            </div>
          </div>

          {/* CAREERPULSE PIPELINE */}
          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-xl p-6 sm:p-8 space-y-5 shadow-xl">

            <div className="flex items-center justify-between border-b border-white/10 pb-4">

              <span className="text-xs uppercase tracking-wider text-indigo-300 font-semibold">
                CareerPulse AI Pipeline
              </span>

              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Ready
              </span>

            </div>

            <div className="space-y-4 font-mono text-xs">

              <div className="flex items-center gap-2 text-emerald-400">
                <span>[01]</span>
                <span>Resume text extraction</span>
              </div>

              <div className="flex items-center gap-2 text-indigo-300">
                <span>[02]</span>
                <span>Technical skill identification</span>
              </div>

              <div className="flex items-center gap-2 text-amber-300">
                <span>[03]</span>
                <span>Machine learning role prediction</span>
              </div>

              <div className="flex items-center gap-2 text-blue-300">
                <span>[04]</span>
                <span>Role-specific skill gap analysis</span>
              </div>

              <div className="flex items-center gap-2 text-emerald-300">
                <span>[05]</span>
                <span>Career readiness assessment</span>
              </div>

            </div>

            <div className="pt-2">
              <Link
                to={isAuthenticated ? '/upload' : '/signup'}
              >
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full text-indigo-950 font-semibold"
                  icon={ChevronRight}
                  iconPosition="right"
                >
                  Start Resume Analysis
                </Button>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
      >

        <div className="text-center space-y-3 max-w-3xl mx-auto">

          <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md inline-block">
            Comprehensive Suite
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Six Built-in Modules for Complete Placement Readiness
          </h2>

          <p className="text-slate-600 text-base">
            Everything a fresher needs to understand their technical
            strengths, identify skill gaps and prepare for industry roles.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

          {features.map((item, idx) => {
            const Icon = item.icon;

            return (
              <Card key={idx} hoverEffect className="group">

                <CardContent className="space-y-4">

                  <div className="flex items-center justify-between">

                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {item.badge}
                    </span>

                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                </CardContent>
              </Card>
            );
          })}

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-slate-900 text-white py-20"
      >

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          <div className="text-center space-y-3 max-w-2xl mx-auto">

            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 border border-indigo-800 px-3 py-1 rounded-md">
              Simple 4-Step Process
            </span>

            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              How CareerPulse AI Works
            </h2>

            <p className="text-slate-400 text-base">
              A structured journey from resume upload to actionable
              career insights.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">

            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative space-y-4 bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80"
              >

                <div className="text-4xl font-black text-indigo-400/30">
                  {step.number}
                </div>

                <h3 className="text-lg font-bold text-white">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </p>

              </div>
            ))}

          </div>

          <div className="text-center pt-6">

            <Link to={isAuthenticated ? '/upload' : '/signup'}>
              <Button
                size="lg"
                variant="primary"
                icon={ArrowRight}
                iconPosition="right"
              >
                Analyse Your Resume
              </Button>
            </Link>

          </div>

        </div>
      </section>

      {/* TARGET CAREER ROLES */}
      <section
        id="roles"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">

          <div>

            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md">
              Career Opportunities
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Explore Target Fresher Roles
            </h2>

          </div>

          <Link
            to="/jobs"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            Explore career roles
            <ChevronRight className="w-4 h-4" />
          </Link>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {targetRoles.map((role, idx) => (

            <div
              key={idx}
              className={`p-6 rounded-xl border ${role.color} shadow-card space-y-3`}
            >

              <div className="flex items-center justify-between">

                <span className="text-xs font-bold uppercase tracking-wider">
                  {role.tag}
                </span>

                <span className="text-xs font-extrabold">
                  {role.match}
                </span>

              </div>

              <h4 className="text-lg font-bold text-slate-900">
                {role.name}
              </h4>

              <p className="text-xs text-slate-600">
                Compare your resume skills with the requirements of this
                career role.
              </p>

            </div>

          ))}

        </div>
      </section>

      {/* BOTTOM CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-brand-500 p-8 sm:p-14 text-white text-center space-y-6 shadow-xl shadow-indigo-500/20">

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Discover Your Placement Readiness?
          </h2>

          <p className="text-indigo-100 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Upload your resume and explore AI-powered career analysis,
            machine learning role predictions and technical skill gap insights.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">

            <Link
              to={isAuthenticated ? '/upload' : '/signup'}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-indigo-900 hover:bg-indigo-50 font-bold shadow-md"
              >
                Get Started Free
              </Button>
            </Link>

            <Link
              to="/dashboard"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white/40 text-white hover:bg-white/10"
              >
                View Dashboard
              </Button>
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
};
