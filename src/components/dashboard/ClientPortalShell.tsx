"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  User,
  LogOut,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

const CLIENT_NAV = [
  { href: "/client/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/client/projects", label: "Projects & Milestones", icon: FolderKanban },
  { href: "/client/documents", label: "Documents", icon: FileText },
  { href: "/client/profile", label: "Profile", icon: User },
];

export function ClientPortalShell({
  email,
  children,
}: {
  email: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success("Signed out.");
    router.push("/client");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-subtle)] lg:flex-row">
      <aside className="flex w-full flex-col justify-between border-r border-slate-800 bg-[#101827] text-slate-300 lg:w-64">
        <div>
          <div className="flex h-16 items-center border-b border-white/10 px-4">
            <BrandLogo dark />
          </div>
          <nav className="flex gap-1 overflow-x-auto p-3 lg:flex-col">
            {CLIENT_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                    active
                      ? "bg-[#1677FF] text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden border-t border-white/10 p-3 lg:block">
          <p className="truncate px-3 py-1 text-[11px] text-slate-400">
            {email}
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-300 hover:bg-red-500/10 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <header className="flex h-16 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 sm:px-8">
          <h1 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
            Client Portal
          </h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 lg:hidden"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-6xl p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
