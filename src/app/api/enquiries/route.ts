import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations/schemas";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot spam protection
    if (parsed.data.website_honeypot) {
      return NextResponse.json({ success: true });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Database is not configured yet. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
        },
        { status: 503 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Anonymous-safe duplicate submission protection (same email + service within 5 minutes)
    let isDuplicate = false;
    const { data: rpcDup, error: rpcErr } = await supabase.rpc(
      "has_recent_enquiry",
      {
        target_email: parsed.data.email,
        target_service: parsed.data.required_service,
      }
    );

    if (!rpcErr && typeof rpcDup === "boolean") {
      isDuplicate = rpcDup;
    } else if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const adminSupabase = createAdminSupabaseClient();
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      const { data: recent } = await adminSupabase
        .from("enquiries")
        .select("id")
        .ilike("email", parsed.data.email)
        .eq("required_service", parsed.data.required_service)
        .gte("created_at", fiveMinutesAgo)
        .limit(1);
      isDuplicate = Boolean(recent && recent.length > 0);
    }

    if (isDuplicate) {
      return NextResponse.json(
        {
          error:
            "A similar enquiry was just submitted. Our team will respond shortly.",
        },
        { status: 429 }
      );
    }

    const { error } = await supabase.from("enquiries").insert({
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company_name: parsed.data.company_name || null,
      required_service: parsed.data.required_service,
      project_description: parsed.data.project_description,
      budget_range: parsed.data.budget_range || null,
      source: parsed.data.source || "contact_form",
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to save enquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Your enquiry has been received." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
