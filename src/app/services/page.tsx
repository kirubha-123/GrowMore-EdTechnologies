import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { getPublishedServices } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore all 15 software, AI, cloud, SaaS, UI/UX, E-Commerce, CRM, ERP, Inventory, Hospital Management, College Management, Billing, Custom Software, and API Development services from GROWMORE EDTECHNOLOGIES.",
};

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <PublicShell>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            Software &amp; Digital Services
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Software, AI, cloud, and digital systems engineered for growth.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            From startup MVPs to enterprise-grade internal tools, we design and
            develop secure, scalable, beautiful products that automate workflows
            and unlock measurable value.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`All ${services.length} Service Categories`}
            title="Technology & Enterprise Solutions"
            description="Every service includes full-lifecycle design, engineering, testing, and deployment support."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-all hover:border-[#1677FF]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        service.division === "digital" ? "cyan" : "blue"
                      }
                    >
                      {service.division === "digital"
                        ? "Enterprise Solution"
                        : "Technology Service"}
                    </Badge>
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`View ${service.title}`}
                      className="text-[var(--text-secondary)] hover:text-[#1677FF]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.short_description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-color)] pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-semibold text-[var(--text-primary)] hover:text-[#1677FF]"
                  >
                    View Details &rarr;
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="rounded-lg bg-[#1677FF]/10 px-3 py-1.5 text-xs font-semibold text-[#1677FF] hover:bg-[#1677FF] hover:text-white dark:bg-[#1677FF]/20 dark:text-[#60A5FA]"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--border-color)] bg-[var(--bg-subtle)] py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-2xl border border-slate-800 bg-[#101827] px-8 py-10 text-white sm:flex-row">
          <div>
            <h2 className="text-2xl font-bold">Need a Custom Solution?</h2>
            <p className="mt-1 text-sm text-slate-300">
              Share your requirements and our team will prepare a structured
              technical proposal.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[#1677FF] px-6 text-sm font-semibold text-white hover:bg-[#168FE5]"
          >
            Contact / Get a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
