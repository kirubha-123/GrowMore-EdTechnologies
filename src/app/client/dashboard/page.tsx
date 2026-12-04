import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireClientPage } from "@/lib/supabase/auth-guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ClientPortalShell } from "@/components/dashboard/ClientPortalShell";
import { Badge } from "@/components/ui/Badge";
import type { ClientProject, Enquiry } from "@/types/database";

async function ClientDashboardContent() {
  const { email, profile } = await requireClientPage();
  const supabase = await createServerSupabaseClient();

  const [{ data: projects }, { data: enquiries }] = await Promise.all([
    supabase
      .from("client_projects")
      .select("*")
      .order("updated_at", { ascending: false }),
    supabase
      .from("enquiries")
      .select("*")
      .eq("email", email)
      .order("created_at", { ascending: false }),
  ]);

  const projectList = (projects as ClientProject[] | null) ?? [];
  const enquiryList = (enquiries as Enquiry[] | null) ?? [];

  return (
    <ClientPortalShell email={email}>
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Welcome, {profile.full_name || email}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Overview of your assigned projects, latest updates, and enquiry
            history.
          </p>
        </div>

        {/* Projects Summary */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              Assigned Projects
            </h3>
            <Link
              href="/client/projects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1677FF]"
            >
              View Milestones <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {projectList.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 text-center text-sm text-[var(--text-secondary)]">
              No projects assigned to your account yet.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {projectList.map((proj) => (
                <div
                  key={proj.id}
                  className="space-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[var(--text-primary)]">{proj.title}</h4>
                    <Badge variant="blue">{proj.status}</Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-[var(--text-secondary)]">
                      <span>Progress</span>
                      <span>{proj.progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full bg-[#1677FF]"
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                  </div>
                  {proj.latest_update && (
                    <p className="rounded-lg bg-[var(--bg-subtle)] p-3 text-xs text-[var(--text-primary)]">
                      <strong>Latest Update:</strong> {proj.latest_update}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Enquiry History */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">Enquiry History</h3>
          {enquiryList.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 text-sm text-[var(--text-secondary)]">
              No enquiries linked to {email}.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-secondary)] uppercase">
                  <tr>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {enquiryList.map((enq) => (
                    <tr key={enq.id}>
                      <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                        {enq.required_service}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="cyan">{enq.status}</Badge>
                      </td>
                      <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">
                        {new Date(enq.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </ClientPortalShell>
  );
}

export default function ClientDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-subtle)] text-sm text-[var(--text-secondary)]">
          Loading client dashboard...
        </div>
      }
    >
      <ClientDashboardContent />
    </Suspense>
  );
}
