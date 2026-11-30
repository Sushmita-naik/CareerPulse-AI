
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';

const loginSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),

  password: z.string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(/\d/, 'Password must contain at least one number')
});

export const LoginPage = () => {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    setServerError('');

    try {
      await login(data.email.trim(), data.password);
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(
        err.message || 'Login failed. Please check your credentials.'
      );
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50">

      <div className="w-full max-w-md space-y-6">

        {/* Brand header */}
        <div className="text-center space-y-2">

          <Link to="/" className="inline-flex items-center gap-2 group">

            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>

            <span className="font-extrabold text-slate-900 tracking-tight text-xl">
              CareerPulse AI
            </span>

          </Link>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back!
          </h2>

          <p className="text-xs sm:text-sm text-slate-500">
            Sign in to access your resume analysis, tests, and career reports.
          </p>

        </div>

        {/* Login Card */}
        <Card className="shadow-soft-lg border-slate-200">

          <CardContent className="p-6 sm:p-8 space-y-6">

            {/* Error message */}
            {serverError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />

                <div className="flex-1 font-medium">
                  {serverError}
                </div>
              </div>
            )}

            {/* Login form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >

              <Input
                label="Email Address"
                id="email"
                type="email"
                placeholder="Enter your email address"
                icon={Mail}
                error={errors.email?.message}
                required
                autoComplete="email"
                {...register('email')}
              />

              <div>

                <Input
                  label="Password"
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  icon={Lock}
                  error={errors.password?.message}
                  required
                  autoComplete="current-password"
                  endAdornment={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600 focus:outline-none"
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  }
                  {...register('password')}
                />

              </div>

              <Button
                type="submit"
                className="w-full shadow-md shadow-indigo-600/20"
                isLoading={isSubmitting}
                size="md"
              >
                Sign In to Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

            </form>

          </CardContent>

        </Card>

        {/* Signup prompt */}
        <p className="text-center text-xs sm:text-sm text-slate-600">
          Don't have an account yet?{' '}

          <Link
            to="/signup"
            className="font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
          >
            Sign up free
          </Link>
        </p>

        <p className="text-center text-xs text-slate-400">
          Your career journey starts here.
        </p>

      </div>

    </div>
  );
};
