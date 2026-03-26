import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Edit2, Plus, Save, Upload, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ExperienceLevel, JobType } from "../../backend";
import { useAppContext } from "../../context/AppContext";
import { useSaveProfile } from "../../hooks/useQueries";

const EXP_LABELS: Record<string, string> = {
  junior: "Junior",
  mid: "Mid-Level",
  senior: "Senior",
  lead: "Lead",
};

const JOB_TYPE_LABELS: Record<string, string> = {
  fullTime: "Full-Time",
  partTime: "Part-Time",
  contract: "Contract",
  remote: "Remote",
};

export function Profile() {
  const { profile, setProfile, resumeFileName } = useAppContext();
  const saveProfile = useSaveProfile();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.name || "");
  const [location, setLocation] = useState(profile?.location || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [skills, setSkills] = useState<string[]>(profile?.skills || []);
  const [skillInput, setSkillInput] = useState("");

  const startEdit = () => {
    setName(profile?.name || "");
    setLocation(profile?.location || "");
    setBio(profile?.bio || "");
    setSkills(profile?.skills || []);
    setEditing(true);
  };

  const cancel = () => setEditing(false);

  const save = async () => {
    if (!profile) return;
    const updated = { ...profile, name, location, bio, skills };
    try {
      await saveProfile.mutateAsync(updated);
      setProfile(updated);
      setEditing(false);
      toast.success("Profile updated!");
    } catch {
      toast.error("Failed to save profile.");
    }
  };

  const addSkill = (s: string) => {
    const t = s.trim();
    if (t && !skills.includes(t)) setSkills((prev) => [...prev, t]);
    setSkillInput("");
  };

  const removeSkill = (s: string) =>
    setSkills((prev) => prev.filter((x) => x !== s));

  if (!profile) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            My Profile
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage your professional information
          </p>
        </div>
        {!editing ? (
          <Button
            data-ocid="profile.edit.button"
            variant="outline"
            onClick={startEdit}
            className="h-9"
          >
            <Edit2 size={14} className="mr-1.5" /> Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              data-ocid="profile.cancel.cancel_button"
              variant="outline"
              onClick={cancel}
              className="h-9"
            >
              <X size={14} className="mr-1.5" /> Cancel
            </Button>
            <Button
              data-ocid="profile.save.save_button"
              onClick={save}
              disabled={saveProfile.isPending}
              className="h-9"
              style={{ background: "oklch(0.65 0.12 175)", color: "white" }}
            >
              <Save size={14} className="mr-1.5" />
              {saveProfile.isPending ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        )}
      </div>

      {/* Profile Header Card */}
      <Card className="shadow-card border-0">
        <CardContent className="p-6">
          <div className="flex items-center gap-5">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.12 175), oklch(0.55 0.14 240))",
              }}
            >
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {profile.name}
              </h2>
              <p className="text-sm" style={{ color: "oklch(0.65 0.12 175)" }}>
                {EXP_LABELS[profile.experienceLevel]} ·{" "}
                {profile.jobPreferences
                  .map((p) => JOB_TYPE_LABELS[p])
                  .join(", ")}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {profile.location}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal Info */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {editing ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-medium">Full Name</Label>
                  <Input
                    data-ocid="profile.name.input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 h-9"
                  />
                </div>
                <div>
                  <Label className="text-xs font-medium">Location</Label>
                  <Input
                    data-ocid="profile.location.input"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1.5 h-9"
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs font-medium">Bio</Label>
                <Textarea
                  data-ocid="profile.bio.textarea"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="mt-1.5 resize-none"
                  rows={3}
                />
              </div>
            </>
          ) : (
            <dl className="space-y-3">
              {[
                { label: "Full Name", value: profile.name },
                { label: "Location", value: profile.location },
                {
                  label: "Experience Level",
                  value: EXP_LABELS[profile.experienceLevel],
                },
                {
                  label: "Job Preferences",
                  value: profile.jobPreferences
                    .map((p) => JOB_TYPE_LABELS[p])
                    .join(", "),
                },
                { label: "Bio", value: profile.bio || "Not provided" },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-4">
                  <dt className="text-xs font-medium text-muted-foreground w-36 flex-shrink-0 pt-0.5">
                    {label}
                  </dt>
                  <dd className="text-sm text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </CardContent>
      </Card>

      {/* Skills */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Skills</CardTitle>
        </CardHeader>
        <CardContent>
          {editing ? (
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input
                  data-ocid="profile.skill.input"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill(skillInput);
                    }
                  }}
                  placeholder="Add a skill…"
                  className="h-9 flex-1"
                />
                <Button
                  variant="outline"
                  onClick={() => addSkill(skillInput)}
                  className="h-9"
                >
                  <Plus size={14} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm"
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
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {(profile.skills || []).map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{
                    background: "oklch(0.92 0.04 175 / 0.5)",
                    color: "oklch(0.40 0.10 175)",
                  }}
                >
                  {skill}
                </span>
              ))}
              {profile.skills?.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No skills added yet.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Resume */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Resume</CardTitle>
        </CardHeader>
        <CardContent>
          {profile.resumeUploaded ? (
            <div
              className="flex items-center justify-between p-4 rounded-xl"
              style={{ background: "oklch(0.97 0.005 240)" }}
            >
              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  style={{ color: "oklch(0.65 0.12 175)" }}
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {resumeFileName || profile.resumeFileId || "resume.pdf"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Uploaded successfully
                  </p>
                </div>
              </div>
              <Button
                data-ocid="profile.resume.upload_button"
                variant="outline"
                size="sm"
                className="h-8"
                onClick={() =>
                  document.getElementById("profile-resume-input")?.click()
                }
              >
                <Upload size={13} className="mr-1.5" /> Replace
              </Button>
              <input
                id="profile-resume-input"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
              />
            </div>
          ) : (
            <Button
              data-ocid="profile.resume_upload.upload_button"
              variant="outline"
              onClick={() =>
                document.getElementById("profile-resume-input")?.click()
              }
              className="h-10"
            >
              <Upload size={14} className="mr-1.5" /> Upload Resume
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
