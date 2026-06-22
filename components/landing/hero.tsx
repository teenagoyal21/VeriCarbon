import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink, Satellite, Brain, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-28 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            AI-Powered Verification Platform
          </div>
          
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            AI-Powered Carbon Project Verification You Can Trust
          </h1>
          
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Evaluate carbon offset projects using satellite data, AI analysis, and community insights. 
            Get transparent feasibility scores with full explainability.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <Link
                href="https://v0-carbon-credible-design.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Live Prototype
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-20">
          <div className="relative mx-auto max-w-5xl">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/10">
              <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                  <div className="h-3 w-3 rounded-full bg-primary/60" />
                </div>
                <span className="ml-2 text-xs text-muted-foreground">VeriCarbon Dashboard</span>
              </div>
              <div className="bg-gradient-to-br from-muted/30 to-muted/10 p-6 sm:p-10">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="rounded-md bg-primary/10 p-2">
                        <Satellite className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Satellite Analysis</p>
                        <p className="text-2xl font-bold text-primary">94%</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="rounded-md bg-accent/10 p-2">
                        <Brain className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">AI Confidence</p>
                        <p className="text-2xl font-bold text-accent">8.7/10</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="rounded-md bg-chart-2/10 p-2">
                        <Shield className="h-5 w-5 text-chart-2" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Risk Level</p>
                        <p className="text-2xl font-bold text-chart-2">Low</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
