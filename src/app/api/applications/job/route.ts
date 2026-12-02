import { NextResponse } from "next/server";
import {
  ALLOWED_RESUME_MIMES,
  MAX_RESUME_SIZE_BYTES,
  isValidUuid,
  jobApplicationSchema,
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
    if (!(resumeFile instanceof File) || resumeFile.size === 0) {
      return NextResponse.json(
        { error: "Please attach your resume (PDF, DOC, or DOCX)." },
        { status: 400 }
      );
    }

    const fileError = validateUploadFile(
      resumeFile,
      ALLOWED_RESUME_MIMES,
      MAX_RESUME_SIZE_BYTES,
      ALLOWED_RESUME_EXTENSIONS
    );
    if (fileError) {
      return NextResponse.json({ error: fileError }, { status: 400 });
    }

    const rawJobId = String(formData.get("job_id") || "");
    const safeExt =
      resumeFile.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") ||
      "pdf";
    const filePath = `jobs/${Date.now()}-${crypto.randomUUID()}.${safeExt}`;

    // Validate fields BEFORE uploading file to avoid orphaned files
    const parsed = jobApplicationSchema.safeParse({
      job_id: isValidUuid(rawJobId) ? rawJobId : null,
      full_name: String(formData.get("full_name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      experience: String(formData.get("experience") || ""),
      portfolio_url: String(formData.get("portfolio_url") || ""),
      cover_letter: String(formData.get("cover_letter") || ""),
      resume_path: filePath,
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
    const { error: uploadError } = await supabase.storage
      .from("resumes")
      .upload(filePath, resumeFile, {
        contentType: resumeFile.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: "Failed to upload resume. Please try again." },
        { status: 500 }
      );
    }

    const { error: insertError } = await supabase
      .from("job_applications")
      .insert({
        job_id: parsed.data.job_id ?? null,
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        experience: parsed.data.experience || null,
        portfolio_url: parsed.data.portfolio_url || null,
        cover_letter: parsed.data.cover_letter || null,
        resume_path: parsed.data.resume_path,
        status: "new",
      });

    if (insertError) {
      if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
        const adminSupabase = createAdminSupabaseClient();
        await adminSupabase.storage.from("resumes").remove([filePath]);
      }
      return NextResponse.json(
        { error: "Unable to submit application. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Application submitted successfully." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid application request." },
      { status: 400 }
    );
  }
}
