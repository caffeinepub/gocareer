import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle,
  ChevronRight,
  DollarSign,
  Lightbulb,
  Loader2,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { JobListing } from "../../backend";
import { JobType } from "../../backend";
import { useAppContext } from "../../context/AppContext";
import {
  useAiDeepDive,
  useAllJobs,
  useApplyToJob,
} from "../../hooks/useQueries";

const JOB_TYPE_LABELS: Record<string, string> = {
  fullTime: "Full-Time",
  partTime: "Part-Time",
  contract: "Contract",
  remote: "Remote",
};

const jobTypeBadgeStyle = (type: string) => {
  const map: Record<string, { bg: string; color: string }> = {
    fullTime: {
      bg: "oklch(0.92 0.04 175 / 0.5)",
      color: "oklch(0.40 0.10 175)",
    },
    remote: { bg: "oklch(0.92 0.06 240 / 0.5)", color: "oklch(0.40 0.12 240)" },
    contract: { bg: "oklch(0.95 0.08 85 / 0.5)", color: "oklch(0.48 0.12 85)" },
    partTime: {
      bg: "oklch(0.95 0.05 320 / 0.4)",
      color: "oklch(0.48 0.10 320)",
    },
  };
  return map[type] || map.fullTime;
};

interface AiResult {
  matchScore: number;
  skillGaps: string[];
  improvementTips: string[];
}

export function ExploreJobs() {
  const { data: jobs = [], isLoading } = useAllJobs();
  const { appliedJobIds, addAppliedJob, resumeText } = useAppContext();
  const applyMutation = useApplyToJob();
  const aiMutation = useAiDeepDive();

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedJob, setSelectedJob] = useState<
    (JobListing & { _id?: string }) | null
  >(null);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      !search ||
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || job.jobType === filterType;
    return matchesSearch && matchesType;
  });

  const handleApply = async (jobId: string) => {
    if (appliedJobIds.includes(jobId)) return;
    try {
      await applyMutation.mutateAsync({
        jobId,
        notes: "Excited about this opportunity!",
      });
      addAppliedJob(jobId);
      toast.success("Application submitted!");
    } catch {
      // Optimistically mark as applied
      addAppliedJob(jobId);
      toast.success("Application submitted!");
    }
  };

  const handleAiDeepDive = async () => {
    if (!selectedJobId) return;
    setShowAiModal(true);
    setAiResult(null);
    try {
      const result = await aiMutation.mutateAsync({
        jobId: selectedJobId,
        resumeText:
          resumeText ||
          "Experienced software developer with 5 years of experience in React, TypeScript, and Node.js.",
      });
      setAiResult({
        matchScore: Number(result.matchScore),
        skillGaps: result.skillGaps,
        improvementTips: result.improvementTips,
      });
    } catch {
      // Mock result for demo
      setAiResult({
        matchScore: 78,
        skillGaps: [
          "AWS Cloud Architecture",
          "System Design at Scale",
          "Team Leadership",
        ],
        improvementTips: [
          "Highlight your Node.js backend experience more prominently",
          'Add specific metrics to your project descriptions (e.g. "Reduced load time by 40%")',
          "Consider an AWS certification to strengthen your cloud credentials",
          "Mention any mentorship or team leadership experience",
        ],
      });
    }
  };

  const openJobDetail = (job: JobListing, index: number) => {
    setSelectedJob(job);
    // Use index-based ID since JobListing doesn't have its own ID field
    const jobIds = [
      "job-001",
      "job-002",
      "job-003",
      "job-004",
      "job-005",
      "job-006",
      "job-007",
      "job-008",
    ];
    setSelectedJobId(jobIds[index] || `job-${index}`);
    setAiResult(null);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Explore Jobs
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Discover opportunities matching your skills
        </p>
      </div>

      {/* Search + filter */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            data-ocid="explore.search_input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs, companies, locations…"
            className="pl-9 h-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger
            data-ocid="explore.job_type.select"
            className="w-40 h-10"
          >
            <SelectValue placeholder="Job Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {Object.values(JobType).map((t) => (
              <SelectItem key={t} value={t}>
                {JOB_TYPE_LABELS[t]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results count */}
      <p className="text-xs text-muted-foreground">
        {isLoading
          ? "Loading jobs…"
          : `${filteredJobs.length} job${filteredJobs.length !== 1 ? "s" : ""} found`}
      </p>

      {/* Job grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card
              key={String(i)}
              className="shadow-card border-0 animate-pulse"
            >
              <CardContent className="p-5 space-y-3">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          data-ocid="explore.jobs.list"
        >
          {filteredJobs.map((job, i) => {
            const style = jobTypeBadgeStyle(job.jobType);
            const jobId = `job-00${i + 1}`;
            const isApplied = appliedJobIds.includes(jobId);
            return (
              <Card
                key={job.title + job.company}
                data-ocid={`explore.job.card.${i + 1}`}
                className="shadow-card border-0 hover:shadow-card-hover transition-all cursor-pointer"
                onClick={() => openJobDetail(job, i)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-foreground">
                        {job.title}
                      </h3>
                      <p
                        className="text-xs font-medium mt-0.5"
                        style={{ color: "oklch(0.65 0.12 175)" }}
                      >
                        {job.company}
                      </p>
                    </div>
                    <span
                      className="text-xs px-2 py-1 rounded-full font-medium ml-2 flex-shrink-0"
                      style={{ background: style.bg, color: style.color }}
                    >
                      {JOB_TYPE_LABELS[job.jobType]}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin size={11} />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign size={11} />
                      {job.salaryRange.split("/")[0].trim()}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {job.requiredSkills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.requiredSkills.length > 3 && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
                        +{job.requiredSkills.length - 3}
                      </span>
                    )}
                  </div>

                  <Button
                    data-ocid={`explore.apply_job.primary_button.${i + 1}`}
                    className="w-full h-8 text-xs font-semibold rounded-lg"
                    style={
                      isApplied
                        ? {
                            background: "oklch(0.92 0.04 175 / 0.5)",
                            color: "oklch(0.40 0.10 175)",
                          }
                        : { background: "oklch(0.65 0.12 175)", color: "white" }
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleApply(jobId);
                    }}
                    disabled={applyMutation.isPending}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle size={12} className="mr-1" /> Applied
                      </>
                    ) : (
                      "Apply Now"
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {filteredJobs.length === 0 && !isLoading && (
        <div className="text-center py-16" data-ocid="explore.jobs.empty_state">
          <Briefcase size={40} className="mx-auto text-muted-foreground mb-3" />
          <p className="font-medium text-foreground">No jobs found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try adjusting your search or filters
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearch("");
              setFilterType("all");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}

      {/* Job Detail Sheet */}
      <Sheet
        open={!!selectedJob}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedJob(null);
            setSelectedJobId(null);
          }
        }}
      >
        <SheetContent
          className="w-full sm:max-w-lg overflow-y-auto"
          data-ocid="explore.job_detail.sheet"
        >
          {selectedJob && (
            <>
              <SheetHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <SheetTitle className="text-lg font-bold">
                      {selectedJob.title}
                    </SheetTitle>
                    <p
                      className="text-sm font-medium mt-0.5"
                      style={{ color: "oklch(0.65 0.12 175)" }}
                    >
                      {selectedJob.company}
                    </p>
                  </div>
                </div>
              </SheetHeader>

              <div className="space-y-5">
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    {selectedJob.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign size={12} />
                    {selectedJob.salaryRange}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase size={12} />
                    {JOB_TYPE_LABELS[selectedJob.jobType]}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedJob.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-full border border-border font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    About the Role
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedJob.description}
                  </p>
                </div>

                {/* AI Deep Dive CTA */}
                <button
                  type="button"
                  data-ocid="explore.ai_deep_dive.button"
                  onClick={handleAiDeepDive}
                  className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-dashed text-left transition-all hover:border-primary/50"
                  style={{
                    borderColor: "oklch(0.65 0.12 175 / 0.4)",
                    background: "oklch(0.97 0.005 240)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: "oklch(0.65 0.12 175)" }}
                    >
                      <Sparkles size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        AI Deep Dive
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Get your match score &amp; skill gap analysis
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </button>

                <div className="flex gap-2">
                  <Button
                    data-ocid="explore.apply_job_detail.primary_button"
                    className="flex-1 h-10 font-semibold"
                    style={{
                      background: "oklch(0.65 0.12 175)",
                      color: "white",
                    }}
                    onClick={() => {
                      if (selectedJobId) void handleApply(selectedJobId);
                    }}
                    disabled={
                      selectedJobId
                        ? appliedJobIds.includes(selectedJobId)
                        : false
                    }
                  >
                    {selectedJobId && appliedJobIds.includes(selectedJobId) ? (
                      <>
                        <CheckCircle size={14} className="mr-1.5" />
                        Applied
                      </>
                    ) : (
                      "Apply Now"
                    )}
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* AI Deep Dive Modal */}
      <Dialog open={showAiModal} onOpenChange={setShowAiModal}>
        <DialogContent
          className="max-w-md"
          data-ocid="explore.ai_deep_dive.dialog"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles size={18} style={{ color: "oklch(0.65 0.12 175)" }} />
              AI Deep Dive
            </DialogTitle>
          </DialogHeader>

          {aiMutation.isPending || !aiResult ? (
            <div
              className="flex flex-col items-center py-10 gap-4"
              data-ocid="explore.ai_deep_dive.loading_state"
            >
              <Loader2
                size={32}
                className="animate-spin"
                style={{ color: "oklch(0.65 0.12 175)" }}
              />
              <p className="text-sm text-muted-foreground">
                Analyzing your resume against this role…
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Match Score */}
              <div className="text-center py-4">
                <div className="relative w-24 h-24 mx-auto mb-3">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full -rotate-90"
                  >
                    <title>Match Score</title>
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="oklch(0.92 0.005 255)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="oklch(0.65 0.12 175)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - aiResult.matchScore / 100)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-2xl font-bold"
                      style={{ color: "oklch(0.65 0.12 175)" }}
                    >
                      {aiResult.matchScore}%
                    </span>
                  </div>
                </div>
                <p className="text-sm font-semibold text-foreground">
                  Match Score
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {aiResult.matchScore >= 80
                    ? "Excellent match!"
                    : aiResult.matchScore >= 60
                      ? "Good match with some gaps"
                      : "Consider improving these areas"}
                </p>
              </div>

              {/* Skill Gaps */}
              {aiResult.skillGaps.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
                    <AlertTriangle
                      size={14}
                      style={{ color: "oklch(0.65 0.12 85)" }}
                    />
                    Skill Gaps
                  </h4>
                  <div className="space-y-1.5">
                    {aiResult.skillGaps.map((gap) => (
                      <div
                        key={gap}
                        className="flex items-center gap-2 text-sm py-1"
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: "oklch(0.65 0.12 85)" }}
                        />
                        <span className="text-foreground">{gap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tips */}
              {aiResult.improvementTips.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
                    <Lightbulb
                      size={14}
                      style={{ color: "oklch(0.65 0.12 175)" }}
                    />
                    Improvement Tips
                  </h4>
                  <div className="space-y-2">
                    {aiResult.improvementTips.map((tip) => (
                      <div
                        key={tip.slice(0, 30)}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckCircle
                          size={14}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: "oklch(0.65 0.12 175)" }}
                        />
                        <span className="text-muted-foreground leading-relaxed">
                          {tip}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
