import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#05070D] px-4 text-center text-slate-100">
      <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.2em] text-cyan-300">
        404 — Signal Not Found
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
        Route outside verified perimeter.
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The requested resource does not exist on this AxiomFlow deployment.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-500/15 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
      >
        Return to Front Page
      </Link>
    </main>
  );
}
