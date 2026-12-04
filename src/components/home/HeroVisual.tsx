"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cpu, GraduationCap, Layers, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const codeLines = [
  { num: "01", code: "const idea = await validate();" },
  { num: "02", code: "ship(software, cloud, ai);" },
  { num: "03", code: "mentor(students).through(projects);" },
  { num: "04", code: "growMore({ careers: true });" },
];

const divisions = [
  {
    id: "technologies",
    label: "Technologies",
    icon: Cpu,
    href: "/services",
    summary: "Software, AI, Cloud, SaaS, CRM, ERP & Custom Engineering.",
  },
  {
    id: "academy",
    label: "Academy",
    icon: GraduationCap,
    href: "/internships",
    summary: "11 Internship Tracks, 3 Training Programs & Mentor Reviews.",
  },
  {
    id: "digital",
    label: "Digital",
    icon: Layers,
    href: "/projects",
    summary: "Real-world systems across Healthcare, Education, CRM & Finance.",
  },
] as const;

export function HeroVisual() {
  const [activeId, setActiveId] =
    useState<(typeof divisions)[number]["id"]>("technologies");
  const activeDiv = divisions.find((d) => d.id === activeId) ?? divisions[0];

  return (
    <div
      id="ai-project-studio"
      className="relative rounded-2xl border border-slate-200/80 bg-[#101827] p-6 text-white shadow-2xl shadow-slate-900/20 dark:border-slate-800 sm:p-8"
    >
      <div className="bg-grid-pattern-dark pointer-events-none absolute inset-0 rounded-2xl opacity-60" />

      <div className="relative z-10 space-y-5">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-lg bg-white p-1">
              <Image
                src="/images/growmore-mark.webp"
                alt="GROWMORE EDTECHNOLOGIES Logo"
                width={40}
                height={40}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-[#32C5D2] uppercase">
                <Sparkles className="h-3 w-3" /> AI Project Studio
              </p>
              <p className="text-sm font-bold text-white">
                AI + Cloud + Software
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#32C5D2]/30 bg-[#32C5D2]/10 px-2.5 py-1 text-[11px] font-semibold text-[#32C5D2]">
            Supabase · Auth · DB · Storage
          </span>
        </div>

        <p className="text-sm text-slate-300">
          Build intelligent products, automate workflows, and deploy faster.
        </p>

        {/* Code Composition */}
        <div className="rounded-xl border border-white/10 bg-slate-950/70 p-4 font-mono text-xs sm:text-sm">
          {codeLines.map((line) => (
            <div key={line.num} className="flex gap-4 py-1">
              <span className="select-none text-slate-500">{line.num}</span>
              <span className="text-[#32C5D2]">{line.code}</span>
            </div>
          ))}
        </div>

        {/* Division Switcher */}
        <div className="grid grid-cols-3 gap-2">
          {divisions.map((div) => {
            const Icon = div.icon;
            const selected = div.id === activeId;
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => setActiveId(div.id)}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-all cursor-pointer",
                  selected
                    ? "border-[#1677FF] bg-[#1677FF]/20 text-white"
                    : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-[#32C5D2]" />
                <span className="truncate">{div.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeDiv.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
        >
          <p className="text-xs text-slate-200">{activeDiv.summary}</p>
          <Link
            href={activeDiv.href}
            aria-label={`Explore ${activeDiv.label}`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1677FF] text-white hover:bg-[#168FE5]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
