import { NextResponse } from "next/server";
import {
  createServerSupabaseClient,
  getAuthenticatedProfile,
} from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isValidUuid } from "@/lib/validations/schemas";

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }
  const auth = await getAuthenticatedProfile();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const docId = searchParams.get("id") || "";
  if (!docId || !isValidUuid(docId)) {
    return NextResponse.json({ error: "Invalid document id" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  // RLS ensures client can only select their own project_documents record
  const { data: doc, error } = await supabase
    .from("project_documents")
    .select("file_path")
    .eq("id", docId)
    .single();

  if (error || !doc) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }

  const { data: signed, error: signErr } = await supabase.storage
    .from("client-documents")
    .createSignedUrl(doc.file_path, 120);

  if (signErr || !signed) {
    return NextResponse.json({ error: "Unable to sign URL" }, { status: 500 });
  }

  return NextResponse.json({ signedUrl: signed.signedUrl });
}
