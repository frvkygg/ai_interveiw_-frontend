"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getMembershipTierById, getUserSession, subscribeMembership } from "../lib/mock-data";

export default function PaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [paymentMethod, setPaymentMethod] = useState<string>("google-pay");
  const [message, setMessage] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  const activeUser = useMemo(() => getUserSession(), []);
  const requestedPlanId = useMemo(() => searchParams.get("plan"), [searchParams]);
  const membershipTier = useMemo(
    () => (requestedPlanId ? getMembershipTierById(requestedPlanId) ?? null : null),
    [requestedPlanId],
  );
  const userReady = Boolean(activeUser && membershipTier);

  useEffect(() => {
    if (!activeUser) {
      router.replace("/login");
      return;
    }

    if (!membershipTier) {
      router.replace("/dashboard");
    }
  }, [router, activeUser, membershipTier]);

  const paymentButtons = useMemo(
    () => [
      { id: "google-pay", label: "Google Pay", accent: "bg-[#4285F4]" },
      { id: "apple-pay", label: "Apple Pay", accent: "bg-[#000000]" },
      { id: "visa", label: "Visa", accent: "bg-[#1A1F71]" },
      { id: "paypal", label: "PayPal", accent: "bg-[#003087]" },
    ],
    [],
  );

  const handleConfirmPayment = async () => {
    if (!membershipTier) return;
    setIsProcessing(true);
    setMessage("");

    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = getUserSession();
    if (!user) {
      router.replace("/login");
      return;
    }

    subscribeMembership(user.id, membershipTier);
    setMessage(`Payment completed with ${paymentMethod.replace(/-/g, " ")}! Redirecting to dashboard...`);
    setTimeout(() => router.push("/dashboard"), 900);
  };

  if (!userReady || !membershipTier) {
    return (
      <main className="min-h-screen bg-[#050505] px-6 py-10 text-white sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-center">
          <p className="text-lg text-slate-400">Preparing secure checkout…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-10 text-white sm:px-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_35px_110px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Secure checkout</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Enroll in the {membershipTier.title} plan.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Complete your enrollment with a secure payment method. We support Google Pay, Apple Pay, Visa, and PayPal for fast checkout.
              </p>
            </div>
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
            >
              Return to dashboard
            </button>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 sm:p-8">
              <div className="rounded-[1.5rem] border border-cyan-300/10 bg-cyan-300/5 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Selected plan</p>
                    <h2 className="mt-2 text-3xl font-semibold text-white">{membershipTier.title}</h2>
                  </div>
                  <p className="text-3xl font-semibold text-white">{membershipTier.price}</p>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  {membershipTier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Payment method</p>
                    <p className="mt-2 text-sm text-slate-300">Choose your preferred checkout option.</p>
                  </div>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">
                    Secure
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {paymentButtons.map((button) => (
                    <button
                      key={button.id}
                      type="button"
                      onClick={() => setPaymentMethod(button.id)}
                      className={`flex h-16 items-center justify-center gap-3 rounded-3xl border px-4 text-sm font-semibold transition ${
                        paymentMethod === button.id
                          ? "border-cyan-300 bg-cyan-500/15 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.9)]"
                          : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-300/30 hover:bg-white/10"
                      }`}
                    >
                      <span className={`${button.accent} inline-flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-bold text-white`}>
                        {button.label[0]}
                      </span>
                      {button.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-6 sm:p-8">
              <div className="space-y-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Checkout summary</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Secure payment review</h2>
                </div>
                <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
                  <div className="flex items-center justify-between">
                    <span>Plan</span>
                    <span>{membershipTier.title}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Method</span>
                    <span className="capitalize">{paymentMethod.replace(/-/g, " ")}</span>
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <span className="font-semibold">Total due</span>
                    <span className="font-semibold">{membershipTier.price}</span>
                  </div>
                </div>
                {message ? (
                  <div className="rounded-3xl border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
                    {message}
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  disabled={isProcessing}
                  className="inline-flex h-14 w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 text-sm font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isProcessing ? "Processing payment…" : `Pay with ${paymentMethod.replace(/-/g, " ")}`}
                </button>
                <p className="text-xs leading-6 text-slate-500">
                  Your payment is protected by industry-standard encryption. No card details are stored by this demo app.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
