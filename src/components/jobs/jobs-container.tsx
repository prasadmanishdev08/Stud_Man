import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JobBoard, Application } from './job-board';
import { ResumeUpload } from '../resume-upload';

interface JobsContainerProps {
  initialApplications: Application[];
}

export function JobsContainer({ initialApplications }: JobsContainerProps) {
  return (
    <div className="flex-1 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold font-funky text-white">Jobs & Internships</h2>
          <p className="text-muted-foreground">Manage your applications and optimize your resume.</p>
        </div>
      </div>

      <Tabs defaultValue="tracker" className="flex-1 flex flex-col">
        <TabsList className="grid w-full max-w-md grid-cols-2 bg-slate-900/50 border border-white/10">
          <TabsTrigger value="tracker">Application Tracker</TabsTrigger>
          <TabsTrigger value="resume">Resume Analysis (AI)</TabsTrigger>
        </TabsList>
        
        <TabsContent value="tracker" className="flex-1 mt-6">
          <JobBoard initialApplications={initialApplications} />
        </TabsContent>
        
        <TabsContent value="resume" className="mt-6">
          <div className="max-w-4xl mx-auto">
            <ResumeUpload />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
