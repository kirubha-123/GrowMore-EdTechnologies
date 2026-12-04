import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="flex flex-1 items-center justify-center bg-[var(--bg-subtle)] px-4 py-24">
        <div className="max-w-md text-center">
          <p className="font-heading text-6xl font-extrabold text-[#1677FF]">
            404
          </p>
          <h1 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            The page you are looking for may have been moved or does not exist.
            Return to the homepage or explore our services and academy.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1677FF] px-5 text-sm font-semibold text-white hover:bg-[#0F5FD6]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
