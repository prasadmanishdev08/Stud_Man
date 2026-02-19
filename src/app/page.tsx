import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950 px-4 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
        StudMan
      </h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-[600px]">
        Your personal AI-powered student mentor. Manage your academics, career, and growth in one place.
      </p>
      <div className="flex gap-4">
        <Link href="/login">
          <Button size="lg">Get Started</Button>
        </Link>
        <Link href="https://github.com/your-repo">
           <Button variant="outline" size="lg">GitHub</Button>
        </Link>
      </div>
    </div>
  );
}
