"use client";

import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiCpu } from "react-icons/fi";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (status === "authenticated") router.replace("/account");
    if (searchParams.get("expired") === "true") setError("Your session expired. Please sign in again.");
  }, [status, router, searchParams]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    try {
      const result = await signIn("credentials", { email, password, redirect: false });
      if (!result || result.error) {
        setError("Email or password is incorrect. Please try again.");
        return;
      }
      const requested = searchParams.get("callbackUrl") || "/account";
      router.replace(requested.startsWith("/") && !requested.startsWith("//") ? requested : "/account");
    } catch {
      setError("We could not sign you in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (status === "loading") return <main className="px-5 py-24 text-center text-slate-500">Loading…</main>;

  return (
    <main className="min-h-[72vh] bg-[#f4faf6] px-5 py-10 sm:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5 lg:grid-cols-2">
        <section className="relative hidden min-h-[560px] flex-col justify-between overflow-hidden bg-emerald-600 p-10 text-white lg:flex">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-600/20 blur-3xl" />
          <div className="relative flex items-center gap-2 text-xl font-black tracking-tight">TECH<span className="text-red-500">STORE</span><span className="h-2 w-2 rounded-full bg-emerald-100" /></div>
          <div className="relative">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-slate-950"><FiCpu size={27} /></div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-emerald-700">Build. Create. Connect.</p>
            <h1 className="mt-4 max-w-sm text-4xl font-black leading-tight">Your next project starts with the right components.</h1>
            <p className="mt-5 max-w-sm leading-7 text-slate-400">Sign in to manage orders and keep your favourite electronics close.</p>
          </div>
          <p className="relative text-xs text-slate-500">Electronics components and maker essentials.</p>
        </section>

        <section className="flex items-center px-6 py-10 sm:px-12 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <Link href="/" className="text-sm font-black tracking-tight text-slate-950 lg:hidden">TECH<span className="text-emerald-700">STORE</span></Link>
            <p className="mt-7 text-xs font-black uppercase tracking-[0.2em] text-emerald-700">Welcome back</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Sign in to your account</h2>
            <p className="mt-2 text-sm text-slate-500">Use the email and password linked to your account.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold text-slate-700">Email address</label>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-100">
                  <FiMail className="shrink-0 text-slate-400" />
                  <input id="email" name="email" type="email" autoComplete="email" required className="h-12 w-full border-0 bg-transparent text-sm text-slate-950 outline-none ring-0 placeholder:text-slate-400 focus:ring-0" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-bold text-slate-700">Password</label>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-100">
                  <FiLock className="shrink-0 text-slate-400" />
                  <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required minLength={8} className="h-12 w-full border-0 bg-transparent text-sm text-slate-950 outline-none ring-0 placeholder:text-slate-400 focus:ring-0" placeholder="Enter your password" />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="text-slate-400 hover:text-slate-900">{showPassword ? <FiEyeOff /> : <FiEye />}</button>
                </div>
              </div>
              {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
              <button type="submit" disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-black text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Signing in…" : "Sign in"} {!busy && <FiArrowRight />}</button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">New to TECH STORE? <Link href="/register" className="font-black text-slate-950 hover:text-emerald-700">Create an account</Link></p>
            <Link href="/" className="mt-5 block text-center text-xs font-semibold text-slate-400 hover:text-slate-700">Continue browsing without signing in</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
