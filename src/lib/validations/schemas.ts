import { z } from "zod";

export const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Full name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(30),
  company_name: z.string().trim().max(120).optional().or(z.literal("")),
  required_service: z.string().trim().min(2, "Please select a service or topic").max(120),
  project_description: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing your requirements")
    .max(3000),
  budget_range: z.string().trim().max(80).optional().or(z.literal("")),
  source: z.string().trim().max(60).optional(),
  website_honeypot: z.string().max(0).optional(), // Spam trap
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const jobApplicationSchema = z.object({
  job_id: z.string().uuid("Invalid job reference").nullable().optional(),
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(160),
  phone: z.string().trim().min(7, "Valid phone number is required").max(30),
  experience: z.string().trim().max(80).optional().or(z.literal("")),
  portfolio_url: z
    .string()
    .trim()
    .url("Please enter a valid URL (including https://)")
    .optional()
    .or(z.literal("")),
  cover_letter: z.string().trim().max(4000).optional().or(z.literal("")),
  resume_path: z.string().trim().min(1, "Resume upload is required"),
  website_honeypot: z.string().max(0).optional(),
});

export type JobApplicationInput = z.infer<typeof jobApplicationSchema>;

export const internshipApplicationSchema = z.object({
  internship_id: z.string().uuid("Invalid internship reference").nullable().optional(),
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(160),
  phone: z.string().trim().min(7, "Valid phone number is required").max(30),
  college: z.string().trim().min(2, "College name is required").max(180),
  degree: z.string().trim().min(2, "Degree is required").max(100),
  branch: z.string().trim().min(2, "Branch / specialization is required").max(120),
  passing_year: z.string().trim().min(2, "Passing year is required").max(20),
  education: z.string().trim().max(200).optional().or(z.literal("")),
  mode_preference: z.enum(["Online", "Offline", "Hybrid"]),
  statement: z.string().trim().max(2500).optional().or(z.literal("")),
  resume_path: z.string().trim().optional().or(z.literal("")),
  website_honeypot: z.string().max(0).optional(),
});

export type InternshipApplicationInput = z.infer<typeof internshipApplicationSchema>;

export const ALLOWED_RESUME_MIMES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_IMAGE_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
] as const;

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

export function validateUploadFile(
  file: File,
  allowedMimes: readonly string[],
  maxBytes: number,
  allowedExtensions?: readonly string[]
): string | null {
  if (!allowedMimes.includes(file.type)) {
    return "Unsupported file format. Please upload a valid file.";
  }
  if (allowedExtensions && allowedExtensions.length > 0) {
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!allowedExtensions.includes(ext)) {
      return "Unsupported file extension.";
    }
  }
  if (file.size > maxBytes) {
    return `File exceeds maximum allowed size of ${Math.round(maxBytes / (1024 * 1024))} MB.`;
  }
  return null;
}
