import { Toaster } from "@/components/ui/sonner";
import { Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { AppLayout } from "./components/layout/AppLayout";
import { AppProvider, useAppContext } from "./context/AppContext";
import { getSeedJobs } from "./data/sampleJobs";
import { useActor } from "./hooks/useActor";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useUserProfile } from "./hooks/useQueries";
import { Applications } from "./pages/applications/Applications";
import { LoginPage } from "./pages/auth/LoginPage";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { ExploreJobs } from "./pages/jobs/ExploreJobs";
import { Messages } from "./pages/messages/Messages";
import { OnboardingWizard } from "./pages/onboarding/OnboardingWizard";
import { Profile } from "./pages/profile/Profile";
import { ResumeUpload } from "./pages/resume/ResumeUpload";
import { SettingsPage } from "./pages/settings/Settings";

function LoadingScreen({ message = "Loading…" }: { message?: string }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "oklch(0.97 0.005 240)" }}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: "oklch(0.65 0.12 175)" }}
        >
          <Loader2 size={24} className="text-white animate-spin" />
        </div>
        <p className="text-sm text-muted-foreground font-medium">{message}</p>
      </div>
    </div>
  );
}

function AppInner() {
  const { identity, isInitializing } = useInternetIdentity();
  const { actor, isFetching: isActorFetching } = useActor();
  const { data: profile, isLoading: isProfileLoading } = useUserProfile();
  const { profile: ctxProfile, setProfile, currentPage } = useAppContext();
  const seededRef = useRef(false);

  // Sync fetched profile into context
  useEffect(() => {
    if (profile !== undefined) {
      setProfile(profile);
    }
  }, [profile, setProfile]);

  // Seed sample jobs once after actor is ready
  useEffect(() => {
    if (!actor || isActorFetching || !identity || seededRef.current) return;
    seededRef.current = true;
    void (async () => {
      try {
        const jobs = await actor.getAllJobs();
        if (jobs.length < 3) {
          const employer = identity.getPrincipal();
          const seedJobs = getSeedJobs(employer);
          await Promise.all(
            seedJobs.map(({ id, listing }) =>
              actor.postJob(id, listing as Parameters<typeof actor.postJob>[1]),
            ),
          );
        }
      } catch (e) {
        console.warn("Seeding failed:", e);
      }
    })();
  }, [actor, isActorFetching, identity]);

  if (isInitializing || (identity && isActorFetching)) {
    return <LoadingScreen />;
  }

  if (!identity) {
    return <LoginPage />;
  }

  if (isProfileLoading) {
    return <LoadingScreen message="Loading your profile…" />;
  }

  const activeProfile = ctxProfile || profile;

  if (!activeProfile || !activeProfile.onboardingComplete) {
    return <OnboardingWizard />;
  }

  if (!activeProfile.resumeUploaded) {
    return <ResumeUpload />;
  }

  const pageMap: Record<string, React.ReactNode> = {
    dashboard: <Dashboard />,
    explore: <ExploreJobs />,
    applications: <Applications />,
    messages: <Messages />,
    profile: <Profile />,
    settings: <SettingsPage />,
  };

  return <AppLayout>{pageMap[currentPage] ?? <Dashboard />}</AppLayout>;
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
      <Toaster position="top-right" />
    </AppProvider>
  );
}
