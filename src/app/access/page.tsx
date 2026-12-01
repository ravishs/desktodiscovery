"use client";

import { FormEvent, useState } from "react";
import { usePathname } from "next/navigation";
import { LockKeyhole, ArrowRight, ShieldCheck } from "lucide-react";

export default function AccessPage() {
  const pathname = usePathname();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const result = await response.json();
        setError(result.error || "Unable to unlock this site.");
        setLoading(false);
        return;
      }
      if (pathname === "/access") {
        window.location.assign("/");
      } else {
        window.location.reload();
      }
    } catch {
      setError("Couldn’t connect. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/80 px-5 py-10 backdrop-blur-md">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/15 via-transparent to-transparent" />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="access-title"
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#111a2e] p-7 shadow-2xl shadow-black/40 sm:p-9"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-violet-500" />
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-300 ring-1 ring-sky-300/20">
          <LockKeyhole className="h-6 w-6" />
        </div>
        <div className="text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Private portfolio
          </div>
          <h1 id="access-title" className="text-2xl font-bold tracking-tight text-white">
            Welcome
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Enter the password to explore Sowmya’s portfolio and travel atlas.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <label htmlFor="password" className="sr-only">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            autoFocus
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-4 focus:ring-sky-400/10"
          />
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
          <button
            type="submit"
            disabled={loading || !password}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-950/30 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? "Unlocking…" : "Unlock portfolio"}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-slate-500">Your access is kept private on this device.</p>
      </section>
    </main>
  );
}
