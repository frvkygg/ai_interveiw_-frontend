"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { saveUserSession, validateUser } from "../lib/mock-data";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateUser(email, password);

    if (!result.success) {
      setSuccess(false);
      setMessage(result.message);
      return;
    }

    saveUserSession(result.user);
    setSuccess(true);
    setMessage("Logged in successfully. Redirecting to dashboard...");
    setTimeout(() => router.push("/dashboard"), 700);
  };

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-12 text-white sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_90px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Welcome back</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Sign in to your AI Interview Coach.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                Secure access to practice sessions, progress tracking, and personalized feedback in a sleek modern interface.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300 shadow-xl">
              New here?
              <Link href="/register" className="ml-2 font-semibold text-cyan-300 hover:text-cyan-200">
                Create an account
              </Link>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 grid gap-6">
            {message ? (
              <div
                className={`rounded-3xl border px-4 py-3 text-sm font-medium ${
                  success ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200" : "border-rose-400/30 bg-rose-400/10 text-rose-200"
                }`}
              >
                {message}
              </div>
            ) : null}
            <label className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-300/30">
              <span className="text-sm font-medium text-slate-300">Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="hello@example.com"
                className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
              />
            </label>
            <label className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-300/30">
              <span className="text-sm font-medium text-slate-300">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
              />
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-3 text-sm text-slate-400">
                <input type="checkbox" className="h-4 w-4 rounded border-white/15 bg-white/5 text-cyan-400 focus:ring-cyan-300/70" />
                Remember me
              </label>
              <a href="#" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
                Forgot password?
              </a>
            </div>
            <button
              type="submit"
              className="flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Login to dashboard
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
