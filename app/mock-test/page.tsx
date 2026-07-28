"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearCurrentMockTest, getCurrentMockTest, getUserSession } from "../lib/mock-data";
import { useRouter } from "next/navigation";

type CurrentMockTest = {
  userId: string;
  testId: string;
  title: string;
  startedAt: string;
  primaryLanguage: string;
  secondaryLanguage: string;
};

export default function MockTestPage() {
  const router = useRouter();
  const [mockTest, setMockTest] = useState<CurrentMockTest | null>(null);
  const [userRedirected, setUserRedirected] = useState(false);

  useEffect(() => {
    const activeUser = getUserSession();
    if (!activeUser) {
      router.push("/login");
      return;
    }

    const current = getCurrentMockTest();
    if (!current || current.userId !== activeUser.id) {
      router.push("/dashboard");
      return;
    }

    setMockTest(current);
  }, [router]);

  const handleComplete = () => {
    clearCurrentMockTest();
    setUserRedirected(true);
    router.push("/dashboard");
  };

  if (!mockTest) {
    return (
      <main className="min-h-screen bg-[#050505] px-6 py-10 text-white sm:px-10">
        <div className="mx-auto flex max-w-4xl items-center justify-center">
          <p className="text-lg text-slate-400">Loading your mock test…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-10 text-white sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_35px_110px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Mock test</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{mockTest.title}</h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Practice your interview session in the selected language pair and review your result summary when you finish.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
            >
              Back to dashboard
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
          <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_28px_90px_rgba(15,23,42,0.22)]">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Language pair</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {mockTest.primaryLanguage} / {mockTest.secondaryLanguage}
                  </p>
                </div>
                <span className="inline-flex rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  {mockTest.startedAt ? "In progress" : "Ready"}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Instructions</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                <li>• Answer the mock questions in the selected primary and secondary languages.</li>
                <li>• Keep your responses clear, structured, and concise.</li>
                <li>• After completion, submit to see a summary and update your progress.</li>
              </ul>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Mock interaction</p>
              <div className="mt-4 space-y-4 text-sm text-slate-300">
                <p>
                  This interface is a placeholder for the test session. When ready, click <span className="font-semibold text-white">Complete test</span> to return to the dashboard.
                </p>
                <div className="grid gap-3">
                  <button
                    type="button"
                    onClick={handleComplete}
                    className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 text-sm font-semibold text-black transition hover:brightness-110"
                  >
                    Complete test
                  </button>
                  <Link
                    href="/dashboard"
                    className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
                  >
                    Cancel and return
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_28px_90px_rgba(15,23,42,0.22)]">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Session details</p>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <p>
                  <span className="font-semibold text-white">Test ID:</span> {mockTest.testId}
                </p>
                <p>
                  <span className="font-semibold text-white">Started:</span> {new Date(mockTest.startedAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Next up</p>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Complete this session to update your dashboard. The next test will be ready as soon as you return.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
