import { Suspense } from "react";
import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { siteConfig } from "@/config/site";
import { getCompanyProfileSetting } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GROWMORE EDTECHNOLOGIES at L-194, Venkatapura, Santhosapuram, Sector 6, HSR Layout, Bengaluru, Karnataka 560102 or call 7975391823.",
};

async function ContactFormWrapper({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <ContactEnquiryForm defaultService={service || ""} />;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const companyProfile = await getCompanyProfileSetting();
  const mapsUrl =
    companyProfile.google_maps_url || siteConfig.contact.googleMapsUrl;

  return (
    <PublicShell>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            {siteConfig.name} &middot; {siteConfig.tagline}
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {companyProfile.contact_heading}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
            {companyProfile.contact_intro}
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Send Message
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                All enquiries are validated and stored securely in Supabase.
              </p>
              <div className="mt-6">
                <Suspense
                  fallback={
                    <div className="py-8 text-sm text-[var(--text-secondary)]">
                      Loading enquiry form...
                    </div>
                  }
                >
                  <ContactFormWrapper searchParams={searchParams} />
                </Suspense>
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="space-y-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Contact Details
              </h3>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF] dark:text-[#32C5D2]" />
                <div className="space-y-1.5">
                  <p className="font-semibold text-[var(--text-primary)]">
                    Office Address
                  </p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block leading-relaxed text-[var(--text-secondary)] transition-colors hover:text-[#1677FF] dark:hover:text-[#32C5D2]"
                  >
                    {companyProfile.address}
                  </a>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1677FF] hover:underline dark:text-[#32C5D2]"
                  >
                    View on Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF] dark:text-[#32C5D2]" />
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${companyProfile.phone}`}
                    className="text-[#1677FF] hover:underline dark:text-[#32C5D2]"
                  >
                    {companyProfile.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF] dark:text-[#32C5D2]" />
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${companyProfile.email}`}
                    className="break-all text-[#1677FF] hover:underline dark:text-[#32C5D2]"
                  >
                    {companyProfile.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#1677FF] uppercase dark:text-[#32C5D2]">
                  Google Map
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1677FF] hover:underline dark:text-[#32C5D2]"
                >
                  Open Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                {siteConfig.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {companyProfile.address}
              </p>
              <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)]">
                <iframe
                  title="GROWMORE EDTECHNOLOGIES Location Map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(companyProfile.address)}&output=embed`}
                  className="h-44 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#101827] p-6 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#32C5D2] uppercase">
                <ShieldCheck className="h-4 w-4" />
                Client Portal
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Existing clients can track project milestones and shared
                documents directly.
              </p>
              <a
                href="/client"
                className="mt-4 inline-block text-sm font-semibold text-[#32C5D2] hover:underline"
              >
                Sign in to Client Portal &rarr;
              </a>
            </div>
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}
