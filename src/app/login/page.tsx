'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { login, signup } from '@/actions/auth'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/glass-card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sparkles, Loader2, AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (formData: FormData) => {
    setError(null)
    // Client-side validation if needed
    
    let result;
    try {
        if (isLogin) {
            result = await login(formData)
        } else {
            result = await signup(formData)
        }

        if (result?.error) {
            setError(result.error)
        }
    } catch (e) {
        setError("Something went wrong. Please try again.")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#020202] relative overflow-hidden p-4">
       {/* Ambient Glows */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-electric-blue/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-fresh-lime/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2" />

      <GlassCard className="w-full max-w-[400px] p-8 border-white/10" variant="glow">
        <div className="flex flex-col space-y-2 text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white font-funky">
              {isLogin ? 'Welcome Back' : 'Join StudMan'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isLogin 
                ? <span>Enter credentials to access <span className="text-electric-blue">Dashboard</span>.</span>
                : <span>Start your AI-powered student journey today.</span>
            }
          </p>
        </div>

        <form action={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                {/* Full Name - Only for Signup */}
                {!isLogin && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                            id="fullName"
                            name="fullName"
                            type="text"
                            placeholder="John Doe"
                            required={!isLogin}
                            className="bg-white/5 border-white/10 text-white focus-visible:ring-electric-blue/50"
                        />
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="student@university.edu"
                        required
                        className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:ring-electric-blue/50"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        required
                        minLength={6}
                        className="bg-white/5 border-white/10 text-white focus-visible:ring-electric-blue/50"
                    />
                </div>
            </div>

            {error && (
                <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                </div>
            )}

            <div className="flex flex-col gap-3">
                <SubmitButton isLogin={isLogin} />
                
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-[#050505] px-2 text-muted-foreground">Or</span>
                    </div>
                </div>

                <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => {
                        setIsLogin(!isLogin)
                        setError(null)
                    }}
                    className="w-full hover:bg-white/5 text-muted-foreground hover:text-white"
                >
                    {isLogin ? "Create New Account" : "Already have an account? Log In"}
                </Button>
            </div>
        </form>

        <p className="px-8 text-center text-xs text-muted-foreground mt-6">
          By continuing, you agree to our{" "}
          <a href="#" className="underline underline-offset-4 hover:text-primary">Terms</a>
          {" "}and{" "}
          <a href="#" className="underline underline-offset-4 hover:text-primary">Policy</a>.
        </p>
      </GlassCard>
    </div>
  )
}

function SubmitButton({ isLogin }: { isLogin: boolean }) {
  const { pending } = useFormStatus()

  return (
    <Button 
        type="submit" 
        disabled={pending}
        className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white h-11 group"
    >
        {pending ? (
            <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
            </>
        ) : (
            <>
                {isLogin ? 'Log In' : 'Create Account'}
                {!isLogin && <Sparkles className="ml-2 w-4 h-4 text-yellow-300 group-hover:rotate-12 transition-transform" />}
            </>
        )}
    </Button>
  )
}

