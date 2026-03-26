import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";
import type { JobListing } from "../../backend";
import { useAppContext } from "../../context/AppContext";
import { useAllJobs } from "../../hooks/useQueries";

const STATUS_COLUMNS = [
  {
    id: "applied",
    label: "Applied",
    color: "oklch(0.55 0.14 240)",
    bg: "oklch(0.92 0.06 240 / 0.5)",
  },
  {
    id: "interview",
    label: "Interview",
    color: "oklch(0.60 0.14 85)",
    bg: "oklch(0.95 0.08 85 / 0.5)",
  },
  {
    id: "offer",
    label: "Offer",
    color: "oklch(0.60 0.16 140)",
    bg: "oklch(0.92 0.08 140 / 0.5)",
  },
  {
    id: "rejected",
    label: "Rejected",
    color: "oklch(0.58 0.22 29)",
    bg: "oklch(0.95 0.08 29 / 0.4)",
  },
];

// Mock additional applications for a richer demo experience
const MOCK_EXTRA = [
  {
    jobId: "job-002",
    status: "interview",
    company: "FinEdge Africa",
    title: "Product Manager",
    appliedAt: "Mar 18, 2026",
  },
  {
    jobId: "job-003",
    status: "offer",
    company: "PixelCraft Studios",
    title: "UX/UI Designer",
    appliedAt: "Mar 12, 2026",
  },
  {
    jobId: "job-004",
    status: "rejected",
    company: "DataSphere Analytics",
    title: "Data Analyst",
    appliedAt: "Mar 8, 2026",
  },
];

export function Applications() {
  const { appliedJobIds } = useAppContext();
  const { data: jobs = [] } = useAllJobs();

  // Build application list: user's real applied jobs (status=applied) + mock extras
  const userApplied = appliedJobIds.map((id, i) => {
    const job = jobs[i % jobs.length];
    return {
      jobId: id,
      status: "applied",
      company: job?.company || "Company",
      title: job?.title || "Position",
      appliedAt: "Mar 20, 2026",
      job,
    };
  });

  // Ensure we have at least some sample applied jobs
  const baseApplied = jobs.slice(0, 3).map((job, i) => ({
    jobId: `job-00${i + 1}`,
    status: "applied",
    company: job.company,
    title: job.title,
    appliedAt: "Mar 20, 2026",
    job,
  }));

  const allApplications = [
    ...(userApplied.length > 0 ? userApplied : baseApplied),
    ...MOCK_EXTRA,
  ];

  const grouped = STATUS_COLUMNS.reduce<Record<string, typeof allApplications>>(
    (acc, col) => {
      acc[col.id] = allApplications.filter((a) => a.status === col.id);
      return acc;
    },
    {},
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          My Applications
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Track all your job applications in one place
        </p>
      </div>

      {/* Stats bar */}
      <div className="flex gap-6">
        {STATUS_COLUMNS.map((col) => (
          <div key={col.id} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: col.color }}
            />
            <span className="text-sm font-medium text-foreground">
              {grouped[col.id]?.length || 0}
            </span>
            <span className="text-xs text-muted-foreground">{col.label}</span>
          </div>
        ))}
      </div>

      {/* Kanban columns */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="applications.kanban.list"
      >
        {STATUS_COLUMNS.map((col) => (
          <div key={col.id}>
            {/* Column header */}
            <div
              className="flex items-center justify-between px-3 py-2 rounded-xl mb-3"
              style={{ background: col.bg }}
            >
              <span
                className="text-xs font-semibold"
                style={{ color: col.color }}
              >
                {col.label}
              </span>
              <span
                className="text-xs font-bold px-1.5 py-0.5 rounded-full text-white"
                style={{ background: col.color }}
              >
                {grouped[col.id]?.length || 0}
              </span>
            </div>

            {/* Cards */}
            <div className="space-y-3">
              {grouped[col.id]?.length === 0 ? (
                <div
                  className="p-4 rounded-xl border-2 border-dashed text-center"
                  data-ocid={`applications.${col.id}.empty_state`}
                >
                  <p className="text-xs text-muted-foreground">
                    No applications
                  </p>
                </div>
              ) : (
                grouped[col.id]?.map((app, i) => (
                  <Card
                    key={`${app.jobId}-${i}`}
                    data-ocid={`applications.${col.id}.item.${i + 1}`}
                    className="shadow-card border-0 hover:shadow-card-hover transition-shadow"
                  >
                    <CardContent className="p-4">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold mb-2"
                        style={{ background: col.color }}
                      >
                        {app.company.charAt(0)}
                      </div>
                      <p className="text-sm font-semibold text-foreground leading-tight">
                        {app.title}
                      </p>
                      <p
                        className="text-xs font-medium mt-0.5"
                        style={{ color: "oklch(0.65 0.12 175)" }}
                      >
                        {app.company}
                      </p>
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                        <Calendar size={10} />
                        <span>Applied {app.appliedAt}</span>
                      </div>
                      <div
                        className="mt-2 px-2 py-0.5 rounded-full text-xs font-medium inline-block"
                        style={{ background: col.bg, color: col.color }}
                      >
                        {col.label}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
