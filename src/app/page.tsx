"use client";

import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  Award,
  MapPin,
  Globe,
  Compass,
  Palette,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { LINKEDIN_PROFILE } from "@/data/profile";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-[1160px] px-5 py-10 pb-20">
      {/* Hero Profile Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-atlas-border bg-atlas-card p-7 sm:p-10 shadow-xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {/* LinkedIn Profile Picture Frame */}
            <div className="relative group shrink-0 self-start sm:self-center">
              <div className="h-[7.25rem] w-[7.25rem] sm:h-[8.5rem] sm:w-[8.5rem] overflow-hidden rounded-2xl border-2 border-sky-400/60 bg-atlas-elevated shadow-lg">
                <img
                  src="/sowmya.jpeg"
                  alt="Sowmya Shree LinkedIn Profile"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-bold text-sky-600 dark:text-sky-400 mb-2">
                <span>{LINKEDIN_PROFILE.tagline}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-atlas-ink">
                {LINKEDIN_PROFILE.name}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-atlas-muted max-w-2xl">
                {LINKEDIN_PROFILE.headline}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-atlas-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-emerald-500" />
                  {LINKEDIN_PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-indigo-500" />
                  {LINKEDIN_PROFILE.yearsExperience} Experience
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-sky-500" />
                  34 Countries Explored
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/travel-history"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:from-sky-500 hover:to-indigo-500 transition-all"
            >
              <Compass className="h-4 w-4" />
              <span>My Travel History</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/diy-arts"
              className="inline-flex items-center gap-2 rounded-xl border border-atlas-borderStrong bg-atlas-base px-4 py-2.5 text-sm font-semibold text-atlas-ink hover:border-sky-400 transition-all"
            >
              <Palette className="h-4 w-4 text-amber-500" />
              <span>DIY Arts</span>
            </Link>
          </div>
        </div>

        {/* Executive Summary + Travel & DIY Crafts Note */}
        <div className="mt-8 border-t border-atlas-border pt-6 space-y-4">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-atlas-muted mb-2">
              About
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-atlas-ink">
              {LINKEDIN_PROFILE.summary}
            </p>
          </div>

          <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Life Beyond Work • Travel &amp; DIY Crafts</span>
            </div>
            <p className="text-sm leading-relaxed text-atlas-ink">
              {LINKEDIN_PROFILE.travelAndCraftNote}
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Experience Column (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          <section className="rounded-2xl border border-atlas-border bg-atlas-card p-6 sm:p-8 shadow-lg">
            <div className="flex items-center gap-2.5 mb-6">
              <Briefcase className="h-5 w-5 text-sky-500" />
              <h2 className="text-xl font-bold text-atlas-ink">Experience</h2>
            </div>

            <div className="relative space-y-7 pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-sky-400 before:via-emerald-400 before:to-atlas-borderStrong">
              {LINKEDIN_PROFILE.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative rounded-xl border border-atlas-border bg-atlas-base/80 p-5"
                >
                  <span className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-sky-500 bg-atlas-card" />
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-atlas-ink">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-semibold text-sky-600 dark:text-sky-400">
                        {exp.company}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {exp.period}
                      </span>
                      <div className="mt-1 text-xs text-atlas-muted">
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-atlas-muted">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Core Competencies, Education, Certifications */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-atlas-border bg-atlas-card p-6 shadow-lg">
            <h2 className="text-lg font-bold text-atlas-ink mb-4">
              Core Competencies
            </h2>
            <div className="flex flex-wrap gap-2">
              {LINKEDIN_PROFILE.coreCompetencies.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-atlas-borderStrong bg-atlas-elevated px-3 py-1.5 text-xs font-semibold text-atlas-ink"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-atlas-border bg-atlas-card p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-5 w-5 text-emerald-500" />
              <h2 className="text-lg font-bold text-atlas-ink">Education</h2>
            </div>
            {LINKEDIN_PROFILE.education.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-atlas-border bg-atlas-base/70 p-4"
              >
                <div className="font-bold text-atlas-ink text-sm">
                  {edu.degree}
                </div>
                <div className="text-sm text-sky-600 dark:text-sky-400 mt-0.5">
                  {edu.institution}
                </div>
                <div className="text-xs text-atlas-muted mt-1">
                  {edu.location}
                </div>
              </div>
            ))}
          </section>

          <section className="rounded-2xl border border-atlas-border bg-atlas-card p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Award className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-bold text-atlas-ink">
                Certifications
              </h2>
            </div>
            <ul className="space-y-2.5">
              {LINKEDIN_PROFILE.certifications.map((cert) => (
                <li
                  key={cert}
                  className="flex items-center gap-2.5 rounded-xl border border-atlas-border bg-atlas-base/70 px-3.5 py-2.5 text-sm font-medium text-atlas-ink"
                >
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
