import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useAppContext } from "../../context/AppContext";
import { useSaveProfile } from "../../hooks/useQueries";

export function ResumeUpload() {
  const { profile, setProfile, setResumeText, setResumeFileName } =
    useAppContext();
  const saveProfile = useSaveProfile();
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (
        !file.name.endsWith(".pdf") &&
        !file.name.endsWith(".doc") &&
        !file.name.endsWith(".docx")
      ) {
        toast.error("Please upload a PDF or Word document.");
        return;
      }
      setSelectedFile(file);
      setResumeFileName(file.name);
      // Read as text for AI analysis
      const reader = new FileReader();
      reader.onload = (e) => {
        setResumeText((e.target?.result as string) || file.name);
      };
      reader.readAsText(file);
    },
    [setResumeText, setResumeFileName],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleContinue = async () => {
    if (!selectedFile || !profile) return;
    setIsUploading(true);
    try {
      const updatedProfile = {
        ...profile,
        resumeUploaded: true,
        resumeFileId: selectedFile.name,
      };
      await saveProfile.mutateAsync(updatedProfile);
      setProfile(updatedProfile);
      toast.success("Resume uploaded! Welcome to GoCareer.");
    } catch {
      toast.error("Failed to save. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ background: "oklch(0.97 0.005 240)" }}
    >
      <div className="w-full max-w-lg">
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
            <p className="text-xs text-muted-foreground">Almost there!</p>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-card">
          <div className="text-center mb-8">
            <div
              className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ background: "oklch(0.92 0.04 175 / 0.5)" }}
            >
              <FileText size={28} style={{ color: "oklch(0.55 0.12 175)" }} />
            </div>
            <h2 className="text-xl font-display font-bold text-foreground">
              Upload Your Resume
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Your resume helps employers find you and powers our AI Deep Dive
              matching.
            </p>
          </div>

          {/* Drop zone */}
          <label
            data-ocid="resume.dropzone"
            htmlFor="resume-file-input"
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={cn(
              "block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all",
              isDragging
                ? "border-primary bg-accent"
                : selectedFile
                  ? "border-primary/50 bg-accent"
                  : "border-border hover:border-primary/40 hover:bg-accent/50",
            )}
          >
            <input
              id="resume-file-input"
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFile(e.target.files[0]);
              }}
            />

            {selectedFile ? (
              <div className="flex flex-col items-center gap-3">
                <CheckCircle
                  size={32}
                  style={{ color: "oklch(0.65 0.12 175)" }}
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {(selectedFile.size / 1024).toFixed(0)} KB — Click to
                    replace
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Upload size={28} className="text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground text-sm">
                    Drag & drop your resume here
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    or click to browse — PDF, DOC, DOCX accepted
                  </p>
                </div>
              </div>
            )}
          </label>

          <div
            className="mt-4 p-3 rounded-xl text-xs"
            style={{
              background: "oklch(0.97 0.005 240)",
              color: "oklch(0.50 0.008 258)",
            }}
          >
            🔒 Your resume is stored securely and only shared with employers you
            apply to.
          </div>

          <Button
            data-ocid="resume.continue.primary_button"
            onClick={handleContinue}
            disabled={!selectedFile || isUploading}
            className="w-full h-11 mt-6 rounded-xl font-semibold"
            style={
              selectedFile
                ? { background: "oklch(0.65 0.12 175)", color: "white" }
                : {}
            }
          >
            {isUploading ? (
              <>
                <Loader2 size={16} className="mr-2 animate-spin" /> Saving…
              </>
            ) : (
              <>
                Continue to Dashboard <ArrowRight size={16} className="ml-2" />
              </>
            )}
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          You can update your resume anytime from your Profile page.
        </p>
      </div>
    </div>
  );
}
