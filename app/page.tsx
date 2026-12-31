import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-heading text-3xl font-bold">CareerPulse</h1>
      <p className="text-muted">AI-powered career roadmaps and resume insights.</p>
      <div className="flex gap-3">
        <Link href="/login" className="rounded-lg bg-white px-5 py-2 text-sm font-bold text-[#0c0e12]">Sign in</Link>
        <Link href="/register" className="rounded-lg border border-line px-5 py-2 text-sm">Create account</Link>
      </div>
    </main>
  );
}