import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import {
  createServerSupabaseClient,
  getAuthenticatedProfile,
} from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isValidUuid } from "@/lib/validations/schemas";

const ALLOWED_TABLES = new Set([
  "services",
  "courses",
  "internships",
  "training_programs",
  "projects",
  "jobs",
  "job_applications",
  "internship_applications",
  "enquiries",
  "clients",
  "client_projects",
  "project_milestones",
  "project_documents",
  "blog_posts",
  "site_settings",
  "profiles",
]);

const VALID_PROFILE_ROLES = new Set(["admin", "client", "user"]);
const PUBLIC_CATALOG_TABLES = new Set([
  "services",
  "courses",
  "internships",
  "training_programs",
  "projects",
  "jobs",
  "blog_posts",
  "site_settings",
]);

type AdminCheckResult =
  | { ok: false; error: NextResponse }
  | {
      ok: true;
      auth: NonNullable<Awaited<ReturnType<typeof getAuthenticatedProfile>>>;
    };

async function verifyAdmin(): Promise<AdminCheckResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error: NextResponse.json(
        { error: "Supabase not configured" },
        { status: 503 }
      ),
    };
  }
  const auth = await getAuthenticatedProfile();
  if (!auth || auth.profile?.role !== "admin") {
    return {
      ok: false,
      error: NextResponse.json(
        { error: "Forbidden: Admin access required" },
        { status: 403 }
      ),
    };
  }
  return { ok: true, auth };
}

export async function GET(request: Request) {
  const check = await verifyAdmin();
  if (!check.ok) return check.error;

  const { searchParams } = new URL(request.url);
  const table = searchParams.get("table") || "";
  const signedPath = searchParams.get("signedPath");
  const bucket = searchParams.get("bucket");

  const supabase = await createServerSupabaseClient();

  if (signedPath && bucket) {
    if (bucket !== "resumes" && bucket !== "client-documents") {
      return NextResponse.json({ error: "Invalid bucket" }, { status: 400 });
    }
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(signedPath, 120);
    if (error || !data) {
      return NextResponse.json(
        { error: "Could not generate download URL" },
        { status: 500 }
      );
    }
    return NextResponse.json({ signedUrl: data.signedUrl });
  }

  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid table" }, { status: 400 });
  }

  const orderCol = table === "site_settings" ? "updated_at" : "created_at";
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order(orderCol, { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const check = await verifyAdmin();
  if (!check.ok) return check.error;

  const body = await request.json();
  const { table, payload } = body as {
    table: string;
    payload: Record<string, unknown>;
  };

  if (
    !ALLOWED_TABLES.has(table) ||
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload) ||
    Object.keys(payload).length === 0
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (table === "profiles") {
    return NextResponse.json(
      { error: "Profiles are created automatically via Supabase Auth." },
      { status: 400 }
    );
  }

  const sanitizedPayload =
    table === "project_documents"
      ? { ...payload, uploaded_by: check.auth.userId }
      : payload;

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from(table)
    .insert(sanitizedPayload)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  if (PUBLIC_CATALOG_TABLES.has(table)) {
    revalidateTag("public-catalog", "max");
  }
  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const check = await verifyAdmin();
  if (!check.ok) return check.error;

  const body = await request.json();
  const { table, id, payload } = body as {
    table: string;
    id: string;
    payload: Record<string, unknown>;
  };

  if (
    !ALLOWED_TABLES.has(table) ||
    !id ||
    !isValidUuid(id) ||
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload) ||
    Object.keys(payload).length === 0
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (
    table === "profiles" &&
    "role" in payload &&
    !VALID_PROFILE_ROLES.has(String(payload.role))
  ) {
    return NextResponse.json({ error: "Invalid role value" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from(table)
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  if (PUBLIC_CATALOG_TABLES.has(table)) {
    revalidateTag("public-catalog", "max");
  }
  return NextResponse.json({ data });
}

export async function DELETE(request: Request) {
  const check = await verifyAdmin();
  if (!check.ok) return check.error;

  const { searchParams } = new URL(request.url);
  const table = searchParams.get("table") || "";
  const id = searchParams.get("id") || "";

  if (!ALLOWED_TABLES.has(table) || !id || !isValidUuid(id)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from(table).delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  if (PUBLIC_CATALOG_TABLES.has(table)) {
    revalidateTag("public-catalog", "max");
  }
  return NextResponse.json({ success: true });
}
