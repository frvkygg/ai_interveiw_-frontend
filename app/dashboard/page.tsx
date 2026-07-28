"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  clearUserSession,
  getAvailableMockTests,
  getAvailableServices,
  getDashboardData,
  getCurrentMockTest,
  getMembershipTiers,
  getUserMembership,
  getUserSession,
  getUserTestOverview,
  startMockTest,
} from "../lib/mock-data";

type User = {
  id: string;
  name: string;
  email: string;
};

type Feature = {
  id: string;
  title: string;
  description: string;
};

type ProgressRecord = {
  id: string;
  userId: string;
  category: string;
  completion: number;
  lastUpdated: string;
};

type HistoryRecord = {
  id: string;
  userId: string;
  title: string;
  date: string;
  result: string;
  note: string;
};

type MockTestOption = {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
};

type LanguageSelection = {
  primary: string;
  secondary: string;
};

type MockTestResult = {
  id: string;
  userId: string;
  title: string;
  date: string;
  successRate: number;
  confidence: number;
  score: number;
};

type MembershipTier = {
  id: string;
  title: string;
  price: string;
  benefits: string[];
};

type Service = {
  id: string;
  title: string;
  description: string;
  cta: string;
};

type UserMembership = {
  userId: string;
  planId: string;
  planTitle: string;
  subscribedAt: string;
};

type TestOverview = {
  total: number;
  successRate: number;
  averageConfidence: number;
  results: MockTestResult[];
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [progress, setProgress] = useState<ProgressRecord[]>([]);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [mockTests, setMockTests] = useState<MockTestOption[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [languageSelection, setLanguageSelection] = useState<Record<string, LanguageSelection>>({});
  const [testOverview, setTestOverview] = useState<TestOverview | null>(null);
  const [currentTest, setCurrentTest] = useState<{
    userId: string;
    testId: string;
    title: string;
    startedAt: string;
    primaryLanguage: string;
    secondaryLanguage?: string;
  } | null>(null);
  const [membershipTiers, setMembershipTiers] = useState<MembershipTier[]>([]);
  const [membership, setMembership] = useState<UserMembership | null>(null);
  const [feedback, setFeedback] = useState<string>("");

  const availableLanguages = ["English", "Arabic", "French", "Spanish", "German"];

  useEffect(() => {
    const activeUser = getUserSession();
    if (!activeUser) {
      router.push("/login");
      return;
    }

    const dashboardData = getDashboardData();
    const tests = getAvailableMockTests();
    const initialLanguages: Record<string, LanguageSelection> = {};
    tests.forEach((test) => {
      initialLanguages[test.id] = {
        primary: "English",
        secondary: "Arabic",
      };
    });

    setUser(activeUser);
    setFeatures(dashboardData.features);
    setProgress(dashboardData.progress.filter((record) => record.userId === activeUser.id));
    setHistory(dashboardData.history.filter((record) => record.userId === activeUser.id));
    setMockTests(tests);
    setServices(getAvailableServices());
    setLanguageSelection(initialLanguages);
    setTestOverview(getUserTestOverview(activeUser.id));
    setMembershipTiers(getMembershipTiers());
    setMembership(getUserMembership(activeUser.id));
    setCurrentTest(getCurrentMockTest());
  }, [router]);

  const handleSignOut = () => {
    clearUserSession();
    router.push("/login");
  };

  const handleStartTest = (testId: string, title: string) => {
    if (!user) return;
    const selection = languageSelection[testId] ?? {
      primary: "English",
      secondary: "Arabic",
    };
    const current = startMockTest(user.id, testId, title, selection.primary, selection.secondary);
    if (!current) return;
    setCurrentTest(current);
    setFeedback(
      `Mock test started: ${title} (${selection.primary}${selection.secondary ? ` / ${selection.secondary}` : ""}).`,
    );
    router.push("/mock-test");
  };

  const handleSubscribe = (plan: MembershipTier) => {
    if (!user) return;
    router.push(`/payment?plan=${encodeURIComponent(plan.id)}`);
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-[#050505] px-6 py-10 text-white sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-center">
          <p className="text-lg text-slate-400">Redirecting to login…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-10 text-white sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_35px_110px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-10">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Dashboard</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Welcome back, {user.name}.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Continue your progress, review recent mock history, and launch your next preparation block.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm font-semibold text-white transition hover:border-rose-300/40 hover:bg-white/10"
              >
                Sign out
              </button>
              <Link
                href="/"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                Home
              </Link>
            </div>
          </div>
        </div>

        {feedback ? (
          <div className="rounded-[1.75rem] border border-cyan-300/20 bg-cyan-300/5 p-5 text-sm text-cyan-200">
            {feedback}
          </div>
        ) : null}

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_28px_90px_rgba(15,23,42,0.25)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Mock test center</h2>
                <p className="mt-2 text-sm text-slate-400">Choose a practice test from your mock library.</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {mockTests.map((test) => (
                <div key={test.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">{test.category}</p>
                      <h3 className="mt-2 text-lg font-semibold text-white">{test.title}</h3>
                    </div>
                    <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                      {test.duration}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-400">{test.description}</p>
                  <div className="mt-4 grid gap-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="space-y-2 text-sm text-slate-300">
                        <span className="block text-slate-400">Primary language</span>
                        <select
                          value={languageSelection[test.id]?.primary ?? "English"}
                          onChange={(event) =>
                            setLanguageSelection((prev) => ({
                              ...prev,
                              [test.id]: {
                                primary: event.target.value,
                                secondary: prev[test.id]?.secondary === event.target.value ? "Arabic" : prev[test.id]?.secondary ?? "Arabic",
                              },
                            }))
                          }
                          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/60"
                        >
                          {availableLanguages.map((language) => (
                            <option key={language} value={language}>
                              {language}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="space-y-2 text-sm text-slate-300">
                        <span className="block text-slate-400">Secondary language</span>
                        <select
                          value={languageSelection[test.id]?.secondary ?? ""}
                          onChange={(event) =>
                            setLanguageSelection((prev) => ({
                              ...prev,
                              [test.id]: {
                                primary: prev[test.id]?.primary ?? "English",
                                secondary: event.target.value,
                              },
                            }))
                          }
                          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/60"
                        >
                          <option value="">None</option>
                          {availableLanguages
                            .filter((language) => language !== languageSelection[test.id]?.primary)
                            .map((language) => (
                              <option key={language} value={language}>
                                {language}
                              </option>
                            ))}
                        </select>
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleStartTest(test.id, test.title)}
                      className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 text-sm font-semibold text-black transition hover:brightness-110"
                    >
                      Start mock test
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_28px_90px_rgba(15,23,42,0.22)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">New service</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Career toolkit</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{service.description}</p>
                <Link
                  href={service.id === "service-1" ? "/resume-review" : "/career-roadmap"}
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 text-sm font-semibold text-black transition hover:brightness-110"
                >
                  {service.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_28px_90px_rgba(15,23,42,0.22)]">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Current session</p>
              {currentTest ? (
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <p>
                    <span className="font-semibold text-white">Test:</span> {currentTest.title}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Languages:</span> {currentTest.primaryLanguage}
                    {currentTest.secondaryLanguage ? ` / ${currentTest.secondaryLanguage}` : ""}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Started:</span> {new Date(currentTest.startedAt).toLocaleString()}
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-400">No mock test in progress—launch one from the card list.</p>
              )}
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Membership</p>
              {membership ? (
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <p className="text-base font-semibold text-white">{membership.planTitle} member</p>
                  <p>Subscribed on {new Date(membership.subscribedAt).toLocaleDateString()}</p>
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-400">No membership active yet. Choose a plan below.</p>
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_28px_90px_rgba(15,23,42,0.22)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Analytics</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Mock results overview</h2>
              </div>
            </div>
            <div className="mt-6 space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Overall success rate</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{testOverview?.successRate ?? 0}%</p>
                  </div>
                  <div className="h-24 w-24 rounded-full bg-white/5 p-3">
                    <div className="relative h-full w-full rounded-full bg-slate-900">
                      <div
                        className="absolute inset-0 rounded-full bg-cyan-400/40"
                        style={{ clipPath: `polygon(50% 50%, 100% 50%, 100% ${100 - (testOverview?.successRate ?? 0)}%, 50% 50%)` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Confidence level</p>
                <div className="mt-4 space-y-4">
                  <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                    <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
                      <span>Average confidence</span>
                      <span>{testOverview?.averageConfidence ?? 0}%</span>
                    </div>
                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-cyan-400"
                        style={{ width: `${testOverview?.averageConfidence ?? 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Last results</p>
                <div className="mt-4 space-y-4">
                  {testOverview?.results.map((result) => (
                    <div key={result.id} className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold text-white">{result.title}</p>
                          <p className="text-sm text-slate-400">{result.date}</p>
                        </div>
                        <span className="text-sm font-semibold text-cyan-200">{result.score} pts</span>
                      </div>
                      <div className="mt-3 space-y-2 text-sm text-slate-300">
                        <p>Success rate: {result.successRate}%</p>
                        <p>Confidence: {result.confidence}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_28px_90px_rgba(15,23,42,0.22)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Membership</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Subscription plans</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {membershipTiers.map((tier) => (
                <div key={tier.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-white">{tier.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{tier.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSubscribe(tier)}
                      className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-4 text-sm font-semibold text-black transition hover:brightness-110"
                    >
                      Enroll now
                    </button>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit}>• {benefit}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
