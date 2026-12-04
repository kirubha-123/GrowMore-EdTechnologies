import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Cpu, Shield, Target } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/config/site";
import { DEFAULT_ACHIEVEMENTS, DEFAULT_TIMELINE } from "@/data/catalog";
import { getCompanyProfileSetting } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About GROWMORE EDTECHNOLOGIES — a product studio and career platform built for software engineering, AI innovation, internships, and training.",
};

const coreValues = [
  {
    title: "Mentor-Led Learning",
    description:
      "Guided project learning with code reviews, structured tasks, and clear feedback.",
    icon: Compass,
  },
  {
    title: "Outcome-First Delivery",
    description:
      "Focused on real business impact and employable career outcomes.",
    icon: Target,
  },
  {
    title: "Supabase-Ready Security",
    description:
      "Database-enforced Row Level Security, private storage, and reliable cloud platforms.",
    icon: Shield,
  },
  {
    title: "AI-First Engineering",
    description:
      "Modern Next.js, Flutter, AI, and cloud automation workflows built for scale.",
    icon: Cpu,
  },
];

export default async function AboutPage() {
  const companyProfile = await getCompanyProfileSetting();

  return (
    <PublicShell>
      {/* Header */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            About GrowMore &middot; {siteConfig.tagline}
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {companyProfile.about_heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            {companyProfile.about_overview}
          </p>
        </div>
      </section>

      {/* Mission, Vision, Achievements */}
      <section className="bg-[var(--bg-surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">Mission</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {companyProfile.mission}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[#101827] p-6 text-white">
                <h2 className="text-lg font-bold text-white">Vision</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {companyProfile.vision}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Why Choose Us
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {companyProfile.why_choose_us}
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6">
                <Badge variant="blue">Achievements</Badge>
                <h2 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
                  Trusted for delivery, mentorship, and growth.
                </h2>
                <ul className="mt-4 space-y-3">
                  {DEFAULT_ACHIEVEMENTS.map((ach) => (
                    <li
                      key={ach}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {DEFAULT_TIMELINE.map((t) => (
                  <div
                    key={t.year}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                  >
                    <span className="text-xs font-bold text-[#1677FF] dark:text-[#60A5FA]">
                      {t.year} &mdash; {t.title}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-[var(--border-color)] bg-[var(--bg-subtle)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Principles"
            title="Built for Business Impact & Career Growth"
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1677FF]/10 text-[#1677FF] dark:bg-[#1677FF]/20 dark:text-[#60A5FA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-2xl border border-slate-800 bg-[#101827] px-8 py-10 text-white sm:flex-row">
          <div>
            <h2 className="text-2xl font-bold">{companyProfile.contact_heading}</h2>
            <p className="mt-1 text-sm text-slate-300">
              {companyProfile.address} &middot; {companyProfile.phone}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[#1677FF] px-6 text-sm font-semibold text-white hover:bg-[#168FE5]"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
