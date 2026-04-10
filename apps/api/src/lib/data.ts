import type { Job } from "@career-one-stop/types";

export const jobs: Job[] = [
  {
    id: "job_1",
    canonicalId: "github_senior_fs_001",
    title: "Senior Full-Stack Engineer",
    companyName: "Orbit Labs",
    country: "Global",
    timezone: "UTC±3",
    salaryMin: 110000,
    salaryMax: 150000,
    currency: "USD",
    remoteScope: "worldwide",
    remoteViabilityScore: 94,
    applyConfidenceScore: 93,
    freshnessVerifiedAt: new Date().toISOString(),
    aiFitSummary: "Excellent fit for engineers with TypeScript, platform, and API architecture depth.",
    sourceTrustScore: 90,
    applyUrl: "https://example.com/jobs/1",
    description: "Own end-to-end product systems across web and API surfaces.",
    skills: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
    postedAt: new Date().toISOString()
  },
  {
    id: "job_2",
    canonicalId: "greenbyte_product_designer_001",
    title: "Staff Product Designer",
    companyName: "Greenbyte",
    country: "EMEA",
    timezone: "UTC+1",
    salaryMin: 90000,
    salaryMax: 130000,
    currency: "USD",
    remoteScope: "region_restricted",
    remoteViabilityScore: 88,
    applyConfidenceScore: 96,
    freshnessVerifiedAt: new Date().toISOString(),
    aiFitSummary: "Great match if you have strong UX systems and editorial visual storytelling skills.",
    sourceTrustScore: 93,
    applyUrl: "https://example.com/jobs/2",
    description: "Define a premium design language for AI-powered hiring workflows.",
    skills: ["Figma", "Design Systems", "User Research"],
    postedAt: new Date().toISOString()
  }
];
