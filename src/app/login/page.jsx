import React from "react";

export const metadata = {
  title: "Sign In • MovieApp",
};

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <h1 className="text-2xl font-semibold tracking-tight">Sign In</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Bu sayfa demo. İstersen gerçek kimlik doğrulama (NextAuth vb.) ekleyebiliriz.
        </p>

        <form className="mt-6 grid gap-3">
          <label className="grid gap-1">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              placeholder="ornek@mail.com"
              className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-800 dark:bg-zinc-950"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-sm font-medium">Password</span>
            <input
              type="password"
              placeholder="••••••••"
              className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-800 dark:bg-zinc-950"
            />
          </label>

          <button
            type="button"
            className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-amber-500 px-4 text-sm font-medium text-black shadow-sm transition hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          >
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}
