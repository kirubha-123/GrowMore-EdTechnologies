import { Suspense } from "react";
import { FileText } from "lucide-react";
import { requireClientPage } from "@/lib/supabase/auth-guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ClientPortalShell } from "@/components/dashboard/ClientPortalShell";
import { ClientDocumentDownloadBtn } from "@/components/dashboard/ClientDocumentDownloadBtn";
import type { ProjectDocument } from "@/types/database";

async function ClientDocumentsContent() {
  const { email } = await requireClientPage();
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("project_documents")
    .select("*")
    .order("created_at", { ascending: false });

  const docs = (data as ProjectDocument[] | null) ?? [];

  return (
    <ClientPortalShell email={email}>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Shared Project Documents
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Confidential files stored in private encrypted storage and
            accessible only to your account.
          </p>
        </div>

        {docs.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-secondary)]">
            No shared documents available yet.
          </div>
        ) : (
          <div className="space-y-3">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1677FF]/10 text-[#1677FF] dark:bg-[#1677FF]/20 dark:text-[#60A5FA]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {doc.title}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Shared on {new Date(doc.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <ClientDocumentDownloadBtn docId={doc.id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </ClientPortalShell>
  );
}

export default function ClientDocumentsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-subtle)] text-sm text-[var(--text-secondary)]">
          Loading documents...
        </div>
      }
    >
      <ClientDocumentsContent />
    </Suspense>
  );
}
