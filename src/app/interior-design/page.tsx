import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, House, Lightbulb, Palette, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Interior Design | Sowmya Shree",
  description:
    "Coming soon — interior design ideas, room transformations, and home styling by Sowmya Shree.",
};

export default function InteriorDesignPage() {
  return (
    <main className="mx-auto max-w-[960px] px-5 py-14 pb-24">
      <div className="relative overflow-hidden rounded-3xl border border-atlas-border bg-atlas-card p-8 text-center shadow-xl sm:p-14">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-sky-600 text-white shadow-lg">
          <House className="h-8 w-8" />
        </div>

        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Studio Under Construction • Coming Soon</span>
        </span>

        <h1 className="text-3xl font-extrabold tracking-tight text-atlas-ink sm:text-5xl">
          Interior Design Studio
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-atlas-muted sm:text-base">
          A collection of thoughtful room makeovers, practical styling ideas,
          and personal touches for creating a home is currently in the works.
        </p>

        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-atlas-border bg-atlas-base p-4">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-500">
              <House className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-atlas-ink">Room Makeovers</h2>
            <p className="mt-1 text-xs text-atlas-muted">
              Before-and-after transformations shaped around everyday living.
            </p>
          </div>

          <div className="rounded-2xl border border-atlas-border bg-atlas-base p-4">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500">
              <Lightbulb className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-atlas-ink">Design Ideas</h2>
            <p className="mt-1 text-xs text-atlas-muted">
              Color palettes, lighting, and layout details that bring a space together.
            </p>
          </div>

          <div className="rounded-2xl border border-atlas-border bg-atlas-base p-4">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
              <Palette className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-atlas-ink">Personal Details</h2>
            <p className="mt-1 text-xs text-atlas-muted">
              Décor, keepsakes, and small accents that make a home feel personal.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-atlas-borderStrong bg-atlas-base px-4 py-2.5 text-sm font-semibold text-atlas-ink transition-colors hover:border-sky-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/diy-arts"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:from-sky-500 hover:to-indigo-500"
          >
            <span>Explore DIY Arts</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
