import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { getServiceBySlug } from "@/lib/data/public-queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.short_description,
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" /> All Services
          </Link>
          <div className="mt-6">
            <Badge variant={service.division === "digital" ? "cyan" : "blue"}>
              {service.division === "digital"
                ? "GrowMore Digital"
                : "GrowMore Technologies"}
            </Badge>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            {service.short_description}
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {service.overview}
              </p>
            </div>

            {service.problems_addressed.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  Business Problems Addressed
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.problems_addressed.map((prob) => (
                    <li
                      key={prob}
                      className="flex items-start gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5 text-sm text-[var(--text-primary)]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                      {prob}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Our Approach</h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {service.approach}
              </p>
            </div>

            {service.key_features.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">Key Features</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.key_features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1677FF]" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.development_process.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  Development Process
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {service.development_process.map((proc) => (
                    <div
                      key={proc.step}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5"
                    >
                      <span className="text-xs font-bold text-[#1677FF] dark:text-[#60A5FA]">
                        STEP {proc.step}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                        {proc.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {proc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                Technologies Used
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#101827] p-6 text-white">
              <h3 className="text-lg font-bold">Discuss This Service</h3>
              <p className="mt-2 text-sm text-slate-300">
                Interested in {service.title}? Request a consultation with our
                engineering team.
              </p>
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-4 text-sm font-semibold text-white hover:bg-[#0F5FD6]"
              >
                Enquire Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-4 py-20 text-sm text-[var(--text-secondary)]">
            Loading service details...
          </div>
        }
      >
        <ServiceDetailContent params={params} />
      </Suspense>
    </PublicShell>
  );
}
