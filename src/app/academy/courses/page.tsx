import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { getPublishedCourses } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Courses | GrowMore Academy",
  description:
    "Browse all 11 technical courses with Online (₹8,000) and Offline (₹15,000) options, duration, eligibility, and certificates.",
};

export default async function CoursesPage() {
  const courses = await getPublishedCourses();

  return (
    <PublicShell>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            GrowMore Academy
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Courses &amp; Internship Tracks
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
            Structured, mentor-guided programs with Online (₹8,000) and Offline
            (₹15,000) modes, practical assignments, and certificates included.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <Link
                key={course.id}
                href={`/internships/${course.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] transition-all hover:border-[#1677FF]/40 hover:shadow-md"
              >
                <div>
                  {course.cover_image && (
                    <div className="relative h-44 w-full overflow-hidden bg-[var(--bg-subtle)]">
                      <Image
                        src={course.cover_image}
                        alt={course.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                      <span>{course.duration}</span>
                      <Badge variant="cyan">{course.mode}</Badge>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)] group-hover:text-[#1677FF]">
                      {course.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {course.description}
                    </p>
                    {course.fee && (
                      <p className="mt-3 text-xs font-semibold text-[#1677FF] dark:text-[#60A5FA]">
                        {course.fee}
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-4 border-t border-[var(--border-color)] px-6 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    {course.technologies.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#1677FF]">
                    View Details &amp; Apply <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
