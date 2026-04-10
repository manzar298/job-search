import Link from "next/link";

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <article className="space-y-6">
      <header className="gradient-card rounded-3xl p-8">
        <p className="text-cyan-300">Freshness verified 14 minutes ago</p>
        <h1 className="mt-2 text-4xl font-semibold">Senior Platform Engineer</h1>
        <p className="mt-2 text-slate-300">ID: {id} · Worldwide · UTC±3 overlap</p>
      </header>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="gradient-card rounded-2xl p-5">
          <h2 className="font-semibold">AI Fit Summary</h2>
          <p className="mt-2 text-slate-300">You are a strong match due to TypeScript architecture depth, remote leadership patterns, and async communication evidence.</p>
        </div>
        <div className="gradient-card rounded-2xl p-5">
          <h2 className="font-semibold">Apply Confidence: 94/100</h2>
          <p className="mt-2 text-slate-300">Link integrity, title, company, and location all matched in latest validation cycle.</p>
        </div>
      </section>
      <Link href="/saved" className="inline-block rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-slate-950">Save Job</Link>
    </article>
  );
}
