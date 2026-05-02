"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Settings2, User, Bell, Palette, Shield } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 relative h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-3 bg-electric-blue/10 rounded-xl relative group">
           <div className="absolute inset-0 bg-electric-blue/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
           <Settings2 suppressHydrationWarning className="w-8 h-8 text-electric-blue relative z-10" />
        </div>
        <div>
          <h2 className="text-3xl font-bold font-funky tracking-tight">Settings</h2>
          <p className="text-muted-foreground hidden sm:block">Manage your account settings and preferences.</p>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6 relative z-10">
        <TabsList className="bg-background/60 backdrop-blur-md border border-white/10 p-1 rounded-xl glass-card flex flex-wrap h-auto w-full justify-start gap-2 max-w-fit">
          <TabsTrigger value="profile" className="data-[state=active]:bg-electric-blue/10 data-[state=active]:text-electric-blue rounded-lg transition-all duration-300">
            <User suppressHydrationWarning className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="account" className="data-[state=active]:bg-electric-blue/10 data-[state=active]:text-electric-blue rounded-lg transition-all duration-300">
            <Shield suppressHydrationWarning className="w-4 h-4 mr-2" />
            Account
          </TabsTrigger>
          <TabsTrigger value="appearance" className="data-[state=active]:bg-electric-blue/10 data-[state=active]:text-electric-blue rounded-lg transition-all duration-300">
            <Palette suppressHydrationWarning className="w-4 h-4 mr-2" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-electric-blue/10 data-[state=active]:text-electric-blue rounded-lg transition-all duration-300">
            <Bell suppressHydrationWarning className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4 outline-none">
          <Card className="glass-card border-white/10 bg-black/20 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="text-xl">Profile Information</CardTitle>
              <CardDescription>
                Update your personal information. This will be displayed publicly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Display Name</Label>
                <Input id="name" defaultValue="Student User" className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Input id="bio" defaultValue="Building cool things!" className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" />
                <p className="text-sm text-muted-foreground">Brief description for your profile.</p>
              </div>
            </CardContent>
            <Separator className="bg-white/5" />
            <CardFooter className="pt-6">
              <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white font-semibold tracking-wide shadow-[0_0_15px_rgba(68,162,218,0.3)] hover:shadow-[0_0_25px_rgba(68,162,218,0.5)] transition-all">
                Save changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="space-y-4 outline-none">
           <Card className="glass-card border-white/10 bg-black/20 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="text-xl">Account Setup</CardTitle>
              <CardDescription>
                Update your account details and security settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" defaultValue="user@example.com" type="email" className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" />
              </div>
              <div className="space-y-4 pt-4">
                <h4 className="text-sm font-medium">Security</h4>
                <div className="flex items-center justify-between rounded-lg border border-white/5 p-4 bg-white/5">
                  <div className="space-y-0.5">
                    <Label className="text-base">Two-factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security.</p>
                  </div>
                  <Switch id="2fa" />
                </div>
              </div>
            </CardContent>
             <Separator className="bg-white/5" />
            <CardFooter className="pt-6">
              <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white font-semibold tracking-wide shadow-[0_0_15px_rgba(68,162,218,0.3)] hover:shadow-[0_0_25px_rgba(68,162,218,0.5)] transition-all">
                Update Security
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4 outline-none">
           <Card className="glass-card border-white/10 bg-black/20 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="text-xl">Appearance</CardTitle>
              <CardDescription>
                Customize the look and feel of the application.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-electric-blue/50 bg-electric-blue/5 p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-electric-blue/10 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-electric-blue flex items-center justify-center shadow-[0_0_15px_rgba(68,162,218,0.3)]">
                    <div className="w-6 h-6 rounded-full bg-slate-800" />
                  </div>
                  <span className="font-semibold text-sm">Dark Theme</span>
                </div>
                 <div className="rounded-xl border border-white/10 bg-white/5 p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white/10 transition-colors opacity-50">
                  <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center">
                     <div className="w-6 h-6 rounded-full bg-slate-300" />
                  </div>
                  <span className="font-semibold text-sm">Light Theme (Coming Soon)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4 outline-none">
           <Card className="glass-card border-white/10 bg-black/20 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="text-xl">Notification Preferences</CardTitle>
              <CardDescription>
                Choose what you want to be notified about.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-white/5 p-4 bg-white/5">
                  <div className="space-y-0.5">
                    <Label className="text-base text-electric-blue font-medium">Important Updates</Label>
                    <p className="text-sm text-muted-foreground">Receive emails about your account and security.</p>
                  </div>
                  <Switch id="essential" defaultChecked disabled />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/5 p-4 hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label className="text-base text-neon-pink font-medium">New Features</Label>
                    <p className="text-sm text-muted-foreground">Be the first to know about new tools and updates.</p>
                  </div>
                  <Switch id="features" defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/5 p-4 hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label className="text-base text-cyber-green font-medium">Task Reminders</Label>
                    <p className="text-sm text-muted-foreground">Get notified about upcoming tasks and deadlines.</p>
                  </div>
                  <Switch id="tasks" defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  )
}
