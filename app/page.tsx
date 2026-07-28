"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser, saveUserSession, validateUser } from "./lib/mock-data";

type AuthMode = "login" | "register";

const authFields: Record<AuthMode, Array<{ label: string; type: string; placeholder: string }>> = {
  login: [
    { label: "Email", type: "email", placeholder: "hello@example.com" },
    { label: "Password", type: "password", placeholder: "••••••••" },
  ],
  register: [
    { label: "Full name", type: "text", placeholder: "Your name" },
    { label: "Email", type: "email", placeholder: "hello@example.com" },
    { label: "Password", type: "password", placeholder: "Create a password" },
  ],
};

export default function Home() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const isLogin = mode === "login";

  const handleModeChange = (newMode: AuthMode) => {
    setMode(newMode);
    setMessage("");
    setSuccess(false);
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleGoogleLogin = () => {
    setMessage("Google login is not available in this demo.");
    setSuccess(false);
  };

  const handleGoogleRegister = () => {
    setMessage("Google registration is not available in this demo.");
    setSuccess(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setSuccess(false);

    if (isLogin) {
      const result = validateUser(email, password);
      if (!result.success) {
        setMessage(result.message);
        return;
      }
      saveUserSession(result.user);
      setSuccess(true);
      setMessage("Logged in successfully. Redirecting to dashboard...");
      setTimeout(() => router.push("/dashboard"), 700);
      return;
    }

    const result = registerUser(name, email, password);
    if (!result.success) {
      setMessage(result.message);
      return;
    }
    saveUserSession(result.user);
    setSuccess(true);
    setMessage("Account created successfully. Redirecting to dashboard...");
    setTimeout(() => router.push("/dashboard"), 700);
  };

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-10 sm:px-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-purple-500/20 to-transparent blur-3xl" />
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-12">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1 text-sm uppercase tracking-[0.3em] text-cyan-200">
                AI interview coach
              </span>
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Practice smarter with a modern dark interface.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                  Build confidence, sharpen your answers, and explore interview prep through AI-powered mock sessions, progress tracking, and gentle coaching.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-8 text-sm font-semibold text-black transition hover:brightness-110"
                onClick={() => setMode("login")}
              >
                Login
              </button>
              <button
                type="button"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
                onClick={() => setMode("register")}
              >
                Register
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_35px_110px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Quick access</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {isLogin ? "Login to your coach" : "Register for AI coaching"}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                {isLogin
                  ? "Sign in to continue your interview practice and daily goals."
                  : "Create an account and unlock personalized AI interview prep."}
              </p>
            </div>
            <div className="inline-flex overflow-hidden rounded-full border border-white/10 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  isLogin ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-black" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode("register")}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  !isLogin ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-black" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Register
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 sm:p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{isLogin ? "Login" : "Register"} options</p>
                    <p className="mt-2 text-sm text-slate-300">Use the form below or continue with Google.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMode(isLogin ? "register" : "login")}
                    className="inline-flex h-12 items-center justify-center rounded-full bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    {isLogin ? "Need an account?" : "Already a member?"}
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="flex w-full items-center justify-center gap-3 rounded-full border border-white/10 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/30 hover:bg-slate-900"
                  >
                    <span className="h-5 w-5 rounded-full bg-white/90 text-black grid place-items-center font-bold">G</span>
                    Login with Google
                  </button>
                  <button
                    type="button"
                    onClick={handleGoogleRegister}
                    className="flex w-full items-center justify-center gap-3 rounded-full border border-white/10 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/30 hover:bg-slate-900"
                  >
                    <span className="h-5 w-5 rounded-full bg-white/90 text-black grid place-items-center font-bold">G</span>
                    Register with Google
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="grid gap-5">
                {message ? (
                  <div
                    className={`rounded-3xl border px-4 py-3 text-sm font-medium ${
                      success ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200" : "border-rose-400/30 bg-rose-400/10 text-rose-200"
                    }`}
                  >
                    {message}
                  </div>
                ) : null}
                {authFields[mode].map((field) => {
                  const value = field.label === "Full name" ? name : field.type === "email" ? email : password;
                  const setter = field.label === "Full name" ? setName : field.type === "email" ? setEmail : setPassword;
                  return (
                    <label key={field.label} className="grid gap-3 rounded-3xl border border-white/10 bg-slate-950/90 p-4 transition hover:border-cyan-300/30">
                      <span className="text-sm font-medium text-slate-300">{field.label}</span>
                      <input
                        type={field.type}
                        value={value}
                        onChange={(event) => setter(event.target.value)}
                        placeholder={field.placeholder}
                        className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
                      />
                    </label>
                  );
                })}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  {isLogin ? (
                    <label className="inline-flex items-center gap-3 text-sm text-slate-400">
                      <input type="checkbox" className="h-4 w-4 rounded border-white/15 bg-white/5 text-cyan-400 focus:ring-cyan-300/70" />
                      Remember me
                    </label>
                  ) : (
                    <p className="text-sm text-slate-400">Your info stays secure and private.</p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 text-sm font-semibold text-black transition hover:brightness-110"
                  >
                    {isLogin ? "Sign in" : "Create account"}
                  </button>
                </div>
              </form>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_90px_rgba(15,23,42,0.25)] text-white">
              <h3 className="text-xl font-semibold">AI Interview Coach</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Seamlessly access mock sessions and progress tools from the homepage. Login or register directly without leaving the main app.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Mock interview simulations",
                  "Personalized feedback summaries",
                  "Skill-based progress tracking",
                ].map((item) => (
                  <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
