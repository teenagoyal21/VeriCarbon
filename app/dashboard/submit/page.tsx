"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Upload,
  FileText,
  MapPin,
  Calendar,
  Info,
  ExternalLink,
  CheckCircle,
  X,
} from "lucide-react"

const projectTypes = [
  "Reforestation",
  "Afforestation",
  "REDD+",
  "Blue Carbon (Mangroves)",
  "Renewable Energy",
  "Energy Efficiency",
  "Methane Capture",
  "Direct Air Capture",
  "Other",
]

export default function SubmitProjectPage() {
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    setFiles((prev) => [...prev, ...droppedFiles])
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...selectedFiles])
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="p-6 pt-16 lg:p-8 lg:pt-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Submit New Project</h1>
        <p className="mt-1 text-muted-foreground">
          Upload your carbon project documentation for AI-powered feasibility analysis.
        </p>
      </div>

      {/* Demo Link Banner */}
      <div className="mb-8 flex items-center gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <Info className="h-5 w-5 shrink-0 text-primary" />
        <div className="flex-1">
          <p className="text-sm">
            You can explore a working example via our live demo to see how the submission and 
            analysis process works.
          </p>
        </div>
        <Button variant="outline" size="sm" className="shrink-0 gap-2" asChild>
          <Link
            href="https://v0-carbon-credible-design.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Preview
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      <form className="space-y-8">
        {/* Project Information */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold">Project Information</h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Project Name <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Amazon Basin Reforestation Initiative"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Project Type <span className="text-destructive">*</span>
              </label>
              <select
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                required
              >
                <option value="">Select project type</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                <MapPin className="h-4 w-4" />
                Location <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Para State, Brazil"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                required
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                <Calendar className="h-4 w-4" />
                Project Start Date
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Estimated CO2 Offset (tonnes/year)
              </label>
              <input
                type="number"
                placeholder="e.g., 50000"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium">Project Description</label>
              <textarea
                rows={4}
                placeholder="Provide a brief description of your carbon offset project, including methodology, key activities, and expected outcomes..."
                className="w-full resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>
        </div>

        {/* Document Upload */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold">Project Documents</h2>

          <div
            onDrop={handleDrop}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-muted/50"
            }`}
          >
            <div className="mb-4 rounded-full bg-primary/10 p-4">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <p className="mb-2 text-center font-medium">
              Drag and drop your files here
            </p>
            <p className="mb-4 text-center text-sm text-muted-foreground">
              or click to browse (PDF, DOC, DOCX, XLS, XLSX)
            </p>
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.xls,.xlsx"
              onChange={handleFileInput}
              className="hidden"
              id="file-upload"
            />
            <Button type="button" variant="outline" asChild>
              <label htmlFor="file-upload" className="cursor-pointer">
                Browse Files
              </label>
            </Button>
          </div>

          {/* Uploaded Files */}
          {files.length > 0 && (
            <div className="mt-6 space-y-3">
              <p className="text-sm font-medium">
                Uploaded Files ({files.length})
              </p>
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <p className="mt-4 text-sm text-muted-foreground">
            <strong>Accepted documents:</strong> Project Design Documents (PDD), Monitoring Reports, 
            Validation/Verification Reports, Baseline Studies, Environmental Impact Assessments
          </p>
        </div>

        {/* Geographic Data */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold">Geographic Data (Optional)</h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Latitude</label>
              <input
                type="text"
                placeholder="e.g., -3.4653"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Longitude</label>
              <input
                type="text"
                placeholder="e.g., -62.2159"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Project Area (hectares)
              </label>
              <input
                type="number"
                placeholder="e.g., 50000"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            By submitting, you agree to our{" "}
            <Link href="#" className="text-primary underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="text-primary underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex gap-3">
            <Button type="button" variant="outline" asChild>
              <Link href="/dashboard">Cancel</Link>
            </Button>
            <Button type="submit" className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Submit for Analysis
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
