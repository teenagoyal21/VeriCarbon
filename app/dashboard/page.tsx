import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Upload,
  BarChart3,
  FileSearch,
  Shield,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
} from "lucide-react"

const stats = [
  { label: "Total Projects", value: "12", icon: BarChart3, trend: "+3 this month" },
  { label: "Pending Analysis", value: "2", icon: Clock, trend: "Est. 24h" },
  { label: "Verified Projects", value: "8", icon: CheckCircle, trend: "66.7% rate" },
  { label: "Risk Alerts", value: "1", icon: AlertTriangle, trend: "Needs review" },
]

const recentProjects = [
  {
    name: "Amazon Reforestation Initiative",
    status: "verified",
    score: 8.5,
    date: "2024-01-15",
  },
  {
    name: "Kenya Cookstove Distribution",
    status: "pending",
    score: null,
    date: "2024-01-14",
  },
  {
    name: "Indonesian Mangrove Restoration",
    status: "verified",
    score: 7.2,
    date: "2024-01-12",
  },
  {
    name: "India Solar Farm Project",
    status: "flagged",
    score: 4.8,
    date: "2024-01-10",
  },
]

const quickActions = [
  { label: "Submit New Project", href: "/dashboard/submit", icon: Upload },
  { label: "View All Scores", href: "/dashboard/scores", icon: BarChart3 },
  { label: "Document Analysis", href: "/dashboard/documents", icon: FileSearch },
  { label: "Impact Reports", href: "/dashboard/impact", icon: Shield },
]

export default function DashboardPage() {
  return (
    <div className="p-6 pt-16 lg:p-8 lg:pt-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard Overview</h1>
        <p className="mt-1 text-muted-foreground">
          Monitor your carbon project verifications and analysis results.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-primary/10 p-2">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="mt-4 text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-1 text-xs text-primary">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recent Projects */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b border-border p-6">
              <h2 className="font-semibold">Recent Projects</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/scores">View All</Link>
              </Button>
            </div>
            <div className="divide-y divide-border">
              {recentProjects.map((project) => (
                <div
                  key={project.name}
                  className="flex items-center justify-between p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{project.name}</p>
                    <p className="text-sm text-muted-foreground">{project.date}</p>
                  </div>
                  <div className="ml-4 flex items-center gap-4">
                    {project.score !== null && (
                      <span className="text-lg font-semibold text-primary">
                        {project.score}/10
                      </span>
                    )}
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        project.status === "verified"
                          ? "bg-primary/10 text-primary"
                          : project.status === "pending"
                          ? "bg-muted text-muted-foreground"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-4 font-semibold">Quick Actions</h2>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Button
                  key={action.href}
                  variant="ghost"
                  className="w-full justify-start gap-3"
                  asChild
                >
                  <Link href={action.href}>
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          {/* Demo Card */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 shadow-sm">
            <h2 className="mb-2 font-semibold">Explore Live Demo</h2>
            <p className="mb-4 text-sm text-muted-foreground">
              Experience the full VeriCarbon platform with sample data and interactive features.
            </p>
            <Button className="w-full gap-2" asChild>
              <Link
                href="https://v0-carbon-credible-design.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Interactive Demo
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
