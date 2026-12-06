import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import TaskManager from "@/components/task-manager";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Your workspace</p>
            <h1 className="mt-1 text-3xl font-bold">Hello, {session.user.name}</h1>
            <p className="mt-1 text-slate-600">{session.user.email}</p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold">Home</Link>
            <form action={async () => { "use server"; const { auth } = await import("@/lib/auth"); await auth.api.signOut({ headers: await headers() }); redirect("/login"); }}>
              <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Sign out</button>
            </form>
          </div>
        </header>
        <TaskManager />
      </div>
    </main>
  );
}