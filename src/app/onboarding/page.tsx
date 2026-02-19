import OnboardingForm from '@/components/onboarding-form'

export default function OnboardingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#020202]">
       {/* Ambient Glows */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-electric-blue/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-fresh-lime/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

      <OnboardingForm />
    </div>
  )
}
