"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, MessageSquareHeart } from "lucide-react"

export default function FeedbackPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 relative h-full flex flex-col items-center justify-center min-h-[calc(100vh-100px)]">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 via-transparent to-electric-blue/5 pointer-events-none" />
      
      <div className="w-full max-w-2xl relative z-10">
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
          <div className="p-4 bg-neon-pink/10 rounded-full relative group">
            <div className="absolute inset-0 bg-neon-pink/20 blur-xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
            <MessageSquareHeart suppressHydrationWarning className="w-10 h-10 text-neon-pink relative z-10" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-funky tracking-tight bg-gradient-to-r from-neon-pink to-electric-blue bg-clip-text text-transparent">We Value Your Feedback</h2>
            <p className="text-muted-foreground mt-2 text-lg">Help us improve your experience by sharing your thoughts.</p>
          </div>
        </div>

        <Card className="glass-card border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-pink/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-electric-blue/5 rounded-full blur-3xl" />

          <CardHeader className="relative z-10">
            <CardTitle className="text-xl">Submit Feedback</CardTitle>
            <CardDescription>
              Fill out the form below to let us know what's on your mind.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 relative z-10">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-slate-300">Category</Label>
              <Select>
                <SelectTrigger className="bg-background/50 border-white/10 focus:ring-neon-pink/50 backdrop-blur-sm">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent className="bg-slate-950/90 border-white/10 backdrop-blur-xl">
                  <SelectItem value="bug">Report a Bug</SelectItem>
                  <SelectItem value="feature">Feature Request</SelectItem>
                  <SelectItem value="ui">UI/UX Issue</SelectItem>
                  <SelectItem value="other">General Feedback</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="subject" className="text-slate-300">Subject</Label>
              <Input 
                id="subject" 
                placeholder="Brief summary of your feedback" 
                className="bg-background/50 border-white/10 focus-visible:ring-neon-pink/50 backdrop-blur-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="details" className="text-slate-300">Details</Label>
              <Textarea 
                id="details" 
                placeholder="Please describe your feedback in detail..." 
                className="min-h-[150px] bg-background/50 border-white/10 focus-visible:ring-neon-pink/50 backdrop-blur-sm resize-y"
              />
            </div>
          </CardContent>
          <CardFooter className="relative z-10 pt-4 flex justify-end">
            <Button className="bg-gradient-to-r from-neon-pink to-electric-blue hover:from-neon-pink/80 hover:to-electric-blue/80 text-white font-semibold tracking-wide shadow-[0_0_20px_rgba(255,105,180,0.3)] hover:shadow-[0_0_30px_rgba(255,105,180,0.5)] transition-all group w-full sm:w-auto px-8">
              <Send suppressHydrationWarning className="w-4 h-4 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Send Feedback
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
