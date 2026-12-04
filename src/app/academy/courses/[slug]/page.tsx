import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Monitor, UserCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { getCourseBySlug } from "@/lib/data/public-queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: `${course.title} | GrowMore Academy`,
    description: course.description,
  };
}

async function CourseDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/academy/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" /> All Courses
          </Link>
          <div className="mt-6">
            <Badge variant="blue">GrowMore Academy</Badge>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {course.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            {course.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm font-medium text-[var(--text-primary)]">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#1677FF]" /> {course.duration}
            </span>
            <span className="inline-flex items-center gap-2">
              <Monitor className="h-4 w-4 text-[#1677FF]" /> {course.mode}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Curriculum &amp; Syllabus
              </h2>
              <div className="mt-4 space-y-4">
                {course.syllabus.map((mod) => (
                  <div
                    key={mod.module}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5"
                  >
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {mod.module}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1677FF]" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Learning Outcomes
              </h2>
              <ul className="mt-4 space-y-3">
                {course.learning_outcomes.map((out) => (
                  <li
                    key={out}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                    {out}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <UserCheck className="h-4 w-4 text-[#1677FF]" /> Eligibility
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {course.eligibility}
                </p>
              </div>
              <div className="border-t border-[var(--border-color)] pt-4">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Program Fee</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {course.fee
                    ? course.fee
                    : "Contact us for upcoming cohort schedule and fee details."}
                </p>
              </div>
              <div className="border-t border-[var(--border-color)] pt-4">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Technologies Covered
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {course.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#101827] p-6 text-white">
              <h3 className="text-lg font-bold">Enquire or Register</h3>
              <p className="mt-2 text-sm text-slate-300">
                Request batch schedules, syllabus walkthrough, or corporate
                training options for {course.title}.
              </p>
              <Link
                href={`/contact?service=${encodeURIComponent(`Course: ${course.title}`)}`}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-4 text-sm font-semibold text-white hover:bg-[#0F5FD6]"
              >
                Register Interest <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-4 py-20 text-sm text-[var(--text-secondary)]">
            Loading course details...
          </div>
        }
      >
        <CourseDetailContent params={params} />
      </Suspense>
    </PublicShell>
  );
}
