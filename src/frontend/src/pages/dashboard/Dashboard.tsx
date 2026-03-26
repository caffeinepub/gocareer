import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Bell,
  Briefcase,
  Calendar,
  ChevronRight,
  Clock,
  DollarSign,
  FileText,
  MapPin,
  Star,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { useAllJobs } from "../../hooks/useQueries";

const jobTypeBadgeStyle = (type: string) => {
  const map: Record<string, { bg: string; color: string }> = {
    fullTime: {
      bg: "oklch(0.92 0.04 175 / 0.5)",
      color: "oklch(0.40 0.10 175)",
    },
    remote: { bg: "oklch(0.92 0.04 240 / 0.5)", color: "oklch(0.45 0.10 240)" },
    contract: { bg: "oklch(0.95 0.08 85 / 0.5)", color: "oklch(0.50 0.12 85)" },
    partTime: {
      bg: "oklch(0.95 0.05 320 / 0.4)",
      color: "oklch(0.50 0.10 320)",
    },
  };
  return map[type] || map.fullTime;
};

const jobTypeLabel = (type: string) => {
  const m: Record<string, string> = {
    fullTime: "Full-Time",
    remote: "Remote",
    contract: "Contract",
    partTime: "Part-Time",
  };
  return m[type] || type;
};

const upcomingInterviews = [
  {
    company: "InnovateTech",
    role: "Senior Software Engineer",
    time: "Tomorrow, 10:00 AM",
    color: "oklch(0.65 0.12 175)",
  },
  {
    company: "DataSphere",
    role: "Data Analyst",
    time: "Fri, 2:00 PM",
    color: "oklch(0.55 0.14 240)",
  },
];

const jobAlerts = [
  "3 new React jobs in Lagos",
  "InnovateTech posted 2 new roles",
  "Senior roles matching your profile",
];

const pipeline = [
  { label: "Applied", count: 12, total: 20, color: "oklch(0.55 0.14 240)" },
  { label: "Under Review", count: 7, total: 20, color: "oklch(0.65 0.12 85)" },
  { label: "Interview", count: 4, total: 20, color: "oklch(0.65 0.12 175)" },
  { label: "Offer", count: 1, total: 20, color: "oklch(0.60 0.16 140)" },
];

export function Dashboard() {
  const { profile, appliedJobIds, setCurrentPage } = useAppContext();
  const { data: jobs = [] } = useAllJobs();

  const stats = [
    {
      label: "Total Applications",
      value: Math.max(appliedJobIds.length, 12),
      icon: <FileText size={20} />,
      color: "oklch(0.55 0.14 240)",
    },
    {
      label: "Active Jobs",
      value: jobs.length || 8,
      icon: <Briefcase size={20} />,
      color: "oklch(0.65 0.12 175)",
    },
    {
      label: "Interviews",
      value: 4,
      icon: <Calendar size={20} />,
      color: "oklch(0.65 0.12 85)",
    },
    {
      label: "Shortlisted",
      value: 6,
      icon: <Star size={20} />,
      color: "oklch(0.58 0.22 29)",
    },
  ];

  const recommendedJobs = jobs.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Dashboard
        </h1>
        <p className="text-base text-muted-foreground mt-0.5">
          Welcome back,{" "}
          <span className="font-semibold text-foreground">
            {profile?.name || "there"}
          </span>
          ! 👋
        </p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Card
            key={s.label}
            className="shadow-card border-0"
            data-ocid={`dashboard.stat.card.${i + 1}`}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {s.label}
                  </p>
                  <p
                    className="text-3xl font-bold text-foreground mt-1"
                    style={{ color: s.color }}
                  >
                    {s.value}
                  </p>
                </div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${s.color} / 0.12`,
                    backgroundColor: `color-mix(in oklch, ${s.color} 12%, white)`,
                  }}
                >
                  <span style={{ color: s.color }}>{s.icon}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Pipeline */}
        <Card className="lg:col-span-3 shadow-card border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              My Application Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {pipeline.map((p) => (
              <div key={p.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-foreground">
                    {p.label}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: p.color }}
                  >
                    {p.count}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(p.count / p.total) * 100}%`,
                      background: p.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Right column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Job Alerts */}
          <Card className="shadow-card border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Bell size={15} style={{ color: "oklch(0.65 0.12 175)" }} />
                Job Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {jobAlerts.map((alert) => (
                <div
                  key={alert}
                  className="flex items-center gap-2 text-xs text-muted-foreground py-1"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "oklch(0.65 0.12 175)" }}
                  />
                  {alert}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Interviews */}
          <Card className="shadow-card border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Calendar size={15} style={{ color: "oklch(0.55 0.14 240)" }} />
                Upcoming Interviews
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {upcomingInterviews.map((iv) => (
                <div key={iv.company} className="flex items-start gap-2.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ background: iv.color }}
                  >
                    {iv.company.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {iv.company}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {iv.role}
                    </p>
                    <p
                      className="text-xs font-medium mt-0.5"
                      style={{ color: iv.color }}
                    >
                      <Clock size={10} className="inline mr-1" />
                      {iv.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recommended Jobs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-foreground">
            Recommended For You
          </h2>
          <button
            type="button"
            data-ocid="dashboard.explore_jobs.link"
            onClick={() => setCurrentPage("explore")}
            className="text-sm font-medium flex items-center gap-1"
            style={{ color: "oklch(0.65 0.12 175)" }}
          >
            View all <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendedJobs.length === 0
            ? Array.from({ length: 3 }).map((_, i) => (
                <Card
                  key={String(i)}
                  className="shadow-card border-0 animate-pulse"
                >
                  <CardContent className="p-5 space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <div className="h-3 bg-muted rounded w-2/3" />
                    <div className="h-8 bg-muted rounded-lg w-full mt-4" />
                  </CardContent>
                </Card>
              ))
            : recommendedJobs.map((job, i) => {
                const style = jobTypeBadgeStyle(job.jobType);
                return (
                  <Card
                    key={job.title}
                    className="shadow-card border-0 hover:shadow-card-hover transition-shadow"
                    data-ocid={`dashboard.recommended_job.card.${i + 1}`}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-semibold text-sm text-foreground leading-tight">
                          {job.title}
                        </h3>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-medium ml-2 flex-shrink-0"
                          style={{ background: style.bg, color: style.color }}
                        >
                          {jobTypeLabel(job.jobType)}
                        </span>
                      </div>
                      <p
                        className="text-xs font-medium"
                        style={{ color: "oklch(0.65 0.12 175)" }}
                      >
                        {job.company}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin size={10} />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign size={10} />
                          {job.salaryRange.split("–")[0].trim()}
                        </span>
                      </div>
                      <Button
                        data-ocid={`dashboard.apply_job.primary_button.${i + 1}`}
                        className="w-full h-8 mt-4 text-xs font-semibold rounded-lg"
                        style={{
                          background: "oklch(0.65 0.12 175)",
                          color: "white",
                        }}
                        onClick={() => setCurrentPage("explore")}
                      >
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-xs text-muted-foreground pt-4 pb-2">
        &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
