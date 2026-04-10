import Link from "next/link";

const links = [
  ["Browse Jobs", "/jobs"],
  ["AI Matches", "/ai-matches"],
  ["Saved", "/saved"],
  ["Employers", "/employers"],
  ["Admin", "/admin"]
];

export function Nav() {
  return (
    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="text-xl font-semibold tracking-tight">Career One Stop</Link>
      <div className="hidden gap-4 text-sm text-slate-300 md:flex">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white">
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
