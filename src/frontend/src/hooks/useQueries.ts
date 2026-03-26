import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { JobListing, UserProfile } from "../backend";
import { useActor } from "./useActor";

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAllJobs() {
  const { actor, isFetching } = useActor();
  return useQuery<JobListing[]>({
    queryKey: ["allJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllJobs();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 2,
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("No actor");
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}

export function useApplyToJob() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({ jobId, notes }: { jobId: string; notes: string }) => {
      if (!actor) throw new Error("No actor");
      await actor.applyToJob(jobId, notes);
    },
  });
}

export function useAiDeepDive() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      jobId,
      resumeText,
    }: { jobId: string; resumeText: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.aiDeepDive(jobId, resumeText);
    },
  });
}
