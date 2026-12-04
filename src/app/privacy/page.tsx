import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <PublicShell>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            {siteConfig.name} &middot; {siteConfig.tagline}
          </p>
        </div>
      </section>
      <section className="bg-[var(--bg-surface)] py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[var(--text-primary)] sm:px-6 lg:px-8">
          <p>
            {siteConfig.name} respects your privacy and is committed to
            protecting personal information shared through our website,
            academy applications, recruitment forms, and client portal.
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            1. Information We Collect
          </h2>
          <p>
            We collect information you voluntarily submit via enquiry, course,
            internship, and career application forms, such as your name, email
            address, phone number, organization, and uploaded resumes or
            project documents.
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            2. How We Use Information
          </h2>
          <p>
            Submitted data is used strictly to respond to service enquiries,
            evaluate internship and job applications, manage authorized client
            projects, and deliver requested academy communications.
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            3. Data Security &amp; Access Control
          </h2>
          <p>
            Application records and confidential files are protected using
            authenticated access controls, PostgreSQL Row Level Security (RLS),
            and private encrypted storage buckets. Candidate resumes and client
            project documents are never exposed via public URLs.
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            4. Contact Regarding Privacy
          </h2>
          <p>
            For questions or data removal requests, please reach out through our{" "}
            <a href="/contact" className="font-semibold text-[#1677FF] underline">
              Contact page
            </a>
            .
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
