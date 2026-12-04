import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { JobApplicationForm } from "@/components/forms/JobApplicationForm";
import { getJobBySlug } from "@/lib/data/public-queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return { title: "Role Not Found" };
  return {
    title: `${job.title} | Careers`,
    description: job.description,
  };
}

async function JobDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  return (
    <>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" /> All Openings
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge variant="blue">{job.category}</Badge>
            <span className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
              <Briefcase className="h-4 w-4 text-[#1677FF]" />
              {job.employment_type}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
              <MapPin className="h-4 w-4 text-[#1677FF]" />
              {job.location}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {job.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[var(--text-secondary)]">
            {job.description}
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Key Responsibilities
              </h2>
              <ul className="mt-4 space-y-2.5">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Required Qualifications
              </h2>
              <ul className="mt-4 space-y-2.5">
                {job.qualifications.map((q) => (
                  <li key={q} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#32C5D2]" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Required Skills
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Apply for This Position
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Resumes are stored securely in private storage and accessible
                only to authorized hiring administrators.
              </p>
              <div className="mt-5">
                <JobApplicationForm jobId={job.id} jobTitle={job.title} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-[var(--text-secondary)]">
            Loading role details...
          </div>
        }
      >
        <JobDetailContent params={params} />
      </Suspense>
    </PublicShell>
  );
}
