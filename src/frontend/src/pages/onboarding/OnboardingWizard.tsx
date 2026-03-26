import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ExperienceLevel, JobType } from "../../backend";
import type { UserProfile } from "../../backend";
import { useAppContext } from "../../context/AppContext";
import { useSaveProfile } from "../../hooks/useQueries";

const STEPS = [
  "Personal Info",
  "Skills",
  "Experience",
  "Preferences",
  "Summary",
];

const EXP_LEVELS: { value: ExperienceLevel; label: string; desc: string }[] = [
  {
    value: ExperienceLevel.junior,
    label: "Junior",
    desc: "0–2 years of experience",
  },
  {
    value: ExperienceLevel.mid,
    label: "Mid-Level",
    desc: "3–5 years of experience",
  },
  {
    value: ExperienceLevel.senior,
    label: "Senior",
    desc: "6–10 years of experience",
  },
  {
    value: ExperienceLevel.lead,
    label: "Lead / Principal",
    desc: "10+ years, team leadership",
  },
];

const JOB_PREFS: { value: JobType; label: string; desc: string }[] = [
  { value: JobType.fullTime, label: "Full-Time", desc: "Permanent position" },
  { value: JobType.partTime, label: "Part-Time", desc: "Reduced hours" },
  { value: JobType.contract, label: "Contract", desc: "Fixed-term engagement" },
  { value: JobType.remote, label: "Remote", desc: "Work from anywhere" },
];

const SUGGESTED_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "SQL",
  "Product Management",
  "UI/UX Design",
  "Data Analysis",
  "DevOps",
  "AWS",
  "Figma",
];

export function OnboardingWizard() {
  const { setProfile } = useAppContext();
  const saveProfile = useSaveProfile();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    ExperienceLevel.mid,
  );
  const [jobPreferences, setJobPreferences] = useState<JobType[]>([
    JobType.fullTime,
  ]);

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setSkillInput("");
  };

  const removeSkill = (skill: string) =>
    setSkills((prev) => prev.filter((s) => s !== skill));

  const togglePref = (pref: JobType) => {
    setJobPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref],
    );
  };

  const handleComplete = async () => {
    const profile: UserProfile = {
      name,
      location,
      bio,
      skills,
      experienceLevel,
      jobPreferences,
      onboardingComplete: true,
      resumeUploaded: false,
    };
    try {
      await saveProfile.mutateAsync(profile);
      setProfile(profile);
      toast.success("Profile saved! Now upload your resume.");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    }
  };

  const canProceed = [
    name.trim().length > 0 && location.trim().length > 0,
    skills.length > 0,
    true,
    jobPreferences.length > 0,
    true,
  ][step];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ background: "oklch(0.97 0.005 240)" }}
    >
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "oklch(0.65 0.12 175)" }}
          >
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">
              GoCareer
            </h1>
            <p className="text-xs text-muted-foreground">
              Let’s set up your profile
            </p>
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all"
                style={
                  i < step
                    ? { background: "oklch(0.65 0.12 175)", color: "white" }
                    : i === step
                      ? { background: "oklch(0.19 0.06 248)", color: "white" }
                      : {
                          background: "oklch(0.92 0.005 255)",
                          color: "oklch(0.50 0.008 258)",
                        }
                }
              >
                {i < step ? <Check size={12} /> : i + 1}
              </div>
              <span
                className="text-xs font-medium hidden sm:block"
                style={{
                  color:
                    i === step
                      ? "oklch(0.17 0.015 258)"
                      : "oklch(0.60 0.008 258)",
                }}
              >
                {s}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className="flex-1 h-0.5 rounded-full"
                  style={{
                    background:
                      i < step
                        ? "oklch(0.65 0.12 175)"
                        : "oklch(0.92 0.005 255)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="bg-card rounded-2xl p-8 shadow-card">
          {/* Step 1: Personal Info */}
          {step === 0 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h2 className="text-xl font-display font-bold text-foreground">
                  Personal Information
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Tell us about yourself
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    data-ocid="onboarding.name.input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amara Okonkwo"
                    className="mt-1.5 h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="location" className="text-sm font-medium">
                    Location *
                  </Label>
                  <Input
                    id="location"
                    data-ocid="onboarding.location.input"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Lagos, Nigeria"
                    className="mt-1.5 h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="bio" className="text-sm font-medium">
                    Professional Bio
                  </Label>
                  <Textarea
                    id="bio"
                    data-ocid="onboarding.bio.textarea"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Brief description of your professional background and goals…"
                    className="mt-1.5 resize-none"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Skills */}
          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h2 className="text-xl font-display font-bold text-foreground">
                  Your Skills
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Add skills that represent your expertise
                </p>
              </div>
              <div className="flex gap-2">
                <Input
                  data-ocid="onboarding.skill.input"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill(skillInput);
                    }
                  }}
                  placeholder="Type a skill and press Enter"
                  className="h-10 flex-1"
                />
                <Button
                  data-ocid="onboarding.skill.add_button"
                  onClick={() => addSkill(skillInput)}
                  variant="outline"
                  className="h-10"
                >
                  Add
                </Button>
              </div>
              {skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                      style={{
                        background: "oklch(0.92 0.04 175 / 0.5)",
                        color: "oklch(0.40 0.10 175)",
                      }}
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="hover:opacity-70"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">
                  Suggested
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).map(
                    (skill) => (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => addSkill(skill)}
                        className="px-3 py-1.5 rounded-full text-sm border border-border hover:border-primary/50 hover:bg-accent transition-all"
                      >
                        {skill}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Experience */}
          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h2 className="text-xl font-display font-bold text-foreground">
                  Experience Level
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Select the level that best describes you
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {EXP_LEVELS.map(({ value, label, desc }) => (
                  <button
                    type="button"
                    key={value}
                    data-ocid={`onboarding.exp_${value}.toggle`}
                    onClick={() => setExperienceLevel(value)}
                    className={cn(
                      "p-4 rounded-xl border-2 text-left transition-all",
                      experienceLevel === value
                        ? "border-primary/70"
                        : "border-border hover:border-border/80 hover:bg-accent",
                    )}
                    style={
                      experienceLevel === value
                        ? { background: "oklch(0.92 0.04 175 / 0.3)" }
                        : {}
                    }
                  >
                    <p className="font-semibold text-sm text-foreground">
                      {label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Preferences */}
          {step === 3 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h2 className="text-xl font-display font-bold text-foreground">
                  Job Preferences
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  What types of roles are you looking for?
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {JOB_PREFS.map(({ value, label, desc }) => {
                  const selected = jobPreferences.includes(value);
                  return (
                    <button
                      type="button"
                      key={value}
                      data-ocid={`onboarding.pref_${value}.toggle`}
                      onClick={() => togglePref(value)}
                      className={cn(
                        "p-4 rounded-xl border-2 text-left transition-all",
                        selected
                          ? "border-primary/70"
                          : "border-border hover:border-border/80 hover:bg-accent",
                      )}
                      style={
                        selected
                          ? { background: "oklch(0.92 0.04 175 / 0.3)" }
                          : {}
                      }
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-sm text-foreground">
                          {label}
                        </p>
                        {selected && (
                          <div
                            className="w-4 h-4 rounded-full flex items-center justify-center"
                            style={{ background: "oklch(0.65 0.12 175)" }}
                          >
                            <Check size={10} className="text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Summary */}
          {step === 4 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h2 className="text-xl font-display font-bold text-foreground">
                  Review Your Profile
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Everything look good? You can edit this later.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Name", value: name },
                  { label: "Location", value: location },
                  { label: "Bio", value: bio || "Not provided" },
                  {
                    label: "Experience",
                    value: EXP_LEVELS.find((e) => e.value === experienceLevel)
                      ?.label,
                  },
                  { label: "Skills", value: skills.join(", ") || "None" },
                  {
                    label: "Preferences",
                    value: JOB_PREFS.filter((p) =>
                      jobPreferences.includes(p.value),
                    )
                      .map((p) => p.label)
                      .join(", "),
                  },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex gap-4 py-2 border-b border-border"
                  >
                    <span className="text-sm font-medium text-muted-foreground w-28 flex-shrink-0">
                      {label}
                    </span>
                    <span className="text-sm text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <Button
              data-ocid="onboarding.back.button"
              variant="outline"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
              className="h-10"
            >
              <ArrowLeft size={16} className="mr-1" /> Back
            </Button>
            {step < 4 ? (
              <Button
                data-ocid="onboarding.next.button"
                onClick={() => setStep((s) => s + 1)}
                disabled={!canProceed}
                className="h-10"
                style={{ background: "oklch(0.65 0.12 175)", color: "white" }}
              >
                Next <ArrowRight size={16} className="ml-1" />
              </Button>
            ) : (
              <Button
                data-ocid="onboarding.complete.primary_button"
                onClick={handleComplete}
                disabled={saveProfile.isPending}
                className="h-10"
                style={{ background: "oklch(0.65 0.12 175)", color: "white" }}
              >
                {saveProfile.isPending ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" /> Saving…
                  </>
                ) : (
                  <>
                    Complete Setup <Check size={16} className="ml-1" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
