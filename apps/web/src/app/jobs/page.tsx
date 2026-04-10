import { JobCard } from "../../components/JobCard";

const jobs = Array.from({ length: 6 }).map((_, idx) => ({
  id: `job_${idx + 1}`,
  canonicalId: `canonical_${idx + 1}`,
  title: ["Product Engineer", "Data Engineer", "Growth PM", "QA Automation Engineer", "Technical Writer", "DevRel Engineer"][idx],
  companyName: ["NovaTech", "Mapline", "ZeroLatency", "Helios", "Scriptive", "CloudEdge"][idx],
  country: "Worldwide",
  timezone: "UTC±4",
  remoteScope: "worldwide",
  remoteViabilityScore: 80 + idx,
  applyConfidenceScore: 90 - idx,
  freshnessVerifiedAt: new Date().toISOString(),
  aiFitSummary: "AI fit summary generated from resume and preferences.",
  sourceTrustScore: 85 + idx,
  applyUrl: "",
  description: "",
  skills: ["TypeScript"],
  postedAt: new Date().toISOString()
}));

export default function BrowseJobsPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold">Browse Remote Jobs</h1>
      <p className="mt-3 text-slate-300">Filter by skill, timezone, salary, visa support, async culture, and worldwide eligibility.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{jobs.map((job) => <JobCard key={job.id} job={job as never} />)}</div>
    </section>
  );
}
