import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import type { UserProfile } from "../backend";

export type AppPage =
  | "dashboard"
  | "explore"
  | "applications"
  | "messages"
  | "profile"
  | "settings";

export interface AppContextType {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
  appliedJobIds: string[];
  addAppliedJob: (jobId: string) => void;
  resumeText: string;
  setResumeText: (text: string) => void;
  resumeFileName: string;
  setResumeFileName: (name: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [currentPage, setCurrentPage] = useState<AppPage>("dashboard");
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("gocareer_applied_jobs") || "[]");
    } catch {
      return [];
    }
  });
  const [resumeText, setResumeText] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");

  const setProfile = useCallback((p: UserProfile | null) => {
    setProfileState(p);
  }, []);

  const addAppliedJob = useCallback((jobId: string) => {
    setAppliedJobIds((prev) => {
      const next = prev.includes(jobId) ? prev : [...prev, jobId];
      localStorage.setItem("gocareer_applied_jobs", JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        currentPage,
        setCurrentPage,
        appliedJobIds,
        addAppliedJob,
        resumeText,
        setResumeText,
        resumeFileName,
        setResumeFileName,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
