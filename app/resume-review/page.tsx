"use client";

import Link from "next/link";

export default function ResumeReviewPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-10 text-white sm:px-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_35px_110px_rgba(15,23,42,0.35)] sm:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Resume review</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Polish your resume for interviews</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
            Submit your resume details and receive AI-guided feedback on wording, structure, and role alignment.
          </p>
          <div className="mt-10 space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">What’s included</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>• Resume content review for technical and product roles.</li>
              <li>• Suggestions for stronger impact statements.</li>
              <li>• Highlighting of projects, metrics, and career growth.</li>
            </ul>
          </div>
          <div className="mt-10 rounded-3xl border border-white/10 bg-slate-950/90 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Next step</p>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              This page is the final frontend placeholder for the resume review service. Backend integration will enable actual resume submission and feedback.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/dashboard"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
            >
              Back to dashboard
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Start resume review
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
