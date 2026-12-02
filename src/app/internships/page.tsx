import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { InternshipsCatalog } from "@/components/academy/InternshipsCatalog";
import { InternshipApplicationForm } from "@/components/forms/InternshipApplicationForm";
import { DEFAULT_INTERNSHIP_FAQS } from "@/data/catalog";
import { getPublishedInternships } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Internship Programs & Courses",
  description:
    "Explore 11 course-based internship programs in Full Stack, AI & ML, Data Science, Data Analytics, Cyber Security, Cloud Computing, Power BI, Python, Backend, Frontend, and Mobile App Development.",
};

export default async function InternshipsRootPage() {
  const internships = await getPublishedInternships();

  return (
    <PublicShell>
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            Internship Programs
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[#101827] sm:text-5xl">
            Course-based training programs with mentorship, certificates, and
            practical learning.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[#64748B]">
            Choose from full stack development, AI &amp; ML, data science, data
            analytics, cyber security, cloud computing, Power BI, Python for
            data science, backend, frontend, and mobile app courses with clear
            duration and fee options.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          <InternshipsCatalog internships={internships} basePath="/internships" />

          {/* Application Form */}
          <div
            id="apply"
            className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6 sm:p-10"
          >
            <div className="max-w-4xl">
              <Badge variant="blue">Internship Application</Badge>
              <h2 className="mt-3 text-2xl font-bold text-[#101827] sm:text-3xl">
                Start your industry project journey today.
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Your application details will be sent to our team for review via
                our secure Supabase workflow.
              </p>
              <div className="mt-6">
                <InternshipApplicationForm internships={internships} />
              </div>
            </div>
          </div>

          {/* Original FAQs */}
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Internship questions answered."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {DEFAULT_INTERNSHIP_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-slate-200 bg-[#F4F7FB]/50 p-6"
                >
                  <h3 className="text-base font-bold text-[#101827]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
