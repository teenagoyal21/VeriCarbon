import { Leaf, Users, TreeDeciduous, Droplets } from "lucide-react"

const impactMetrics = [
  {
    label: "Total CO2 Offset Verified",
    value: "2.4M",
    unit: "tonnes",
    icon: Leaf,
    change: "+12% from last month",
  },
  {
    label: "Communities Benefited",
    value: "45K",
    unit: "people",
    icon: Users,
    change: "+8 new communities",
  },
  {
    label: "Forest Area Protected",
    value: "180K",
    unit: "hectares",
    icon: TreeDeciduous,
    change: "+5.2K hectares added",
  },
  {
    label: "Water Sources Preserved",
    value: "234",
    unit: "watersheds",
    icon: Droplets,
    change: "+12 new watersheds",
  },
]

const projectImpacts = [
  {
    name: "Amazon Reforestation Initiative",
    co2: "850,000",
    community: "12,000",
    biodiversity: "High",
    sdgs: [13, 15, 1, 8],
  },
  {
    name: "Costa Rica Forest Conservation",
    co2: "620,000",
    community: "8,500",
    biodiversity: "Very High",
    sdgs: [13, 15, 6, 14],
  },
  {
    name: "Indonesian Mangrove Restoration",
    co2: "420,000",
    community: "15,000",
    biodiversity: "High",
    sdgs: [13, 14, 15, 1],
  },
  {
    name: "Kenya Cookstove Distribution",
    co2: "180,000",
    community: "9,500",
    biodiversity: "Medium",
    sdgs: [7, 3, 5, 13],
  },
]

export default function ImpactPage() {
  return (
    <div className="p-6 pt-16 lg:p-8 lg:pt-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Impact Assessment</h1>
        <p className="mt-1 text-muted-foreground">
          Track the environmental and social impact of verified carbon projects.
        </p>
      </div>

      {/* Impact Metrics */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {impactMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
              <metric.icon className="h-6 w-6 text-primary" />
            </div>
            <p className="text-3xl font-bold">
              {metric.value}
              <span className="ml-1 text-lg font-normal text-muted-foreground">
                {metric.unit}
              </span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
            <p className="mt-2 text-xs text-primary">{metric.change}</p>
          </div>
        ))}
      </div>

      {/* Project Impact Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-6">
          <h2 className="font-semibold">Project Impact Breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  Project
                </th>
                <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                  CO2 Offset (t)
                </th>
                <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                  People Benefited
                </th>
                <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">
                  Biodiversity
                </th>
                <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">
                  SDG Alignment
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {projectImpacts.map((project) => (
                <tr key={project.name} className="transition-colors hover:bg-muted/50">
                  <td className="px-6 py-4 font-medium">{project.name}</td>
                  <td className="px-6 py-4 text-right">{project.co2}</td>
                  <td className="px-6 py-4 text-right">{project.community}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                        project.biodiversity === "Very High"
                          ? "bg-primary/10 text-primary"
                          : project.biodiversity === "High"
                          ? "bg-accent/10 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {project.biodiversity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-1">
                      {project.sdgs.map((sdg) => (
                        <span
                          key={sdg}
                          className="inline-flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-xs font-medium text-primary"
                        >
                          {sdg}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
