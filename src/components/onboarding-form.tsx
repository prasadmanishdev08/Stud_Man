'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/glass-card'
import { saveStudentContext, type OnboardingState } from '@/actions/onboarding'
import { useFormState } from 'react-dom'

const initialState: OnboardingState = {
  message: '',
  success: false
}

export default function OnboardingForm() {
  const [step, setStep] = useState(1)
  // useFormState hook to handle server action state
  const [state, formAction] = useFormState(saveStudentContext, initialState)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  
  // Central State for all fields
  const [formData, setFormData] = useState({
    current_year: '',
    semester: '',
    branch: '',
    target_role: '',
    target_companies: '',
    risk_appetite: 'balanced'
  })

  // Update helper
  const updateData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }))
    // Clear error when user types
    if (error) setError('')
  }

  // Effect to handle server errors
  useEffect(() => {
    if (state?.message) {
      setError(state.message)
      setIsSubmitting(false)
    }
  }, [state])

  const validateStep = (currentStep: number) => {
    setError('')
    if (currentStep === 1) {
      if (!formData.current_year) return "Please select your Current Year"
      if (!formData.semester) return "Please select your Semester"
      if (!formData.branch || formData.branch.trim().length < 2) return "Please enter your Branch/Major"
    }
    if (currentStep === 2) {
      if (!formData.target_role) return "Please select a Target Role"
    }
    return null
  }

  const nextStep = () => {
    const errorMsg = validateStep(step)
    if (errorMsg) {
      setError(errorMsg)
      return
    }
    setStep(s => s + 1)
  }

  const prevStep = () => {
    setError('')
    setStep(s => s - 1)
  }

  return (
    <div className="w-full max-w-lg mx-auto relative z-10">
      <form action={formAction} onSubmit={() => setIsSubmitting(true)}>
        
        {/* Hidden Inputs to ensure data is submitted even if UI component is unmounted */}
        <input type="hidden" name="current_year" value={formData.current_year} />
        <input type="hidden" name="semester" value={formData.semester} />
        <input type="hidden" name="branch" value={formData.branch} />
        <input type="hidden" name="target_role" value={formData.target_role} />
        <input type="hidden" name="target_companies" value={formData.target_companies} />
        <input type="hidden" name="risk_appetite" value={formData.risk_appetite} />

        <AnimatePresence mode="wait">
          
          {/* Step 1: The Basics */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-8 space-y-6" variant="glow">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-funky text-white">Let&apos;s get to know you.</h2>
                  <p className="text-muted-foreground">To be a smart manager, I need your academic context.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className={!formData.current_year && error ? "text-red-400" : ""}>Year</Label>
                    <Select name="current_year_ui" value={formData.current_year} onValueChange={(v) => updateData('current_year', v)} required>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                            <SelectValue placeholder="Select Year" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                            {[1, 2, 3, 4, 5].map(y => <SelectItem key={y} value={y.toString()}>Year {y}</SelectItem>)}
                        </SelectContent>
                    </Select>
                  </div>
                   <div className="space-y-2">
                    <Label className={!formData.semester && error ? "text-red-400" : ""}>Semester</Label>
                    <Select name="semester_ui" value={formData.semester} onValueChange={(v) => updateData('semester', v)} required>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                            <SelectValue placeholder="Select Sem" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => <SelectItem key={s} value={s.toString()}>Sem {s}</SelectItem>)}
                        </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="branch" className={(!formData.branch || formData.branch.length < 2) && error ? "text-red-400" : ""}>Major / Branch</Label>
                    <Input 
                        id="branch" 
                        value={formData.branch}
                        onChange={(e) => updateData('branch', e.target.value)}
                        placeholder="e.g. Computer Science" 
                        required 
                        className="bg-white/5 border-white/10" 
                    />
                </div>

                {error && step === 1 && (
                  <div className="text-red-400 text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> {error}
                  </div>
                )}

                <div className="pt-4 flex justify-end">
                  <Button type="button" onClick={nextStep} className="bg-electric-blue hover:bg-electric-blue/80 text-white group">
                    Next <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Step 2: The Goal */}
          {step === 2 && (
             <motion.div
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-8 space-y-6" variant="glow">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-funky text-white">What&apos;s the Dream?</h2>
                  <p className="text-muted-foreground">I&apos;ll tailor your roadmap based on your target role.</p>
                </div>

                 <div className="space-y-2">
                    <Label htmlFor="target_role" className={!formData.target_role && error ? "text-red-400" : ""}>Target Role</Label>
                    <Select name="target_role_ui" value={formData.target_role} onValueChange={(v) => updateData('target_role', v)} required>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                            <SelectValue placeholder="Select Role" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                            <SelectItem value="frontend">Frontend Engineer</SelectItem>
                            <SelectItem value="backend">Backend Engineer</SelectItem>
                            <SelectItem value="fullstack">Full Stack Developer</SelectItem>
                            <SelectItem value="mobile">Mobile App Dev</SelectItem>
                            <SelectItem value="ai_ml">AI / ML Engineer</SelectItem>
                            <SelectItem value="data">Data Scientist</SelectItem>
                            <SelectItem value="cloud">Cloud / DevOps</SelectItem>
                            <SelectItem value="pm">Product Manager</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="companies">Dream Companies (Comma separated)</Label>
                    <Input 
                        id="companies" 
                        value={formData.target_companies}
                        onChange={(e) => updateData('target_companies', e.target.value)}
                        placeholder="e.g. Google, Amazon, OpenAI" 
                        className="bg-white/5 border-white/10" 
                    />
                </div>

                {error && step === 2 && (
                  <div className="text-red-400 text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> {error}
                  </div>
                )}

                <div className="pt-4 flex justify-between">
                  <Button type="button" variant="ghost" onClick={prevStep}>Back</Button>
                  <Button type="button" onClick={nextStep} className="bg-electric-blue hover:bg-electric-blue/80 text-white group">
                     Next <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          )}

           {/* Step 3: The Personality */}
           {step === 3 && (
             <motion.div
              key="step3"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-8 space-y-6" variant="glow">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-funky text-white">Strategy Mode</h2>
                  <p className="text-muted-foreground">How aggressive should I be with advice?</p>
                </div>

                 <div className="space-y-4">
                    <Label>Risk Appetite</Label>
                    <div className="grid grid-cols-3 gap-2">
                        <label className="cursor-pointer">
                            <input 
                                type="radio" 
                                name="risk_appetite_ui" 
                                value="low" 
                                checked={formData.risk_appetite === 'low'}
                                onChange={() => updateData('risk_appetite', 'low')}
                                className="peer sr-only" 
                            />
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 peer-checked:border-fresh-lime peer-checked:bg-fresh-lime/10 transition-all text-center">
                                <div className="text-2xl mb-2">🛡️</div>
                                <div className="text-sm font-bold text-white">Safe</div>
                            </div>
                        </label>
                         <label className="cursor-pointer">
                            <input 
                                type="radio" 
                                name="risk_appetite_ui" 
                                value="balanced" 
                                checked={formData.risk_appetite === 'balanced'}
                                onChange={() => updateData('risk_appetite', 'balanced')}
                                className="peer sr-only" 
                            />
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 peer-checked:border-electric-blue peer-checked:bg-electric-blue/10 transition-all text-center">
                                <div className="text-2xl mb-2">⚖️</div>
                                <div className="text-sm font-bold text-white">Balanced</div>
                            </div>
                        </label>
                         <label className="cursor-pointer">
                            <input 
                                type="radio" 
                                name="risk_appetite_ui" 
                                value="high" 
                                checked={formData.risk_appetite === 'high'}
                                onChange={() => updateData('risk_appetite', 'high')}
                                className="peer sr-only" 
                            />
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 peer-checked:border-purple-500 peer-checked:bg-purple-500/10 transition-all text-center">
                                <div className="text-2xl mb-2">🚀</div>
                                <div className="text-sm font-bold text-white">Aggressive</div>
                            </div>
                        </label>
                    </div>
                </div>
                
                {error && (
                  <div className="text-red-400 text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> {error}
                  </div>
                )}

                <div className="pt-4 flex justify-between">
                  <Button type="button" variant="ghost" onClick={prevStep}>Back</Button>
                  <Button type="submit" disabled={isSubmitting} className="bg-fresh-lime hover:bg-fresh-lime/80 text-black font-bold group w-32">
                     {isSubmitting ? 'Optimizing...' : 'Initialize'} 
                     {!isSubmitting && <Sparkles className="ml-2 w-4 h-4" />}
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          )}

        </AnimatePresence>
      </form>
    </div>
  )
}
