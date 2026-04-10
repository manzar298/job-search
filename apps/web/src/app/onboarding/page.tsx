export default function OnboardingPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold">Candidate Onboarding</h1>
      <form className="gradient-card grid gap-4 rounded-2xl p-6 md:grid-cols-2">
        <input className="rounded-lg bg-slate-900 p-3" placeholder="Preferred role keywords" />
        <input className="rounded-lg bg-slate-900 p-3" placeholder="Timezone (e.g. UTC+5:30)" />
        <input className="rounded-lg bg-slate-900 p-3" placeholder="Top skills" />
        <input className="rounded-lg bg-slate-900 p-3" placeholder="Salary expectation (USD)" />
        <button className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950">Save preferences</button>
      </form>
    </section>
  );
}
