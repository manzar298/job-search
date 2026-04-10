export type EmploymentType = "full_time" | "part_time" | "contract" | "freelance";

export interface Job {
  id: string;
  canonicalId: string;
  title: string;
  companyName: string;
  country: string;
  timezone: string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  remoteScope: "worldwide" | "region_restricted" | "country_specific";
  remoteViabilityScore: number;
  applyConfidenceScore: number;
  freshnessVerifiedAt: string;
  aiFitSummary?: string;
  sourceTrustScore: number;
  applyUrl: string;
  description: string;
  skills: string[];
  postedAt: string;
}

export interface CandidatePreference {
  roleKeywords: string[];
  targetCountries: string[];
  asyncOnly: boolean;
  visaSponsorship: boolean;
  salaryExpectation?: number;
  timezoneOffset: string;
  contractTypes: EmploymentType[];
}

export interface MatchResult {
  jobId: string;
  candidateId: string;
  fitScore: number;
  skillGap: string[];
  whyThisMatches: string;
  generatedAt: string;
}
