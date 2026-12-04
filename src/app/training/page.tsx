import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, CheckCircle2, Quote, UserCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { DEFAULT_TESTIMONIALS } from "@/data/catalog";
import { getPublishedTrainingPrograms } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "Structured training cohorts in Full Stack Web Development, React & Next.js Mastery, and AI, Cloud & Flutter Bootcamp.",
};

export default async function TrainingPage() {
  const programs = await getPublishedTrainingPrograms();

  return (
    <PublicShell>
      <section className="border-b border-slate-800 bg-[#101827] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="cyan" className="mb-4">
            Training Programs
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Structured training for students who want career-ready skills.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Learn web development, React, Next.js, Java, Python, AI, cloud,
            Flutter, and full-stack engineering with projects, certification,
            and mentor reviews.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {programs.map((prog) => (
              <div
                key={prog.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-7 transition-all hover:border-[#1677FF]/40 hover:bg-[var(--bg-card)] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge variant="blue">{prog.duration}</Badge>
                    <span className="text-xs font-semibold text-[#1677FF] dark:text-[#60A5FA]">
                      {prog.fees}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                    {prog.title}
                  </h2>
                  {prog.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {prog.description}
                    </p>
                  )}

                  <ul className="mt-6 space-y-3 border-t border-[var(--border-color)] pt-5 text-sm text-[var(--text-primary)]">
                    <li className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 shrink-0 text-[#1677FF]" />
                      <span>
                        <strong>Certification:</strong> {prog.certification}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <BookOpen className="h-4 w-4 shrink-0 text-[#1677FF]" />
                      <span>
                        <strong>Projects:</strong> {prog.projects}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <UserCheck className="h-4 w-4 shrink-0 text-[#1677FF]" />
                      <span>
                        <strong>Trainer:</strong> {prog.trainer}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#32C5D2]" />
                      <span>
                        <strong>Fees:</strong> {prog.fees}
                      </span>
                    </li>
                  </ul>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(`Training: ${prog.title}`)}`}
                  className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-5 text-sm font-semibold text-white hover:bg-[#168FE5]"
                >
                  Enquire for Upcoming Cohort <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-color)] bg-[var(--bg-subtle)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Student Success Stories"
            title="Learners who turned projects into opportunities."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {DEFAULT_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#1677FF]/40" />
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                  <p className="text-sm font-bold text-[var(--text-primary)]">{t.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {t.role} &middot; {t.placement} &middot;{" "}
                    <span className="font-semibold text-[#1677FF] dark:text-[#60A5FA]">
                      {t.package}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
