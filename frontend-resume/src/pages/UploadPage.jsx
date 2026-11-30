
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  Trash2,
  AlertCircle,
  Sparkles,
  Info
} from 'lucide-react';

import { useResume } from '../context/ResumeContext';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { formatBytes } from '../utils/formatters';

const API_URL = 'http://127.0.0.1:8000';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];

export const UploadPage = () => {
  const navigate = useNavigate();

  const {
    setUploadedFile,
    setAnalysisResult
  } = useResume();

  // Store the actual browser File object
  const [fileToAnalyze, setFileToAnalyze] = useState(null);

  // Store file information for display
  const [selectedFile, setSelectedFile] = useState(null);

  const [errorMessage, setErrorMessage] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeStepMessage, setAnalyzeStepMessage] = useState('');

  const fileInputRef = useRef(null);

  // ------------------------------------------
  // STEP 1: VALIDATE AND SELECT FILE
  // ------------------------------------------

  const validateAndSetFile = (file) => {
    setErrorMessage('');

    if (!file) return;

    const fileExtension =
      '.' + file.name.split('.').pop().toLowerCase();

    if (!ALLOWED_EXTENSIONS.includes(fileExtension)) {
      setErrorMessage(
        'Invalid file format. Please upload a PDF or DOCX resume.'
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage(
        `File is too large (${formatBytes(file.size)}). Maximum allowed size is 5 MB.`
      );
      return;
    }

    if (file.size === 0) {
      setErrorMessage('The selected file is empty.');
      return;
    }

    // Keep the actual file for the API request
    setFileToAnalyze(file);

    // Keep metadata for the interface
    const fileObject = {
      name: file.name,
      size: file.size,
      type: file.type || 'application/pdf',
      lastModifiedDate: new Date(
        file.lastModified
      ).toLocaleDateString()
    };

    setSelectedFile(fileObject);
    setUploadProgress(0);

    // Clear previous analysis when a new file is selected
    setAnalysisResult(null);
  };

  // ------------------------------------------
  // STEP 2: FILE INPUT
  // ------------------------------------------

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    validateAndSetFile(file);
  };

  // ------------------------------------------
  // STEP 3: DRAG AND DROP
  // ------------------------------------------

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setIsDragging(false);

    if (e.dataTransfer.files?.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  // ------------------------------------------
  // STEP 4: REMOVE FILE
  // ------------------------------------------

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFileToAnalyze(null);

    setUploadProgress(0);
    setErrorMessage('');

    setUploadedFile(null);
    setAnalysisResult(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // ------------------------------------------
  // STEP 5: REAL BACKEND ANALYSIS
  // ------------------------------------------

  const handleAnalyzeResume = async () => {
    if (!fileToAnalyze) {
      setErrorMessage('Please select a resume first.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage('');
    setUploadProgress(0);

    setAnalyzeStepMessage(
      'Uploading your resume to the CareerLens backend...'
    );

    try {
      // Create multipart form data
      const formData = new FormData();

      formData.append('file', fileToAnalyze);

      setAnalyzeStepMessage(
        'Sending resume to the AI analysis engine...'
      );

      // Send actual resume file to FastAPI
      const response = await fetch(
        `${API_URL}/analyze`,
        {
          method: 'POST',
          body: formData
        }
      );

      setAnalyzeStepMessage(
        'Processing ML predictions and extracting skills...'
      );

      // Read backend response
      const result = await response.json();

      // Handle backend errors
      if (!response.ok) {
        throw new Error(
          result.detail || 'Resume analysis failed.'
        );
      }

      // Validate basic response
      if (!result.extracted_skills) {
        throw new Error(
          'The backend response does not contain extracted skills.'
        );
      }

      // Save real analysis response
      setAnalysisResult(result);

      // Save uploaded file metadata
      setUploadedFile({
        name: fileToAnalyze.name,
        size: fileToAnalyze.size,
        type: fileToAnalyze.type || 'application/pdf',
        lastModifiedDate: new Date(
          fileToAnalyze.lastModified
        ).toLocaleDateString()
      });

      setUploadProgress(100);

      setAnalyzeStepMessage(
        'Analysis completed successfully!'
      );

      // Navigate only after successful analysis
      navigate('/analysis');

    } catch (error) {
      console.error('Resume analysis error:', error);

      if (
        error instanceof TypeError &&
        error.message.toLowerCase().includes('fetch')
      ) {
        setErrorMessage(
          'Cannot connect to the backend. Please make sure your FastAPI server is running at http://127.0.0.1:8000.'
        );
      } else {
        setErrorMessage(
          error.message || 'Something went wrong during resume analysis.'
        );
      }

    } finally {
      setIsAnalyzing(false);
    }
  };

  // ------------------------------------------
  // STEP 6: UI
  // ------------------------------------------

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">

      {/* Header */}
      <div className="space-y-1">

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
          Step 1: Ingestion
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Upload Your Fresher Resume
        </h1>

        <p className="text-sm text-slate-500">
          Upload your resume in PDF or Word format to extract skills,
          calculate job fit, and evaluate career readiness.
        </p>

      </div>

      {/* Error alert */}
      {errorMessage && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3 animate-fadeIn"
        >
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />

          <div className="flex-1">
            <h4 className="font-bold text-rose-900">
              Analysis Error
            </h4>

            <p className="mt-0.5">
              {errorMessage}
            </p>
          </div>
        </div>
      )}

      {/* Upload Card */}
      <Card className="border-slate-200/90 shadow-soft">

        <CardContent className="p-6 sm:p-10 space-y-6">

          {/* Drag and Drop */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => {
              if (!isAnalyzing) {
                fileInputRef.current?.click();
              }
            }}
            className={`
              relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-200
              flex flex-col items-center justify-center space-y-4
              ${
                isDragging
                  ? 'border-indigo-600 bg-indigo-50/70 scale-[1.01]'
                  : 'border-slate-300 hover:border-indigo-400 bg-slate-50/50 hover:bg-slate-50'
              }
            `}
          >

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              className="hidden"
              id="resume-file-input"
              disabled={isAnalyzing}
            />

            <div className="w-16 h-16 rounded-2xl bg-indigo-100/80 text-indigo-600 flex items-center justify-center shadow-inner">
              <UploadCloud className="w-8 h-8" />
            </div>

            <div className="space-y-1">

              <p className="text-base font-bold text-slate-900">
                Drag and drop your resume file here
              </p>

              <p className="text-xs sm:text-sm text-slate-500">
                or{' '}
                <span className="text-indigo-600 font-semibold underline underline-offset-2">
                  browse files
                </span>{' '}
                from your computer
              </p>

            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400 font-medium">

              <span className="px-2 py-0.5 bg-white rounded border border-slate-200 text-slate-600 font-semibold">
                PDF
              </span>

              <span className="px-2 py-0.5 bg-white rounded border border-slate-200 text-slate-600 font-semibold">
                DOCX
              </span>

              <span>
                • Max 5 MB
              </span>

            </div>

          </div>

          {/* Selected File */}
          {selectedFile && (
            <div className="p-4 sm:p-5 rounded-xl border border-indigo-100 bg-indigo-50/30 space-y-3 animate-fadeIn">

              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-3 min-w-0">

                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <FileText className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">

                    <p className="text-sm font-bold text-slate-900 truncate">
                      {selectedFile.name}
                    </p>

                    <p className="text-xs text-slate-500">
                      {formatBytes(selectedFile.size)} • Ready for analysis
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={handleRemoveFile}
                  disabled={isAnalyzing}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Remove file"
                  aria-label="Remove selected file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

              </div>

              {/* Successful analysis progress */}
              {uploadProgress === 100 && (
                <div className="space-y-1 pt-1">

                  <ProgressBar
                    value={100}
                    size="sm"
                    label="Analysis completed successfully"
                    color="emerald"
                  />

                </div>
              )}

            </div>
          )}

          {/* Analysis Loading */}
          {isAnalyzing && (
            <div className="p-4 rounded-xl bg-indigo-900 text-white space-y-3 animate-fadeIn">

              <div className="flex items-center gap-3">

                <Sparkles className="w-5 h-5 text-indigo-300 animate-spin" />

                <div className="text-sm font-semibold">
                  CareerLens AI Analysis in Progress...
                </div>

              </div>

              <p className="text-xs text-indigo-200 font-mono">
                {analyzeStepMessage}
              </p>

            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-100">

            <Button
              variant="primary"
              disabled={!fileToAnalyze || isAnalyzing}
              onClick={handleAnalyzeResume}
              isLoading={isAnalyzing}
              icon={Sparkles}
              iconPosition="right"
              className="w-full sm:w-auto shadow-md shadow-indigo-600/20"
            >
              Analyze Resume
            </Button>

          </div>

        </CardContent>

      </Card>

      {/* Instructions */}
      <Card className="bg-slate-50 border-slate-200">

        <CardContent className="p-5 flex items-start gap-3 text-xs text-slate-600">

          <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />

          <div className="space-y-1">

            <span className="font-semibold text-slate-800">
              What happens after analysis?
            </span>

            <p>
              Your resume will be processed by the CareerLens backend.
              The system extracts technical skills, predicts suitable
              job roles, calculates role-wise skill gaps, and generates
              interview questions based on your resume.
            </p>

          </div>

        </CardContent>

      </Card>

    </div>
  );
};
