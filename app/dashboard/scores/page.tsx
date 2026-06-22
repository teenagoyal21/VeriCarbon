import { CheckCircle, Clock, AlertTriangle, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: 1,
    name: "Amazon Reforestation Initiative",
    location: "Brazil",
    type: "Reforestation",
    status: "verified",
    score: 8.5,
    satellite: 92,
    document: 85,
    context: 78,
    date: "2024-01-15",
  },
  {
    id: 2,
    name: "Kenya Cookstove Distribution",
    location: "Kenya",
    type: "Energy Efficiency",
    status: "pending",
    score: null,
    satellite: null,
    document: null,
    context: null,
    date: "2024-01-14",
  },
  {
    id: 3,
    name: "Indonesian Mangrove Restoration",
    location: "Indonesia",
    type: "Blue Carbon",
    status: "verified",
    score: 7.2,
    satellite: 88,
    document: 72,
    context: 65,
    date: "2024-01-12",
  },
  {
    id: 4,
    name: "India Solar Farm Project",
    location: "India",
    type: "Renewable Energy",
    status: "flagged",
    score: 4.8,
    satellite: 75,
    document: 42,
    context: 38,
    date: "2024-01-10",
  },
  {
    id: 5,
    name: "Costa Rica Forest Conservation",
    location: "Costa Rica",
    type: "REDD+",
    status: "verified",
    score: 9.1,
    satellite: 95,
    document: 91,
    context: 88,
    date: "2024-01-08",
  },
]

function getStatusIcon(status: string) {
  switch (status) {
    case "verified":
      return <CheckCircle className="h-4 w-4 text-primary" />
    case "pending":
      return <Clock className="h-4 w-4 text-muted-foreground" />
    case "flagged":
      return <AlertTriangle className="h-4 w-4 text-destructive" />
    default:
      return null
  }
}

function getScoreColor(score: number | null) {
  if (score === null) return "text-muted-foreground"
  if (score >= 7) return "text-primary"
  if (score >= 5) return "text-chart-4"
  return "text-destructive"
}

export default function ScoresPage() {
  return (
    <div className="p-6 pt-16 lg:p-8 lg:pt-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Feasibility Scores</h1>
          <p className="mt-1 text-muted-foreground">
            View and compare carbon project feasibility assessments.
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Project</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Type</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">Satellite</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">Document</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">Context</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {projects.map((project) => (
                <tr key={project.id} className="transition-colors hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{project.name}</p>
                      <p className="text-sm text-muted-foreground">{project.location}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-md bg-muted px-2 py-1 text-xs font-medium">
                      {project.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(project.status)}
                      <span className="text-sm capitalize">{project.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {project.satellite !== null ? (
                      <span className="text-sm font-medium">{project.satellite}%</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {project.document !== null ? (
                      <span className="text-sm font-medium">{project.document}%</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {project.context !== null ? (
                      <span className="text-sm font-medium">{project.context}%</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-lg font-bold ${getScoreColor(project.score)}`}>
                      {project.score !== null ? `${project.score}/10` : "-"}
                    </span>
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
