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
      <section className="bg-[#F4F7FB] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-[#101827] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[#64748B]">
            {siteConfig.name} &middot; {siteConfig.tagline}
          </p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 lg:px-8">
          <p>
            {siteConfig.name} respects your privacy and is committed to
            protecting personal information shared through our website,
            academy applications, recruitment forms, and client portal.
          </p>
          <h2 className="text-lg font-bold text-[#101827]">
            1. Information We Collect
          </h2>
          <p>
            We collect information you voluntarily submit via enquiry, course,
            internship, and career application forms, such as your name, email
            address, phone number, organization, and uploaded resumes or
            project documents.
          </p>
          <h2 className="text-lg font-bold text-[#101827]">
            2. How We Use Information
          </h2>
          <p>
            Submitted data is used strictly to respond to service enquiries,
            evaluate internship and job applications, manage authorized client
            projects, and deliver requested academy communications.
          </p>
          <h2 className="text-lg font-bold text-[#101827]">
            3. Data Security &amp; Access Control
          </h2>
          <p>
            Application records and confidential files are protected using
            authenticated access controls, PostgreSQL Row Level Security (RLS),
            and private encrypted storage buckets. Candidate resumes and client
            project documents are never exposed via public URLs.
          </p>
          <h2 className="text-lg font-bold text-[#101827]">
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
