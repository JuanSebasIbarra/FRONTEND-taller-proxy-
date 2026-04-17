import type { Metadata } from "next";
import Link from "next/link";
import "@/app/globals.css";
import { QueryProvider } from "@/providers/QueryProvider";

export const metadata: Metadata = {
  title: "AI Quota Platform",
  description: "Text generation platform with quota and plan controls"
};

const links = [
  { href: "/generate", label: "Generate" },
  { href: "/quota", label: "Quota" },
  { href: "/history", label: "History" },
  { href: "/upgrade", label: "Upgrade" }
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6">
            <header className="mb-6 rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-soft backdrop-blur">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Platform</p>
                  <h1 className="text-2xl font-semibold text-slate-900">AI Consumption Console</h1>
                </div>
                <nav className="flex flex-wrap gap-2">
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </header>

            <main className="pb-8">{children}</main>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
