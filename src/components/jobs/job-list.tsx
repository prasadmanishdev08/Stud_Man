'use client'

import { useState } from 'react'
import { Plus, Trash2, Calendar, Building } from 'lucide-react'
import { createJob, deleteJob } from '@/actions/jobs'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  'Wishlist': 'secondary',
  'Applied': 'default',
  'Interviewing': 'default', // maybe a different color if we had one
  'Offer': 'default', // should be success green ideally
  'Rejected': 'destructive',
}

export function JobList({ jobs }: { jobs: any[] }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await createJob(formData)
    setIsOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Application Tracker</h3>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" /> Add Application
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Job Application</DialogTitle>
            </DialogHeader>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="company_name">Company Name</Label>
                <Input id="company_name" name="company_name" placeholder="Google, Amazon..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" name="role" placeholder="Software Engineer Intern" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                   <Select name="status" defaultValue="Applied">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Wishlist">Wishlist</SelectItem>
                      <SelectItem value="Applied">Applied</SelectItem>
                      <SelectItem value="Interviewing">Interviewing</SelectItem>
                      <SelectItem value="Offer">Offer</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="applied_date">Applied Date</Label>
                  <Input id="applied_date" name="applied_date" type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" placeholder="Referral by..." />
              </div>
              <Button type="submit" className="w-full">Track Application</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <Card key={job.id}>
             <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{job.company_name}</CardTitle>
                    <CardDescription>{job.role}</CardDescription>
                  </div>
                   <Badge variant={statusColors[job.status] || 'secondary'}>{job.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{job.applied_date || 'No date'}</span>
                    </div>
                    {job.notes && (
                        <div className="mt-2 bg-muted/50 p-2 rounded text-xs">
                            {job.notes}
                        </div>
                    )}
                </div>
                 <Button 
                    variant="ghost" 
                    size="sm" 
                    className="mt-4 w-full text-destructive hover:bg-destructive/10"
                    onClick={() => deleteJob(job.id)}
                 >
                    <Trash2 className="mr-2 h-4 w-4" /> Remove
                </Button>
            </CardContent>
          </Card>
        ))}
        {jobs.length === 0 && (
             <div className="col-span-full text-center p-8 text-muted-foreground border border-dashed rounded-lg">
                No job applications tracked yet. Good luck!
            </div>
        )}
      </div>
    </div>
  )
}
