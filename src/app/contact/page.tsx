"use client";

import { useState } from "react";
import { Mail, MapPin, Linkedin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Global Mobility Inquiry");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="mx-auto max-w-[920px] px-5 py-12 pb-20">
      <div className="mb-8">
        <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-600 dark:text-sky-400 mb-2">
          Placeholder Contact Page
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-atlas-ink">
          Get in Touch
        </h1>
        <p className="mt-2 text-sm sm:text-base text-atlas-muted">
          Connect regarding Global Mobility leadership, speaking engagements,
          DIY crafts, or travel collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
        <div className="space-y-4 rounded-2xl border border-atlas-border bg-atlas-card p-6 shadow-lg md:col-span-2">
          <h2 className="text-base font-bold text-atlas-ink">Direct Details</h2>
          <p className="text-xs leading-relaxed text-atlas-muted">
            Reach out directly by email or connect on LinkedIn.
          </p>

          <div className="space-y-3.5 pt-2 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <div>
                <div className="font-semibold text-atlas-ink">Location</div>
                <div className="text-xs text-atlas-muted">
                  Bengaluru, Karnataka, India
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
              <div>
                <div className="font-semibold text-atlas-ink">Email</div>
                <a href="mailto:hello@desktodiscovery.com" className="max-w-full break-all text-xs text-atlas-muted hover:text-sky-500 sm:break-normal">
                  hello@desktodiscovery.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
              <div>
                <div className="font-semibold text-atlas-ink">LinkedIn</div>
                <a
                  href="https://in.linkedin.com/in/sowmyasowm"
                  target="_blank"
                  rel="noreferrer"
                  className="max-w-full break-all text-xs text-atlas-muted hover:text-sky-500 sm:break-normal"
                >
                  linkedin.com/in/sowmyasowm
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-atlas-border bg-atlas-card p-6 sm:p-8 shadow-lg md:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mb-3" />
              <h3 className="text-lg font-bold text-atlas-ink">
                Message Preview Recorded
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-atlas-muted">
                This is a placeholder form. Wire it up to Resend, Formspree, or
                a Next.js Server Action when you deploy.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="mt-5 rounded-lg border border-atlas-borderStrong bg-atlas-base px-4 py-2 text-xs font-semibold text-atlas-ink hover:border-sky-400"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-atlas-muted">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-atlas-borderStrong bg-atlas-base px-3.5 py-2.5 text-sm text-atlas-ink placeholder-slate-400 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-atlas-muted">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-lg border border-atlas-borderStrong bg-atlas-base px-3.5 py-2.5 text-sm text-atlas-ink placeholder-slate-400 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-atlas-muted">
                  Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-lg border border-atlas-borderStrong bg-atlas-base px-3.5 py-2.5 text-sm text-atlas-ink focus:border-sky-400 focus:outline-none"
                >
                  <option>Global Mobility Inquiry</option>
                  <option>Speaking / Advisory</option>
                  <option>Travel &amp; Desktodiscovery</option>
                  <option>DIY Arts &amp; Crafts</option>
                  <option>General Hello</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-atlas-muted">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your note here..."
                  className="w-full rounded-lg border border-atlas-borderStrong bg-atlas-base px-3.5 py-2.5 text-sm text-atlas-ink placeholder-slate-400 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:from-sky-500 hover:to-indigo-500"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
