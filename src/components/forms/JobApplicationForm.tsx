"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Job } from "@/types/database";

export function JobApplicationForm({
  jobId,
  jobTitle,
  jobs = [],
}: {
  jobId?: string;
  jobTitle?: string;
  jobs?: Job[];
}) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(jobId || "");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData(e.currentTarget);
      if (jobId) {
        formData.set("job_id", jobId);
      } else if (selectedJobId) {
        formData.set("job_id", selectedJobId);
      }

      const res = await fetch("/api/applications/job", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to submit application.");
        return;
      }
      toast.success("Application received! Thank you for applying.");
      setSubmitted(true);
    } catch {
      toast.error("Network error while submitting application.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
        <h3 className="mt-3 text-lg font-bold text-[#101827]">
          Career Application Submitted
        </h3>
        <p className="mt-1 text-sm text-[#64748B]">
          We have received your application
          {jobTitle ? (
            <>
              {" "}
              for <strong>{jobTitle}</strong>
            </>
          ) : null}
          .
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-4"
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
      <div>
        <label className="block text-sm font-medium text-[#101827]">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          name="full_name"
          required
          minLength={2}
          className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-[#1677FF] focus:outline-none"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-[#101827]">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            name="email"
            type="email"
            required
            className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#101827]">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            name="phone"
            type="tel"
            required
            minLength={7}
            className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-[#1677FF] focus:outline-none"
          />
        </div>
      </div>

      {!jobId && jobs.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-[#101827]">
            Position <span className="text-red-500">*</span>
          </label>
          <select
            name="job_id"
            required
            value={selectedJobId}
            onChange={(e) => setSelectedJobId(e.target.value)}
            className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-[#1677FF] focus:outline-none"
          >
            <option value="">Select position...</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title} ({j.employment_type})
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-[#101827]">
          Experience <span className="text-red-500">*</span>
        </label>
        <input
          name="experience"
          required
          placeholder="e.g., Fresher / 1 year / 0-2 years"
          className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-[#1677FF] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#101827]">
          Portfolio / GitHub / LinkedIn
        </label>
        <input
          name="portfolio_url"
          type="url"
          placeholder="https://"
          className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-[#1677FF] focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#101827]">
          Upload Resume (PDF, DOC, DOCX &middot; Max 5MB){" "}
          <span className="text-red-500">*</span>
        </label>
        <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-[#F4F7FB] px-3 py-3 text-xs text-slate-600 hover:border-[#1677FF]">
          <UploadCloud className="h-4 w-4 text-[#1677FF]" />
          <input
            name="resume"
            type="file"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="w-full text-xs"
          />
        </label>
      </div>
      <div>
        <label className="block text-sm font-medium text-[#101827]">
          Cover Note (Optional)
        </label>
        <textarea
          name="cover_letter"
          rows={3}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm focus:border-[#1677FF] focus:outline-none"
        />
      </div>
      <Button type="submit" isLoading={loading} className="w-full">
        Submit Career Application
      </Button>
    </form>
  );
}
