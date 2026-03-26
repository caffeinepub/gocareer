import type { Principal } from "@icp-sdk/core/principal";
import type { JobListing } from "../backend";
import { ExperienceLevel, JobType } from "../backend";

export interface SeedJob {
  id: string;
  listing: Omit<JobListing, "employer"> & { employer?: Principal };
}

export function getSeedJobs(
  employer: Principal,
): Array<{ id: string; listing: JobListing }> {
  const now = BigInt(Date.now()) * BigInt(1_000_000);
  return [
    {
      id: "job-001",
      listing: {
        title: "Senior Software Engineer",
        company: "InnovateTech Solutions",
        location: "Lagos, Nigeria",
        country: "Nigeria",
        jobType: JobType.fullTime,
        salaryRange: "₦8,000,000 – ₦12,000,000 / year",
        description:
          "Join our world-class engineering team to build scalable, high-performance web applications. You will lead technical architecture discussions, mentor junior developers, and drive best practices across the team. We use React, Node.js, TypeScript, and AWS at scale.",
        requiredSkills: [
          "React",
          "TypeScript",
          "Node.js",
          "AWS",
          "System Design",
        ],
        employer,
        postedAt: now,
      },
    },
    {
      id: "job-002",
      listing: {
        title: "Product Manager",
        company: "FinEdge Africa",
        location: "Abuja, Nigeria",
        country: "Nigeria",
        jobType: JobType.fullTime,
        salaryRange: "₦7,500,000 – ₦10,000,000 / year",
        description:
          "Drive product strategy and roadmap for our flagship fintech platform serving 2M+ users. Collaborate with engineering, design, and business stakeholders to deliver impactful features. Strong analytical and communication skills required.",
        requiredSkills: [
          "Product Strategy",
          "Agile",
          "Data Analysis",
          "User Research",
          "Roadmapping",
        ],
        employer,
        postedAt: now,
      },
    },
    {
      id: "job-003",
      listing: {
        title: "UX/UI Designer",
        company: "PixelCraft Studios",
        location: "Remote",
        country: "Nigeria",
        jobType: JobType.remote,
        salaryRange: "₦4,500,000 – ₦6,500,000 / year",
        description:
          "Create beautiful, intuitive digital experiences for our portfolio of consumer apps. You'll own the end-to-end design process — from user research and wireframes to polished high-fidelity prototypes. Proficiency in Figma is essential.",
        requiredSkills: [
          "Figma",
          "User Research",
          "Prototyping",
          "Design Systems",
          "Accessibility",
        ],
        employer,
        postedAt: now,
      },
    },
    {
      id: "job-004",
      listing: {
        title: "Data Analyst",
        company: "DataSphere Analytics",
        location: "Lagos, Nigeria",
        country: "Nigeria",
        jobType: JobType.fullTime,
        salaryRange: "₦5,000,000 – ₦8,000,000 / year",
        description:
          "Turn complex datasets into actionable business intelligence. Work with stakeholders to define KPIs, build dashboards in Tableau and Power BI, and deliver insights that shape company strategy. SQL and Python proficiency required.",
        requiredSkills: ["SQL", "Python", "Tableau", "Power BI", "Statistics"],
        employer,
        postedAt: now,
      },
    },
    {
      id: "job-005",
      listing: {
        title: "DevOps Engineer",
        company: "CloudBase Nigeria",
        location: "Remote",
        country: "Nigeria",
        jobType: JobType.remote,
        salaryRange: "₦6,000,000 – ₦9,500,000 / year",
        description:
          "Own and improve our cloud infrastructure on GCP and AWS. Build CI/CD pipelines, manage Kubernetes clusters, and ensure 99.9% uptime for critical services. Experience with Terraform, Docker, and monitoring tools like Grafana is a plus.",
        requiredSkills: [
          "Kubernetes",
          "Terraform",
          "Docker",
          "CI/CD",
          "GCP",
          "AWS",
        ],
        employer,
        postedAt: now,
      },
    },
    {
      id: "job-006",
      listing: {
        title: "Marketing Manager",
        company: "GrowthLoop Media",
        location: "Lagos, Nigeria",
        country: "Nigeria",
        jobType: JobType.fullTime,
        salaryRange: "₦5,500,000 – ₦7,500,000 / year",
        description:
          "Lead integrated marketing campaigns across digital, social, and content channels. Drive brand awareness and user acquisition for our growing platform. You'll manage a team of 4 and own a significant media budget.",
        requiredSkills: [
          "Digital Marketing",
          "SEO/SEM",
          "Content Strategy",
          "Analytics",
          "Campaign Management",
        ],
        employer,
        postedAt: now,
      },
    },
    {
      id: "job-007",
      listing: {
        title: "Backend Engineer (Go)",
        company: "PayStream Technologies",
        location: "Lagos, Nigeria",
        country: "Nigeria",
        jobType: JobType.contract,
        salaryRange: "₦600,000 – ₦900,000 / month",
        description:
          "Build high-throughput payment processing microservices in Go. You'll design RESTful and gRPC APIs, work with PostgreSQL and Redis, and contribute to our event-driven architecture built on Kafka.",
        requiredSkills: ["Go", "Microservices", "PostgreSQL", "Kafka", "gRPC"],
        employer,
        postedAt: now,
      },
    },
    {
      id: "job-008",
      listing: {
        title: "Frontend Engineer (React)",
        company: "EduBridge Africa",
        location: "Remote",
        country: "Nigeria",
        jobType: JobType.remote,
        salaryRange: "₦5,000,000 – ₦7,000,000 / year",
        description:
          "Build beautiful, accessible learning interfaces used by 500K+ students across Africa. You'll work in a modern React + TypeScript stack, collaborate closely with designers, and champion performance and accessibility standards.",
        requiredSkills: [
          "React",
          "TypeScript",
          "CSS",
          "Accessibility",
          "Performance Optimization",
        ],
        employer,
        postedAt: now,
      },
    },
  ];
}
