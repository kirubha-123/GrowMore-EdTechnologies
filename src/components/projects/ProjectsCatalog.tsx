"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/types/database";
import { cn } from "@/lib/utils/cn";

const CATEGORIES = [
  "All",
  "AI",
  "Healthcare",
  "Education",
  "ERP",
  "CRM",
  "Inventory",
  "Finance",
  "Mobile Apps",
  "Web Apps",
];

export function ProjectsCatalog({ projects }: { projects: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filter */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                selectedCategory === cat
                  ? "border-[#1677FF] bg-[#1677FF] text-white"
                  : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#1677FF]/40"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-12 text-center">
          <p className="text-base font-semibold text-[var(--text-primary)]">
            No matching projects found
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] transition-all hover:border-[#1677FF]/40 hover:shadow-md"
            >
              <div>
                {project.cover_image ? (
                  <div className="relative h-44 w-full overflow-hidden bg-[var(--bg-subtle)]">
                    <Image
                      src={project.cover_image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-24 items-center justify-between bg-[#101827] px-6 text-white">
                    <span className="text-xs font-bold tracking-wider text-[#32C5D2] uppercase">
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#32C5D2]" />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="navy">{project.category}</Badge>
                    {project.impact && (
                      <span className="text-xs font-semibold text-[#1677FF] dark:text-[#60A5FA]">
                        {project.impact}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-[var(--text-primary)] group-hover:text-[#1677FF]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-color)] px-6 py-4">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
