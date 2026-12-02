"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Internship } from "@/types/database";
import { cn } from "@/lib/utils/cn";

const MODE_FILTERS = ["All", "Online", "Offline", "Hybrid"] as const;

export function InternshipsCatalog({
  internships,
  basePath = "/internships",
}: {
  internships: Internship[];
  basePath?: string;
}) {
  const [search, setSearch] = useState("");
  const [modeFilter, setModeFilter] =
    useState<(typeof MODE_FILTERS)[number]>("All");
  const [skillFilter, setSkillFilter] = useState("All");

  const topCategories = useMemo(() => {
    const tags = new Set<string>(["All"]);
    ["React", "Python", "AI Basics", "SQL", "Power BI", "Cloud Basics", "Flutter"].forEach(
      (tag) => {
        if (internships.some((i) => i.technologies.includes(tag))) {
          tags.add(tag);
        }
      }
    );
    return [...tags];
  }, [internships]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return internships.filter((item) => {
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.technologies.some((t) => t.toLowerCase().includes(q));
      const matchesMode =
        modeFilter === "All" ||
        modeFilter === "Hybrid" ||
        item.mode.toLowerCase().includes(modeFilter.toLowerCase());
      const matchesSkill =
        skillFilter === "All" || item.technologies.includes(skillFilter);
      return matchesSearch && matchesMode && matchesSkill;
    });
  }, [internships, search, modeFilter, skillFilter]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses, internships, or skills..."
            aria-label="Search courses and internships"
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pr-4 pl-10 text-sm text-[#101827] focus:border-[#1677FF] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {MODE_FILTERS.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setModeFilter(mode)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                modeFilter === mode
                  ? "border-[#1677FF] bg-[#1677FF] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#1677FF]/40"
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Skill Category Chips */}
      <div className="flex flex-wrap gap-2">
        {topCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSkillFilter(cat)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              skillFilter === cat
                ? "border-[#101827] bg-[#101827] text-white"
                : "border-slate-200 bg-[#F4F7FB] text-slate-600 hover:text-[#101827]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-10 text-center">
          <p className="text-base font-semibold text-[#101827]">
            No matching tracks found
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Try clearing your search or selecting another filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1677FF]/40 hover:shadow-md"
            >
              <div>
                {item.cover_image && (
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.cover_image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="blue">{item.duration}</Badge>
                    <span className="text-xs font-medium text-[#64748B]">
                      {item.mode}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-[#101827]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                  <p className="mt-3 text-xs text-slate-600">
                    <strong>Eligibility:</strong> {item.eligibility}
                  </p>

                  {/* Pricing Box */}
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-[#F4F7FB] p-3 text-center">
                    <div>
                      <p className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                        ONLINE
                      </p>
                      <p className="text-sm font-extrabold text-[#101827]">
                        ₹{(item.pricing_online ?? 8000).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="border-l border-slate-200">
                      <p className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                        OFFLINE
                      </p>
                      <p className="text-sm font-extrabold text-[#1677FF]">
                        ₹{(item.pricing_offline ?? 15000).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Certificate Included
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`${basePath}/${item.slug}`}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#101827] hover:border-[#1677FF]/40"
                  >
                    Details
                  </Link>
                  <Link
                    href={`${basePath}/${item.slug}#apply`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#1677FF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#168FE5]"
                  >
                    Apply <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
