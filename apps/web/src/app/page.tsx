import Link from "next/link";
import { JobCard } from "../components/JobCard";

const featuredJobs = [
  {
    id: "job_1",
    canonicalId: "github_senior_fs_001",
    title: "Senior Full-Stack Engineer",
    companyName: "Orbit Labs",
    country: "Global",
    timezone: "UTC±3",
    remoteScope: "worldwide",
    remoteViabilityScore: 94,
    applyConfidenceScore: 93,
    freshnessVerifiedAt: new Date().toISOString(),
    aiFitSummary: "High match for engineers with product depth and remote execution excellence.",
    sourceTrustScore: 90,
    applyUrl: "https://example.com/jobs/1",
    description: "",
    skills: ["TypeScript"],
    postedAt: new Date().toISOString()
  }
];

export default function HomePage() {
  return (
    <div className="space-y-14">
      <section className="gradient-card rounded-3xl p-10">
        <p className="text-cyan-300">New Delhi, India · Global coverage</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight">Find world-class remote roles with AI-powered precision.</h1>
        <p className="mt-5 max-w-2xl text-slate-200">Career One Stop continuously validates listings, scores remote viability, and explains why each job matches your profile.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/jobs" className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Browse jobs</Link>
          <Link href="/onboarding" className="rounded-xl border border-white/20 px-5 py-3">Build AI profile</Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Featured remote jobs</h2>
        <div className="grid gap-4 md:grid-cols-2">{featuredJobs.map((job) => <JobCard key={job.id} job={job as never} />)}</div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Remote viability score", "Predicts role sustainability for distributed teams."],
          ["Apply confidence", "Verifies application link integrity and role consistency."],
          ["Timezone compatibility", "Matches your preferred overlap hours with teams."]
        ].map(([title, body]) => (
          <div key={title} className="gradient-card rounded-2xl p-5">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-300">{body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
