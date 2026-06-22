import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { LivePreview } from "@/components/landing/live-preview"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { TargetUsers } from "@/components/landing/target-users"
import { Pricing } from "@/components/landing/pricing"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <LivePreview />
        <Features />
        <HowItWorks />
        <TargetUsers />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
