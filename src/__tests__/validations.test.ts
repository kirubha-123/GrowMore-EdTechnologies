import { describe, it, expect } from "vitest";
import {
  enquirySchema,
  jobApplicationSchema,
  internshipApplicationSchema,
  validateUploadFile,
  ALLOWED_RESUME_MIMES,
  MAX_RESUME_SIZE_BYTES,
} from "@/lib/validations/schemas";

describe("Validation Schemas", () => {
  it("validates a complete enquiry payload", () => {
    const result = enquirySchema.safeParse({
      full_name: "Aarav Sharma",
      email: "aarav@example.com",
      phone: "+91 9876543210",
      company_name: "Acme Corp",
      required_service: "Full Stack Development",
      project_description: "We need a scalable SaaS portal with client access.",
      budget_range: "$5,000 - $15,000",
      website_honeypot: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects enquiry with short description or invalid email", () => {
    const result = enquirySchema.safeParse({
      full_name: "A",
      email: "not-an-email",
      phone: "123",
      required_service: "",
      project_description: "short",
    });
    expect(result.success).toBe(false);
  });

  it("rejects honeypot spam submissions", () => {
    const result = enquirySchema.safeParse({
      full_name: "Bot User",
      email: "bot@example.com",
      phone: "1234567890",
      required_service: "Web Development",
      project_description: "Automated spam message with sufficient length.",
      website_honeypot: "http://spam.example",
    });
    expect(result.success).toBe(false);
  });

  it("validates job application and internship application schemas", () => {
    const jobRes = jobApplicationSchema.safeParse({
      full_name: "Priya Nair",
      email: "priya@example.com",
      phone: "9876543210",
      resume_path: "jobs/resume.pdf",
    });
    expect(jobRes.success).toBe(true);

    const internRes = internshipApplicationSchema.safeParse({
      full_name: "Karthik R",
      email: "karthik@example.com",
      phone: "9876543210",
      college: "RV College of Engineering",
      degree: "B.E.",
      branch: "Computer Science",
      passing_year: "2026",
      mode_preference: "Online",
    });
    expect(internRes.success).toBe(true);
  });

  it("validates resume file MIME type and size limit", () => {
    const validPdf = new File(["pdf-bytes"], "resume.pdf", {
      type: "application/pdf",
    });
    expect(
      validateUploadFile(validPdf, ALLOWED_RESUME_MIMES, MAX_RESUME_SIZE_BYTES)
    ).toBeNull();

    const invalidExe = new File(["exe"], "malware.exe", {
      type: "application/x-msdownload",
    });
    expect(
      validateUploadFile(invalidExe, ALLOWED_RESUME_MIMES, MAX_RESUME_SIZE_BYTES)
    ).toContain("Unsupported file format");
  });
});
