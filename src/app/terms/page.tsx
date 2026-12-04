import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <PublicShell>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            {siteConfig.name} &middot; {siteConfig.tagline}
          </p>
        </div>
      </section>
      <section className="bg-[var(--bg-surface)] py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[var(--text-primary)] sm:px-6 lg:px-8">
          <p>
            By accessing and using the {siteConfig.name} website and portals,
            you agree to comply with these Terms and Conditions.
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            1. Services &amp; Academy Programs
          </h2>
          <p>
            Descriptions of software services, courses, and internship tracks
            are provided for informational purposes. Specific project scopes,
            deliverables, timelines, and cohort schedules are governed by
            written agreements or official enrolment confirmations.
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            2. Intellectual Property
          </h2>
          <p>
            All brand assets, content, architectural blueprints, and training
            materials on this platform belong to {siteConfig.name} unless
            otherwise stated.
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            3. Portal &amp; Account Usage
          </h2>
          <p>
            Authorized users of the Client Portal and Administration Dashboard
            must safeguard their credentials and refrain from attempting
            unauthorized access to other accounts or records.
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
