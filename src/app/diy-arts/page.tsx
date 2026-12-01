import type { Metadata } from "next";
import Link from "next/link";
import { Palette, Sparkles, Hammer, Compass, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "DIY Arts | Sowmya Shree",
  description:
    "Coming soon — handmade DIY crafts, custom décor, and creative upcycling projects by Sowmya Shree.",
};

export default function DiyArtsPage() {
  return (
    <main className="mx-auto max-w-[960px] px-5 py-14 pb-24">
      <div className="relative overflow-hidden rounded-3xl border border-atlas-border bg-atlas-card p-8 sm:p-14 text-center shadow-xl">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-rose-500 to-indigo-600 text-white shadow-lg">
          <Palette className="h-8 w-8" />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300 mb-3">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Studio Under Construction • Coming Soon</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-atlas-ink">
          DIY Arts &amp; Craft Studio
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-atlas-muted">
          A dedicated gallery showcasing handmade home décor, bespoke furniture
          styling, travel-inspired keepsakes, and creative upcycling projects is
          currently being curated.
        </p>

        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 text-left">
          <div className="rounded-2xl border border-atlas-border bg-atlas-base p-4">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-500">
              <Hammer className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-atlas-ink">
              Home &amp; Spatial Décor
            </h2>
            <p className="mt-1 text-xs text-atlas-muted">
              Custom corner makeovers, wall display builds, and warm metallic
              accents.
            </p>
          </div>

          <div className="rounded-2xl border border-atlas-border bg-atlas-base p-4">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500">
              <Compass className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-atlas-ink">
              Travel Keepsakes
            </h2>
            <p className="mt-1 text-xs text-atlas-muted">
              Framed maps, souvenir shadow boxes, and tactile memories from 34
              countries.
            </p>
          </div>

          <div className="rounded-2xl border border-atlas-border bg-atlas-base p-4">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
              <Palette className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-atlas-ink">
              Handmade Crafts
            </h2>
            <p className="mt-1 text-xs text-atlas-muted">
              Step-by-step build notes, material lists, and weekend craft
              experiments.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-atlas-borderStrong bg-atlas-base px-4 py-2.5 text-sm font-semibold text-atlas-ink hover:border-sky-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/travel-history"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:from-sky-500 hover:to-indigo-500 transition-all"
          >
            <span>Explore Travel Atlas</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
