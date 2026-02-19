import { cn } from "@/lib/utils"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
  children: React.ReactNode
  variant?: 'default' | 'glow'
}

export function GlassCard({ className, children, variant = 'default', ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl transition-all hover:bg-white/10",
        variant === 'glow' && "before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-br before:from-electric-blue/20 before:to-fresh-lime/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
