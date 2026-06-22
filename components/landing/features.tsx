import { Satellite, FileSearch, Users, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Satellite,
    title: "Satellite Intelligence",
    description: "Analyze land use, vegetation cover, and biomass changes with high-resolution satellite imagery and geospatial data.",
  },
  {
    icon: FileSearch,
    title: "AI Document Analysis",
    description: "Detect vague claims, hidden risks, and greenwashing signals in project documentation using advanced NLP models.",
  },
  {
    icon: Users,
    title: "Local Context Insights",
    description: "Integrate NGO reports, community feedback, media coverage, and local stakeholder data for comprehensive analysis.",
  },
  {
    icon: BarChart3,
    title: "Feasibility Scoring",
    description: "Get transparent scores out of 10 with full explainability, confidence intervals, and detailed risk breakdowns.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Comprehensive Carbon Verification
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our multi-modal AI platform combines satellite data, document analysis, and community insights 
            to deliver trustworthy carbon project assessments.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
