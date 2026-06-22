import { Building2, TrendingUp, Heart, Landmark, Sprout } from "lucide-react"

const users = [
  {
    icon: Building2,
    title: "Corporates",
    description: "Verify carbon credits for ESG compliance and sustainability reporting with confidence.",
  },
  {
    icon: TrendingUp,
    title: "Investors",
    description: "Make informed investment decisions in the carbon market with data-driven due diligence.",
  },
  {
    icon: Heart,
    title: "NGOs",
    description: "Validate project claims and ensure community benefits are being delivered as promised.",
  },
  {
    icon: Landmark,
    title: "Governments",
    description: "Monitor and verify national carbon offset programs with transparent, auditable data.",
  },
  {
    icon: Sprout,
    title: "Carbon Project Developers",
    description: "Pre-verify your projects to increase credibility and attract quality buyers and investors.",
  },
]

export function TargetUsers() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Built for Carbon Market Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Whether you&apos;re buying, selling, or regulating carbon credits, 
            VeriCarbon provides the verification you need.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <div
              key={user.title}
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <user.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{user.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{user.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
