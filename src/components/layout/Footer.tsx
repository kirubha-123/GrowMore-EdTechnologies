import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FooterYear } from "./FooterYear";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#101827] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Contact Column */}
          <div className="space-y-4">
            <BrandLogo dark showTagline />
            <p className="text-sm leading-relaxed text-slate-400">
              A software development, AI solutions, internship, and career
              development company helping students and businesses learn, build,
              innovate, and grow.
            </p>
            <div className="space-y-2.5 pt-1 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#32C5D2]" />
                <div className="space-y-1">
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block leading-relaxed transition-colors hover:text-[#32C5D2]"
                  >
                    {siteConfig.contact.address}
                  </a>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#32C5D2] hover:underline"
                  >
                    View on Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#32C5D2]" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="hover:text-[#32C5D2]"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#32C5D2]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all hover:text-[#32C5D2]"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#32C5D2]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[#32C5D2]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/internships" className="transition-colors hover:text-[#32C5D2]">
                  Internships &amp; Courses
                </Link>
              </li>
              <li>
                <Link href="/training" className="transition-colors hover:text-[#32C5D2]">
                  Training Programs
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-[#32C5D2]">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/careers" className="transition-colors hover:text-[#32C5D2]">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-[#32C5D2]">
                  Blog &amp; Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Internships & Services */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Top Internships
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/internships/full-stack-development"
                  className="transition-colors hover:text-[#32C5D2]"
                >
                  Full Stack Development
                </Link>
              </li>
              <li>
                <Link
                  href="/internships/ai-ml-engineer"
                  className="transition-colors hover:text-[#32C5D2]"
                >
                  AI &amp; ML Engineer
                </Link>
              </li>
              <li>
                <Link
                  href="/internships/data-science"
                  className="transition-colors hover:text-[#32C5D2]"
                >
                  Data Science
                </Link>
              </li>
              <li>
                <Link
                  href="/internships/data-analytics"
                  className="transition-colors hover:text-[#32C5D2]"
                >
                  Data Analytics
                </Link>
              </li>
              <li>
                <Link
                  href="/internships/cyber-security"
                  className="transition-colors hover:text-[#32C5D2]"
                >
                  Cyber Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals & Legal */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Portals &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#32C5D2]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/client" className="transition-colors hover:text-[#32C5D2]">
                  Client Portal
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="transition-colors hover:text-[#32C5D2]">
                  Admin Sign In
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-[#32C5D2]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-[#32C5D2]">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; <FooterYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-semibold tracking-wider text-[#32C5D2]">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
