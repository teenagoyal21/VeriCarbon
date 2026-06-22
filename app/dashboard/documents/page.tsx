import { FileText, AlertTriangle, CheckCircle, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const documents = [
  {
    id: 1,
    name: "Amazon_Project_PDD.pdf",
    project: "Amazon Reforestation Initiative",
    status: "analyzed",
    risks: 2,
    flags: ["Minor timeline discrepancy", "Unclear additionality claim"],
    date: "2024-01-15",
  },
  {
    id: 2,
    name: "Kenya_Cookstove_Report.pdf",
    project: "Kenya Cookstove Distribution",
    status: "pending",
    risks: null,
    flags: [],
    date: "2024-01-14",
  },
  {
    id: 3,
    name: "Mangrove_Baseline_Study.pdf",
    project: "Indonesian Mangrove Restoration",
    status: "analyzed",
    risks: 1,
    flags: ["Limited baseline data"],
    date: "2024-01-12",
  },
  {
    id: 4,
    name: "Solar_Farm_Assessment.pdf",
    project: "India Solar Farm Project",
    status: "analyzed",
    risks: 4,
    flags: [
      "Vague emission calculations",
      "Missing verification data",
      "Inconsistent reporting",
      "Potential greenwashing indicators",
    ],
    date: "2024-01-10",
  },
]

export default function DocumentsPage() {
  return (
    <div className="p-6 pt-16 lg:p-8 lg:pt-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Document Analysis</h1>
          <p className="mt-1 text-muted-foreground">
            AI-powered analysis of project documentation and reports.
          </p>
        </div>
        <Button className="gap-2" asChild>
          <Link href="/dashboard/submit">
            <Upload className="h-4 w-4" />
            Upload Document
          </Link>
        </Button>
      </div>

      <div className="grid gap-6">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{doc.name}</h3>
                  <p className="text-sm text-muted-foreground">{doc.project}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Uploaded {doc.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {doc.status === "analyzed" ? (
                  <>
                    {doc.risks === 0 ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        <CheckCircle className="h-4 w-4" />
                        No Issues
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive">
                        <AlertTriangle className="h-4 w-4" />
                        {doc.risks} {doc.risks === 1 ? "Risk" : "Risks"}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
                    Pending Analysis
                  </span>
                )}
              </div>
            </div>

            {doc.flags.length > 0 && (
              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-2 text-sm font-medium text-muted-foreground">Identified Issues:</p>
                <ul className="space-y-1">
                  {doc.flags.map((flag, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" />
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
