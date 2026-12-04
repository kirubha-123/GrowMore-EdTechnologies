import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Award, Monitor, HelpCircle } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { InternshipApplicationForm } from "@/components/forms/InternshipApplicationForm";
import {
  getInternshipBySlug,
  getPublishedInternships,
} from "@/lib/data/public-queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const track = await getInternshipBySlug(slug);
  if (!track) return { title: "Internship Not Found" };
  return {
    title: `${track.title} | Internships`,
    description: track.description,
  };
}

async function InternshipDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [track, allTracks] = await Promise.all([
    getInternshipBySlug(slug),
    getPublishedInternships(),
  ]);
  if (!track) notFound();

  return (
    <>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-14 sm:py-18">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Link
              href="/internships"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-4 w-4" /> All Internships
            </Link>
            <div className="mt-5">
              <Badge variant="blue">Internship Details</Badge>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {track.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
              {track.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-[var(--text-primary)]">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#1677FF]" /> Duration:{" "}
                {track.duration}
              </span>
              <span className="inline-flex items-center gap-2">
                <Monitor className="h-4 w-4 text-[#1677FF]" /> Mode:{" "}
                {track.mode}
              </span>
              {track.certificate_included !== false && (
                <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <Award className="h-4 w-4" /> Certificate Included
                </span>
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#apply"
                className="inline-flex h-11 items-center rounded-lg bg-[#1677FF] px-6 text-sm font-semibold text-white hover:bg-[#168FE5]"
              >
                Apply Now
              </a>
              <Link
                href="/internships"
                className="inline-flex h-11 items-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                All Internships
              </Link>
            </div>
          </div>

          {track.cover_image && (
            <div className="lg:col-span-5">
              <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-md sm:h-72">
                <Image
                  src={track.cover_image}
                  alt={track.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            {/* Skills */}
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Skills you&apos;ll build
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {track.technologies.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Responsibilities & Requirements */}
            <div className="grid gap-6 sm:grid-cols-2">
              {track.responsibilities && track.responsibilities.length > 0 && (
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
                  <h2 className="text-base font-bold text-[var(--text-primary)]">
                    Responsibilities
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {track.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {track.requirements && track.requirements.length > 0 && (
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
                  <h2 className="text-base font-bold text-[var(--text-primary)]">
                    Requirements
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {track.requirements.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#32C5D2]" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Learning Outcomes & Sample Projects */}
            <div className="grid gap-6 sm:grid-cols-2">
              {track.outcomes && track.outcomes.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">
                    Learning Outcomes
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {track.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {track.sample_projects && track.sample_projects.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">
                    Projects Included
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {track.sample_projects.map((p) => (
                      <li
                        key={p}
                        className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* FAQs */}
            {track.faqs && track.faqs.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  Track Questions
                </h2>
                <div className="mt-4 space-y-3">
                  {track.faqs.map((f) => (
                    <div
                      key={f.question}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5"
                    >
                      <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                        <HelpCircle className="h-4 w-4 text-[#1677FF]" />
                        {f.question}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {f.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
              <div>
                <h3 className="text-xs font-bold tracking-wider text-[var(--text-secondary)] uppercase">
                  Eligibility
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                  {track.eligibility}
                </p>
              </div>
              <div className="border-t border-[var(--border-color)] pt-4">
                <h3 className="text-xs font-bold tracking-wider text-[var(--text-secondary)] uppercase">
                  Pricing
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] p-3 text-center">
                    <p className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">
                      ONLINE
                    </p>
                    <p className="mt-0.5 text-lg font-extrabold text-[var(--text-primary)]">
                      ₹{(track.pricing_online ?? 8000).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] p-3 text-center">
                    <p className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">
                      OFFLINE
                    </p>
                    <p className="mt-0.5 text-lg font-extrabold text-[#1677FF] dark:text-[#60A5FA]">
                      ₹{(track.pricing_offline ?? 15000).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Application Form */}
        <div
          id="apply"
          className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6 sm:p-10">
            <Badge variant="blue">Internship Application</Badge>
            <h2 className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              Submit your application for {track.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Your application details will be sent to our team for review.
            </p>
            <div className="mt-6">
              <InternshipApplicationForm
                internships={allTracks}
                defaultInternshipId={track.id}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function InternshipDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-[var(--text-secondary)]">
            Loading internship track details...
          </div>
        }
      >
        <InternshipDetailContent params={params} />
      </Suspense>
    </PublicShell>
  );
}
