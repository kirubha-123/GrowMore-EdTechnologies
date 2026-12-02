import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { JobApplicationForm } from "@/components/forms/JobApplicationForm";
import { getPublishedJobs } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore Software Developer, React Developer, Intern, UI Designer, and Python Developer openings at GROWMORE EDTECHNOLOGIES.",
};

export default async function CareersPage() {
  const jobs = await getPublishedJobs();

  return (
    <PublicShell>
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            Careers
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[#101827] sm:text-5xl">
            Build your career with a team that ships meaningful technology.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[#64748B]">
            Explore software developer, React developer, intern, UI designer,
            and Python developer openings. We value curiosity, ownership,
            communication, and craft.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#101827]">
              Open Positions ({jobs.length})
            </h2>
            {jobs.map((job) => (
              <Link
                key={job.id}
                href={`/careers/${job.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-[#1677FF]/40 hover:shadow-md sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="blue">{job.employment_type}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                      <MapPin className="h-3.5 w-3.5 text-[#1677FF]" />
                      {job.location}
                    </span>
                    {job.experience && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                        <Clock className="h-3.5 w-3.5 text-[#1677FF]" />
                        {job.experience}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#101827] group-hover:text-[#1677FF]">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">
                    {job.description}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1677FF]">
                  Apply <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1677FF] uppercase">
                <Briefcase className="h-4 w-4" />
                Apply for a Role
              </div>
              <h2 className="mt-2 text-lg font-bold text-[#101827]">
                Submit Career Application
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Your resume will be uploaded securely to private Supabase
                Storage and accessible only to authorized hiring admins.
              </p>
              <div className="mt-5">
                <JobApplicationForm jobs={jobs} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}
