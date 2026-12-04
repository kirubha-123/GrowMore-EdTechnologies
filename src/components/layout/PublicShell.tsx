import { Suspense, type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <Suspense
        fallback={
          <header className="sticky top-0 z-50 h-16 w-full border-b border-[var(--border-color)] bg-[var(--bg-surface)]/90" />
        }
      >
        <Navbar />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
