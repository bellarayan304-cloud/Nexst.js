import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-6 text-center">
      <div className="max-w-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">Stay organized</p>
        <h1 className="text-5xl font-bold tracking-tight text-slate-900">My Todo App</h1>
        <p className="mt-4 text-lg text-slate-600">Organize your tasks, manage your time, and get things done.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/login" className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Login</Link>
          <Link href="/register" className="rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700">Create account</Link>
        </div>
      </div>
    </main>
  );
}