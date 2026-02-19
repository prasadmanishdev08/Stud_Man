'use client';

import { useState } from 'react';
import { Upload, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeResume } from '@/actions/jobs';
import ReactMarkdown from 'react-markdown';

interface AnalysisResult {
  score: number;
  missingKeywords: string[];
  improvements: string[];
  summary: string;
}

export function ResumeUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setError(null);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await analyzeResume(formData);
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.error || 'Failed to analyze resume');
      }
    } catch (_err) {
      console.error('Fetch error:', _err);
      setError(_err instanceof Error ? _err.message : 'An unexpected network error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>AI Resume Analysis</CardTitle>
          <CardDescription>
            Upload your resume (PDF) to get an instant ATS score and actionable feedback.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            <div 
              className={`
                border-2 border-dashed rounded-lg p-10 w-full text-center cursor-pointer transition-all duration-200
                ${file ? 'border-green-500 bg-green-500/5' : 'border-slate-300 hover:border-electric-blue hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}
              `}
              onClick={() => document.getElementById('resume-upload')?.click()}
            >
              <input
                id="resume-upload"
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={handleFileChange}
              />
              <div className="flex flex-col items-center gap-2">
                {file ? (
                  <>
                    <FileText className="h-10 w-10 text-green-500" />
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">
                      {file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">Click to change file</p>
                  </>
                ) : (
                  <>
                    <Upload className="h-10 w-10 text-slate-400 mb-2 group-hover:text-electric-blue" />
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Click to upload resume (PDF)
                    </p>
                    <p className="text-xs text-muted-foreground">
                      or drag and drop here
                    </p>
                  </>
                )}
              </div>
            </div>

            <Button 
              onClick={handleAnalyze} 
              disabled={!file || isAnalyzing} 
              className="w-full sm:w-auto bg-electric-blue text-white hover:bg-electric-blue/90"
            >
              {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isAnalyzing ? 'Analyzing Resume...' : 'Analyze Resume'}
            </Button>
          </div>
          {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        </CardContent>
      </Card>

      {result && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>ATS Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-6">
              <div className="relative flex items-center justify-center">
                <svg className="h-32 w-32 transform -rotate-90">
                  <circle
                    className="text-slate-200 dark:text-slate-800"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="58"
                    cx="64"
                    cy="64"
                  />
                  <circle
                    className={`${
                      result.score >= 70 ? 'text-green-500' : result.score >= 50 ? 'text-yellow-500' : 'text-red-500'
                    }`}
                    strokeWidth="8"
                    strokeDasharray={365}
                    strokeDashoffset={365 - (365 * result.score) / 100}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="58"
                    cx="64"
                    cy="64"
                  />
                </svg>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl font-bold">
                  {result.score}
                </div>
              </div>
              <p className="mt-4 text-center text-sm text-muted-foreground">
                {result.score >= 70 ? 'Great job! Your resume is well-optimized.' : 
                 result.score >= 50 ? 'Good start, but needs some improvements.' : 
                 'Needs significant optimization for ATS.'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Key Improvements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5" />
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Missing Keywords</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="flex flex-wrap gap-2">
                 {result.missingKeywords.map((keyword, index) => (
                   <span key={index} className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-0.5 text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-50">
                     {keyword}
                   </span>
                 ))}
                 {result.missingKeywords.length === 0 && (
                    <p className="text-sm text-muted-foreground">No critical missing keywords detected!</p>
                 )}
               </div>
            </CardContent>
          </Card>
          
           <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Detailed Feedback</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="prose dark:prose-invert text-sm max-w-none">
                <ReactMarkdown>{result.summary}</ReactMarkdown>
               </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
