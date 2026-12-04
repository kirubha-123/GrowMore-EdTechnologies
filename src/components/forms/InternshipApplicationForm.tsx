"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Internship } from "@/types/database";

export function InternshipApplicationForm({
  internships,
  defaultInternshipId = "",
}: {
  internships: Internship[];
  defaultInternshipId?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("/api/applications/internship", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Unable to submit application.");
        return;
      }
      toast.success("Internship application submitted! Our team will review it shortly.");
      setSubmitted(true);
    } catch {
      toast.error("Network error while submitting application.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        <h3 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
          Internship Application Submitted
        </h3>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Your application details have been sent to our team for review.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-5"
          onClick={() => setSubmitted(false)}
        >
          Submit Another Application
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="website_honeypot"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            name="full_name"
            required
            minLength={2}
            placeholder="Your full name"
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            name="phone"
            type="tel"
            required
            minLength={7}
            placeholder="Phone / WhatsApp number"
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            College <span className="text-red-500">*</span>
          </label>
          <input
            name="college"
            required
            minLength={2}
            placeholder="College / University name"
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Degree <span className="text-red-500">*</span>
          </label>
          <input
            name="degree"
            required
            minLength={2}
            placeholder="e.g., B.E. / B.Tech / BCA / MCA / B.Sc"
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Branch <span className="text-red-500">*</span>
          </label>
          <input
            name="branch"
            required
            minLength={2}
            placeholder="e.g., CSE / IT / ECE / Data Science"
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Passing Year <span className="text-red-500">*</span>
          </label>
          <input
            name="passing_year"
            required
            minLength={2}
            placeholder="e.g., 2026 / 2027"
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Preferred Internship <span className="text-red-500">*</span>
          </label>
          <select
            name="internship_id"
            defaultValue={defaultInternshipId}
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
          >
            <option value="">Select an internship track...</option>
            {internships.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Preferred Mode <span className="text-red-500">*</span>
          </label>
          <select
            name="mode_preference"
            required
            className="mt-1 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
          >
            <option value="Online">Online (₹8,000)</option>
            <option value="Offline">Offline (₹15,000)</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--text-primary)]">
          Resume (Optional, PDF/DOC/DOCX &middot; Max 5MB)
        </label>
        <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-3 text-xs text-[var(--text-secondary)] hover:border-[#1677FF]">
          <UploadCloud className="h-4 w-4 text-[#1677FF]" />
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            className="w-full text-xs text-[var(--text-primary)]"
          />
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--text-primary)]">
          Skills / Statement of Interest (Optional)
        </label>
        <textarea
          name="statement"
          rows={3}
          placeholder="Share your skills, GitHub/portfolio links, or learning goals..."
          className="mt-1 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
        />
      </div>

      <Button type="submit" size="lg" isLoading={loading}>
        Submit Application
      </Button>
    </form>
  );
}
