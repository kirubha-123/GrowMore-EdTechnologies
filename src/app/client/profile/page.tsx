import { Suspense } from "react";
import { requireClientPage } from "@/lib/supabase/auth-guards";
import { ClientPortalShell } from "@/components/dashboard/ClientPortalShell";
import { ClientProfileForm } from "@/components/dashboard/ClientProfileForm";

async function ClientProfileContent() {
  const { email, profile } = await requireClientPage();

  return (
    <ClientPortalShell email={email}>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Client Profile</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Update your contact details. Account permissions are managed by
            administrators.
          </p>
        </div>
        <ClientProfileForm profile={profile} />
      </div>
    </ClientPortalShell>
  );
}

export default function ClientProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-subtle)] text-sm text-[var(--text-secondary)]">
          Loading profile...
        </div>
      }
    >
      <ClientProfileContent />
    </Suspense>
  );
}
