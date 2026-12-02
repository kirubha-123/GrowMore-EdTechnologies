import { NextResponse } from "next/server";
import {
  ALLOWED_RESUME_MIMES,
  MAX_RESUME_SIZE_BYTES,
  internshipApplicationSchema,
  isValidUuid,
  validateUploadFile,
} from "@/lib/validations/schemas";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const ALLOWED_RESUME_EXTENSIONS = ["pdf", "doc", "docx"] as const;

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured yet." },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const honeypot = String(formData.get("website_honeypot") || "");
    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    const resumeFile = formData.get("resume");
    let resumePath = "";

    if (resumeFile instanceof File && resumeFile.size > 0) {
      const fileError = validateUploadFile(
        resumeFile,
        ALLOWED_RESUME_MIMES,
        MAX_RESUME_SIZE_BYTES,
        ALLOWED_RESUME_EXTENSIONS
      );
      if (fileError) {
        return NextResponse.json({ error: fileError }, { status: 400 });
      }
      const safeExt =
        resumeFile.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") ||
        "pdf";
      resumePath = `internships/${Date.now()}-${crypto.randomUUID()}.${safeExt}`;
    }

    const rawInternId = String(formData.get("internship_id") || "");

    const college = String(formData.get("college") || "");
    const degree = String(formData.get("degree") || "");
    const branch = String(formData.get("branch") || "");
    const passingYear = String(formData.get("passing_year") || "");
    const combinedEducation =
      String(formData.get("education") || "") ||
      [degree, branch, college, passingYear].filter(Boolean).join(" · ");

    // Validate fields BEFORE uploading file to avoid orphaned files
    const parsed = internshipApplicationSchema.safeParse({
      internship_id: isValidUuid(rawInternId) ? rawInternId : null,
      full_name: String(formData.get("full_name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      college,
      degree,
      branch,
      passing_year: passingYear,
      education: combinedEducation,
      mode_preference: String(formData.get("mode_preference") || "Online"),
      statement: String(formData.get("statement") || ""),
      resume_path: resumePath,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    if (resumeFile instanceof File && resumeFile.size > 0 && resumePath) {
      const { error: uploadError } = await supabase.storage
        .from("resumes")
        .upload(resumePath, resumeFile, {
          contentType: resumeFile.type,
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: "Failed to upload resume." },
          { status: 500 }
        );
      }
    }

    const { error: insertError } = await supabase
      .from("internship_applications")
      .insert({
        internship_id: parsed.data.internship_id ?? null,
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        college: parsed.data.college,
        degree: parsed.data.degree,
        branch: parsed.data.branch,
        passing_year: parsed.data.passing_year,
        education: parsed.data.education || combinedEducation,
        mode_preference: parsed.data.mode_preference,
        statement: parsed.data.statement || null,
        resume_path: parsed.data.resume_path || null,
        status: "new",
      });

    if (insertError) {
      if (resumePath && process.env.SUPABASE_SERVICE_ROLE_KEY) {
        const adminSupabase = createAdminSupabaseClient();
        await adminSupabase.storage.from("resumes").remove([resumePath]);
      }
      return NextResponse.json(
        { error: "Unable to submit internship application." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Internship application submitted." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid application request." },
      { status: 400 }
    );
  }
}
