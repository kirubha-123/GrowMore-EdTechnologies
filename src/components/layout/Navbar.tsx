"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [academyOpen, setAcademyOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "border-b border-[var(--border-color)] bg-[var(--bg-surface)]/95 shadow-xs backdrop-blur-md"
          : "border-b border-[var(--border-color)]/80 bg-[var(--bg-surface)]/90 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {siteConfig.navigation.map((item) => {
            if ("children" in item && item.children) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setAcademyOpen(true)}
                  onMouseLeave={() => setAcademyOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setAcademyOpen((prev) => !prev)}
                    aria-expanded={academyOpen}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:outline-none cursor-pointer",
                      isActive(item.href)
                        ? "bg-[#1677FF]/10 text-[#1677FF] dark:bg-[#1677FF]/20 dark:text-[#32C5D2]"
                        : "text-[var(--text-primary)]/80 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-150",
                        academyOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {academyOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-56 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-1.5 shadow-lg"
                      >
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setAcademyOpen(false)}
                            className={cn(
                              "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                              pathname === sub.href
                                ? "bg-[#1677FF]/10 text-[#1677FF] dark:bg-[#1677FF]/20 dark:text-[#32C5D2]"
                                : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                            )}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-2.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:outline-none",
                  isActive(item.href)
                    ? "bg-[#1677FF]/10 text-[#1677FF] dark:bg-[#1677FF]/20 dark:text-[#32C5D2]"
                    : "text-[var(--text-primary)]/80 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <Link
            href="/client"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#1677FF]/40 hover:bg-[var(--bg-subtle)] focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:outline-none"
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1677FF] dark:text-[#32C5D2]" />
            Client Portal
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1677FF] px-4 py-2 text-sm font-medium text-white shadow-xs transition-all hover:bg-[#168FE5] focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Get Started
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:outline-none cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[var(--border-color)] bg-[var(--bg-surface)] lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
            >
              {siteConfig.navigation.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium",
                      isActive(item.href)
                        ? "bg-[#1677FF]/10 text-[#1677FF] dark:bg-[#1677FF]/20 dark:text-[#32C5D2]"
                        : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    )}
                  >
                    {item.label}
                  </Link>
                  {"children" in item && item.children && (
                    <div className="mt-1 ml-4 space-y-1 border-l border-[var(--border-color)] pl-3">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "block rounded-md px-3 py-1.5 text-sm",
                            pathname === sub.href
                              ? "font-medium text-[#1677FF] dark:text-[#32C5D2]"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          )}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-color)] pt-4">
                <Link
                  href="/client"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#1677FF] dark:text-[#32C5D2]" />
                  Client Portal
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1677FF] px-3 py-2.5 text-sm font-medium text-white"
                >
                  Contact Us
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
