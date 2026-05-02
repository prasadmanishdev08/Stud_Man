'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { createSemester, deleteSemester } from '@/actions/academics'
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
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export function SemesterList({ semesters, children }: { semesters: any[], children?: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await createSemester(formData)
    setIsOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">BookBeat</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Semester
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Semester</DialogTitle>
            </DialogHeader>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Semester Name</Label>
                <Input id="name" name="name" placeholder="Fall 2024" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start_date">Start Date</Label>
                  <Input id="start_date" name="start_date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end_date">End Date</Label>
                  <Input id="end_date" name="end_date" type="date" />
                </div>
              </div>
              <Button type="submit" className="w-full">Create Semester</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {semesters.map((semester) => (
          <Card key={semester.id} className="relative overflow-hidden hover:bg-muted/50 transition-colors group">
            <Link href={`/dashboard/academics/${semester.id}`} className="absolute inset-0 z-10" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-medium">
                {semester.name}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive z-20 relative"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  deleteSemester(semester.id);
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground mb-4">
                {semester.start_date} - {semester.end_date || 'Present'}
              </div>
              {/* We will inject the Courses Table component here later or pass it as children/prop logic */}
              <div className="text-sm font-medium">
                {/* Placeholder for courses summary */}
                View courses details inside.
              </div>
            </CardContent>
          </Card>
        ))}
        {semesters.length === 0 && (
          <div className="col-span-full text-center p-8 text-muted-foreground border border-dashed rounded-lg">
            No semesters found. Add one to get started.
          </div>
        )}
      </div>
    </div>
  )
}
