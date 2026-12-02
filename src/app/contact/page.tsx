import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { siteConfig } from "@/config/site";
import { getCompanyProfileSetting } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GROWMORE EDTECHNOLOGIES at Hustle tech park, HSR Layout, Bangaluru or call 7975391823 to discuss software, training, or internships.",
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

  return (
    <PublicShell>
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            {siteConfig.name} &middot; {siteConfig.tagline}
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[#101827] sm:text-5xl">
            {companyProfile.contact_heading}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[#64748B]">
            {companyProfile.contact_intro}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-[#F4F7FB]/50 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#101827]">Send Message</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                All enquiries are validated and stored securely in Supabase.
              </p>
              <div className="mt-6">
                <Suspense
                  fallback={
                    <div className="py-8 text-sm text-[#64748B]">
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
            <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-[#101827]">
                Contact Details
              </h3>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                <div>
                  <p className="font-semibold text-[#101827]">Address</p>
                  <p className="text-[#64748B]">{companyProfile.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                <div>
                  <p className="font-semibold text-[#101827]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${companyProfile.phone}`}
                    className="text-[#1677FF] hover:underline"
                  >
                    {companyProfile.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                <div>
                  <p className="font-semibold text-[#101827]">Email</p>
                  <a
                    href={`mailto:${companyProfile.email}`}
                    className="break-all text-[#1677FF] hover:underline"
                  >
                    {companyProfile.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F4F7FB] p-5">
              <p className="text-xs font-semibold text-[#1677FF] uppercase">
                Google Map
              </p>
              <p className="mt-1 text-sm font-bold text-[#101827]">
                {siteConfig.name}
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                {companyProfile.address}
              </p>
              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-white">
                <iframe
                  title="GROWMORE EDTECHNOLOGIES Location Map"
                  src="https://www.google.com/maps?q=Hustle+tech+park,+HSR+Layout,+Bengaluru&output=embed"
                  className="h-44 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#101827] p-6 text-white">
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
