import Link from "next/link";
import type { Job } from "@career-one-stop/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <article className="gradient-card rounded-2xl p-5">
      <div className="mb-2 flex items-center justify-between text-xs text-cyan-200">
        <span>Freshness verified</span>
        <span>{job.timezone}</span>
      </div>
      <h3 className="text-lg font-semibold">{job.title}</h3>
      <p className="text-sm text-slate-300">{job.companyName} · {job.country}</p>
      <p className="mt-3 text-sm text-slate-200">{job.aiFitSummary}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-300">
        <span>Remote viability: {job.remoteViabilityScore}</span>
        <span>Apply confidence: {job.applyConfidenceScore}</span>
        <span>Source trust: {job.sourceTrustScore}</span>
        <span>Scope: {job.remoteScope}</span>
      </div>
      <Link href={`/jobs/${job.id}`} className="mt-4 inline-block rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950">
        View details
      </Link>
    </article>
  );
}
