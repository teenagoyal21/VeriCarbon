import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink, Play } from "lucide-react"

export function LivePreview() {
  return (
    <section className="border-y border-border bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Explore the VeriCarbon Platform
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Experience our working prototype showcasing project submission, AI analysis, and 
              feasibility scoring. See how we transform carbon verification with data-driven insights.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link
                  href="https://v0-carbon-credible-design.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Open Interactive Demo
                  <span className="ml-2 text-xs opacity-70">↗</span>
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard/submit">
                  Submit Your Project
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <Link
              href="https://v0-carbon-credible-design.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/10">
                <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                      <div className="h-2.5 w-2.5 rounded-full bg-chart-4/60" />
                      <div className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                    </div>
                    <span className="ml-2 text-xs text-muted-foreground">Live Preview</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <div className="relative aspect-[16/10] bg-gradient-to-br from-muted/50 to-muted/20 p-6">
                  <div className="grid h-full grid-cols-4 gap-3">
                    <div className="col-span-1 rounded-lg bg-sidebar" />
                    <div className="col-span-3 space-y-3">
                      <div className="h-8 rounded-md bg-border/50" />
                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-20 rounded-md bg-card border border-border" />
                        <div className="h-20 rounded-md bg-card border border-border" />
                        <div className="h-20 rounded-md bg-card border border-border" />
                      </div>
                      <div className="h-32 rounded-md bg-card border border-border" />
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <div className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg">
                      <Play className="h-4 w-4" />
                      Open Demo
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
