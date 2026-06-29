import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-border flex h-16 items-center justify-between border-b px-6">
        <div className="text-brand-primary text-xl font-extrabold tracking-tight">
          Acad<span>OS</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/login"
            className="border-border rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-800"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="bg-brand-primary rounded-md px-4 py-2 text-sm font-medium text-white transition-all hover:bg-blue-700"
          >
            Launch Dashboard
          </Link>
        </nav>
      </header>

      {/* Main Hero */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
          Welcome to <span className="text-brand-primary">{siteConfig.name}</span>
        </h1>
        <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg sm:text-xl">
          {siteConfig.description}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/dashboard"
            className="bg-brand-primary rounded-lg px-6 py-3 text-base font-semibold text-white transition-all hover:bg-blue-700"
          >
            Launch Dashboard
          </Link>
          <Link
            href="/admin"
            className="border-border rounded-lg border px-6 py-3 text-base font-semibold transition-colors hover:bg-zinc-800"
          >
            Admin Panel
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-border text-muted-foreground border-t py-6 text-center text-sm">
        <p>© 2026 {siteConfig.name}. Built with Next.js 15, Zustand & TanStack Query.</p>
      </footer>
    </div>
  );
}
