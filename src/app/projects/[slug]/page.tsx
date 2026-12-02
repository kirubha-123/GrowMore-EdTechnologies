import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Code2 } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { getProjectBySlug } from "@/lib/data/public-queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#101827]"
          >
            <ArrowLeft className="h-4 w-4" /> All Projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge variant="navy">{project.category}</Badge>
            {project.impact && (
              <Badge variant="cyan">{project.impact}</Badge>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101827] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#64748B]">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="text-xl font-bold text-[#101827]">Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                {project.description}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-6">
                <h2 className="text-base font-bold text-[#101827]">
                  Technical Challenges
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {project.challenges}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-6">
                <h2 className="text-base font-bold text-[#101827]">
                  Architectural Solution
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {project.solutions}
                </p>
              </div>
            </div>

            {project.key_features.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#101827]">Key Features</h2>
                <ul className="mt-4 space-y-3">
                  {project.key_features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#1677FF]" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-6">
              <h3 className="text-sm font-bold text-[#101827]">
                Technology Stack
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {(project.demo_url || project.github_url) && (
                <div className="mt-6 space-y-2.5 border-t border-slate-200 pt-4">
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-4 text-xs font-semibold text-white"
                    >
                      Live Demo <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-[#101827]"
                    >
                      Repository <Code2 className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-xl bg-[#101827] p-6 text-white">
              <h3 className="text-lg font-bold">Build Something Similar</h3>
              <p className="mt-2 text-sm text-slate-300">
                Discuss how this architecture can be tailored for your
                organization.
              </p>
              <Link
                href={`/contact?service=${encodeURIComponent(project.title)}`}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-4 text-sm font-semibold text-white hover:bg-[#0F5FD6]"
              >
                Request Consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-4 py-20 text-sm text-[#64748B]">
            Loading project details...
          </div>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
    </PublicShell>
  );
}
