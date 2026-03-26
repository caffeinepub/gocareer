import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    bio: string;
    experienceLevel: ExperienceLevel;
    resumeUploaded: boolean;
    name: string;
    onboardingComplete: boolean;
    jobPreferences: Array<JobType>;
    resumeFileId?: string;
    skills: Array<string>;
    location: string;
}
export interface Application {
    status: ApplicationStatus;
    appliedAt: bigint;
    jobId: string;
    notes: string;
    candidate: Principal;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface AIDeepDiveResult {
    skillGaps: Array<string>;
    improvementTips: Array<string>;
    matchScore: bigint;
}
export interface JobListing {
    title: string;
    postedAt: bigint;
    country: string;
    jobType: JobType;
    description: string;
    company: string;
    employer: Principal;
    salaryRange: string;
    requiredSkills: Array<string>;
    location: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Message {
    content: string;
    sender: Principal;
    timestamp: bigint;
}
export interface Conversation {
    participants: Array<Principal>;
    messages: Array<Message>;
}
export enum ApplicationStatus {
    offer = "offer",
    interview = "interview",
    applied = "applied",
    rejected = "rejected"
}
export enum ExperienceLevel {
    mid = "mid",
    junior = "junior",
    lead = "lead",
    senior = "senior"
}
export enum JobType {
    remote = "remote",
    contract = "contract",
    partTime = "partTime",
    fullTime = "fullTime"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    aiDeepDive(jobId: string, resumeText: string): Promise<AIDeepDiveResult>;
    applyToJob(jobId: string, notes: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createOrUpdateProfile(profile: UserProfile): Promise<void>;
    getAllJobIds(): Promise<Array<string>>;
    getAllJobs(): Promise<Array<JobListing>>;
    getApplicationsForJob(jobId: string): Promise<Array<Application>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getConversation(conversationId: string): Promise<Conversation>;
    getJob(jobId: string): Promise<JobListing | null>;
    getProfile(user: Principal): Promise<UserProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    postJob(jobId: string, listing: JobListing): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    sendMessage(conversationId: string, recipients: Array<Principal>, content: string): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
