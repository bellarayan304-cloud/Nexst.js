 "use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true);
    const result = await authClient.signUp.email({ name, email, password });
    setBusy(false);
    if (result.error) setError(result.error.message || "Registration failed.");
    else router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Create account</h1>
        <p className="mt-2 text-slate-600">Create an account to manage your tasks.</p>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <label htmlFor="name" className="mt-6 block text-sm font-medium">Full name</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3" />
        <label htmlFor="email" className="mt-4 block text-sm font-medium">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3" />
        <label htmlFor="password" className="mt-4 block text-sm font-medium">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3" />
        <button disabled={busy} className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white disabled:opacity-50">{busy ? "Creating account..." : "Create account"}</button>
        <p className="mt-6 text-center text-sm text-slate-600">Already registered? <Link href="/login" className="font-semibold text-blue-600">Login</Link></p>
      </form>
    </main>
  );
}