"use client"

import { useState, useRef } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
    FileUp,
    Loader2,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    ArrowRight,
    Sparkles,
    FileText
} from "lucide-react"
import { analyzeResumeAction } from "@/actions/cvibe"
import { PageTransition } from "@/components/page-transition"

export default function CVibePage() {
    const [file, setFile] = useState<File | null>(null)
    const [analyzing, setAnalyzing] = useState(false)
    const [result, setResult] = useState<any>(null)
    const [error, setError] = useState<string | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0])
            setError(null)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = () => {
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const droppedFile = e.dataTransfer.files[0]
            if (droppedFile.type === "application/pdf") {
                setFile(droppedFile)
                setError(null)
            } else {
                setError("Please upload a PDF file")
            }
        }
    }

    async function handleAnalyze() {
        if (!file) return

        setAnalyzing(true)
        setError(null)

        try {
            const formData = new FormData()
            formData.append('resume', file)

            const res = await analyzeResumeAction(formData)

            if (res.success) {
                setResult(res.data)
            } else {
                setError(res.error || "Failed to analyze resume")
            }
        } catch (err: any) {
            setError(err.message || "An unexpected error occurred")
        } finally {
            setAnalyzing(false)
        }
    }

    return (
        <PageTransition className="flex flex-1 flex-col gap-6 p-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-white font-funky tracking-tight">C_Vibe</h1>
                <p className="text-muted-foreground">Elevate your resume vibe with AI-powered ATS analysis.</p>
            </div>

            {!result ? (
                <div className="max-w-3xl mx-auto w-full">
                    <GlassCard className={`p-12 border-dashed border-2 transition-all ${isDragging ? 'border-electric-blue bg-electric-blue/5' : 'border-white/10 hover:border-electric-blue/50'}`}>
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className="flex flex-col items-center justify-center cursor-pointer min-h-[250px]"
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept=".pdf"
                            />
                            <div className="p-6 bg-electric-blue/10 rounded-full mb-6 relative">
                                <FileUp className={`w-12 h-12 text-electric-blue ${isDragging ? 'animate-bounce' : ''}`} />
                                <Sparkles className="absolute top-0 right-0 w-6 h-6 text-orange-500 animate-pulse" />
                            </div>

                            {file ? (
                                <div className="text-center">
                                    <p className="text-xl font-bold text-white mb-2">{file.name}</p>
                                    <p className="text-sm text-muted-foreground">Ready to vibe-check your resume</p>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <p className="text-xl font-bold text-white mb-2">
                                        {isDragging ? "Drop it here!" : "Drag & drop your resume"}
                                    </p>
                                    <p className="text-sm text-muted-foreground">PDF only, max 5MB</p>
                                </div>
                            )}
                        </div>

                        {error && (
                            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
                                <AlertCircle className="w-5 h-5" />
                                <p className="text-sm">{error}</p>
                            </div>
                        )}

                        <Button
                            className="w-full mt-8 h-12 bg-electric-blue hover:bg-electric-blue/80 text-white font-bold text-lg"
                            disabled={!file || analyzing}
                            onClick={handleAnalyze}
                        >
                            {analyzing ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Analyzing Vibe...
                                </>
                            ) : (
                                <>
                                    Analyze My Resume <TrendingUp className="ml-2 w-5 h-5" />
                                </>
                            )}
                        </Button>
                    </GlassCard>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Score Card */}
                    <GlassCard className="md:col-span-1 p-8 flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500" variant="glow">
                        <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="currentColor"
                                    strokeWidth="12"
                                    fill="transparent"
                                    strokeDasharray="502"
                                    strokeDashoffset={502 - (502 * result.ats_score) / 100}
                                    className="text-fresh-lime"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-5xl font-bold text-white font-funky">{result.ats_score}</span>
                                <span className="text-sm text-muted-foreground font-bold tracking-widest uppercase">ATS Score</span>
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-2">
                            {result.ats_score > 80 ? "Vibe is Elite!" : result.ats_score > 60 ? "Good Potential" : "Needs More Heat"}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                            {result.ats_score > 80 ? "Your resume is highly optimized for modern tracking systems." : "A few strategic tweaks can significantly boost your interview chances."}
                        </p>

                        <Button
                            variant="outline"
                            className="mt-8 border-white/10 hover:bg-white/5 text-white"
                            onClick={() => { setResult(null); setFile(null); }}
                        >
                            Upload New Resume
                        </Button>
                    </GlassCard>

                    {/* Analysis Details */}
                    <div className="md:col-span-2 flex flex-col gap-6">
                        <GlassCard className="p-8 animate-in fade-in slide-in-from-right-4 duration-500 delay-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-fresh-lime/20 rounded-lg text-fresh-lime">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold text-white">Suggested Improvements</h3>
                            </div>

                            <div className="space-y-4">
                                {result.feedback.map((item: any, i: number) => (
                                    <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-xl group hover:border-electric-blue/30 transition-all">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest ${item.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                                                item.priority === 'Medium' ? 'bg-orange-500/20 text-orange-400' :
                                                    'bg-electric-blue/20 text-electric-blue'
                                                }`}>
                                                {item.category}: {item.priority}
                                            </span>
                                        </div>
                                        <p className="text-white text-sm leading-relaxed">{item.suggestion}</p>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>

                        <GlassCard className="p-8 animate-in fade-in slide-in-from-right-4 duration-500 delay-200">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold text-white">Next Best Action</h3>
                            </div>
                            <p className="text-muted-foreground mb-6">
                                Based on your resume, you should focus on adding more metrics-driven impact statements.
                            </p>
                            <Button className="bg-white/10 hover:bg-white/20 text-white border-0">
                                Refine in AI Chat <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </GlassCard>
                    </div>
                </div>
            )}
        </PageTransition>
    )
}
