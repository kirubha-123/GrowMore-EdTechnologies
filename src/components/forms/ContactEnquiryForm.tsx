"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CheckCircle2, Send } from "lucide-react";
import { enquirySchema, type EnquiryInput } from "@/lib/validations/schemas";
import { Button } from "@/components/ui/Button";

const SERVICE_OPTIONS = [
  "Web Development",
  "Mobile App Development",
  "AI Development",
  "Cloud Services",
  "SaaS Development",
  "UI UX Design",
  "E-Commerce",
  "CRM Systems",
  "ERP Solutions",
  "Inventory Systems",
  "Hospital Management",
  "College Management",
  "Billing Software",
  "Custom Software",
  "API Development",
  "Internship Programs",
  "Training Programs",
  "Other / General Enquiry",
];

const BUDGET_OPTIONS = [
  "Prefer to discuss",
  "Under $5,000",
  "$5,000 - $15,000",
  "$15,000 - $35,000",
  "$35,000+",
];

export function ContactEnquiryForm({
  defaultService = "",
}: {
  defaultService?: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      company_name: "",
      required_service: defaultService || "",
      project_description: "",
      budget_range: "",
      source: "contact_form",
      website_honeypot: "",
    },
  });

  async function onSubmit(values: EnquiryInput) {
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Could not submit your enquiry.");
        return;
      }
      toast.success("Enquiry submitted! Our team will reach out shortly.");
      setSubmitted(true);
      reset();
    } catch {
      toast.error("Network error. Please try again.");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
          Thank You for Reaching Out
        </h3>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Your enquiry has been logged with GROWMORE EDTECHNOLOGIES. We will
          review your requirements and respond promptly.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Send Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot trap */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website_honeypot")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="full_name"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="full_name"
            type="text"
            placeholder="Your full name"
            className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
            {...register("full_name")}
          />
          {errors.full_name && (
            <p className="mt-1 text-xs text-red-500">{errors.full_name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 555 000 0000"
            className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="company_name"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Company / Organization
          </label>
          <input
            id="company_name"
            type="text"
            placeholder="Optional"
            className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
            {...register("company_name")}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="required_service"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Required Service / Program <span className="text-red-500">*</span>
          </label>
          <select
            id="required_service"
            className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
            {...register("required_service")}
          >
            <option value="">Select a service...</option>
            {defaultService &&
              !SERVICE_OPTIONS.includes(defaultService) && (
                <option value={defaultService}>{defaultService}</option>
              )}
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.required_service && (
            <p className="mt-1 text-xs text-red-500">
              {errors.required_service.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="budget_range"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Budget Range (Optional)
          </label>
          <select
            id="budget_range"
            className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
            {...register("budget_range")}
          >
            <option value="">Select budget range...</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="project_description"
          className="block text-sm font-medium text-[var(--text-primary)]"
        >
          Project or Enquiry Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="project_description"
          rows={5}
          placeholder="Tell us about your project scope, timeline, or training goals..."
          className="mt-1.5 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          {...register("project_description")}
        />
        {errors.project_description && (
          <p className="mt-1 text-xs text-red-500">
            {errors.project_description.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        Submit Enquiry
      </Button>
    </form>
  );
}
