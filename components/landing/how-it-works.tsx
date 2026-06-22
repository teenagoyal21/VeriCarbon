import { Upload, Cpu, CheckCircle, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Project Data",
    description: "Submit your carbon project documentation, location data, and relevant reports through our secure platform.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Multi-Modal Analysis",
    description: "Our AI processes satellite imagery, documents, and contextual data using advanced machine learning models.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Get Feasibility Score + Insights",
    description: "Receive a comprehensive feasibility score with detailed explanations, risk factors, and recommendations.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three simple steps to verify the credibility of any carbon offset project.
          </p>
        </div>

        <div className="mt-16">
          <div className="relative">
            <div className="absolute left-0 right-0 top-16 hidden h-0.5 bg-border lg:block" />
            
            <div className="grid gap-8 lg:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.step} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative z-10 mb-6 flex h-32 w-32 items-center justify-center rounded-full border-2 border-primary/20 bg-card shadow-lg">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary">
                        <step.icon className="h-8 w-8 text-primary-foreground" />
                      </div>
                    </div>
                    
                    <span className="mb-2 text-sm font-semibold text-primary">
                      Step {step.step}
                    </span>
                    <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="absolute -right-4 top-16 z-20 hidden lg:block">
                      <ArrowRight className="h-8 w-8 text-primary/40" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
