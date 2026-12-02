import { NextResponse } from "next/server";
import {
  createServerSupabaseClient,
  getAuthenticatedProfile,
} from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  ALLOWED_IMAGE_MIMES,
  MAX_IMAGE_SIZE_BYTES,
  isValidUuid,
  validateUploadFile,
} from "@/lib/validations/schemas";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }
  const auth = await getAuthenticatedProfile();
  if (!auth || auth.profile?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.storage.from("public-assets").list("", {
    limit: 100,
    sortBy: { column: "created_at", order: "desc" },
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const files = (data || []).map((item) => {
    const { data: urlData } = supabase.storage
      .from("public-assets")
      .getPublicUrl(item.name);
    return {
      name: item.name,
      id: item.id,
      created_at: item.created_at,
      publicUrl: urlData.publicUrl,
    };
  });

  return NextResponse.json({ files });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }
  const auth = await getAuthenticatedProfile();
  if (!auth || auth.profile?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const bucket = String(formData.get("bucket") || "public-assets");
  const folder = String(formData.get("folder") || "");

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (bucket !== "public-assets" && bucket !== "client-documents") {
    return NextResponse.json({ error: "Invalid bucket" }, { status: 400 });
  }

  if (bucket === "public-assets") {
    const err = validateUploadFile(file, ALLOWED_IMAGE_MIMES, MAX_IMAGE_SIZE_BYTES);
    if (err) return NextResponse.json({ error: err }, { status: 400 });
  } else {
    if (!isValidUuid(folder)) {
      return NextResponse.json(
        { error: "A valid Client UUID folder is required for client-documents." },
        { status: 400 }
      );
    }
    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json({ error: "Document exceeds 20 MB limit" }, { status: 400 });
    }
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = folder
    ? `${folder}/${Date.now()}-${safeName}`
    : `${Date.now()}-${safeName}`;

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const publicUrl =
    bucket === "public-assets"
      ? supabase.storage.from("public-assets").getPublicUrl(path).data.publicUrl
      : null;

  return NextResponse.json({ path, publicUrl }, { status: 201 });
}

export async function DELETE(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }
  const auth = await getAuthenticatedProfile();
  if (!auth || auth.profile?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path") || "";
  const bucket = searchParams.get("bucket") || "public-assets";

  if (!path || (bucket !== "public-assets" && bucket !== "client-documents")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
