import { Suspense } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { requireClientPage } from "@/lib/supabase/auth-guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ClientPortalShell } from "@/components/dashboard/ClientPortalShell";
import { Badge } from "@/components/ui/Badge";
import type { ClientProject, ProjectMilestone } from "@/types/database";

async function ClientProjectsContent() {
  const { email } = await requireClientPage();
  const supabase = await createServerSupabaseClient();

  const [{ data: projects }, { data: milestones }] = await Promise.all([
    supabase
      .from("client_projects")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("project_milestones")
      .select("*")
      .order("due_date", { ascending: true }),
  ]);

  const projectList = (projects as ClientProject[] | null) ?? [];
  const milestoneList = (milestones as ProjectMilestone[] | null) ?? [];

  return (
    <ClientPortalShell email={email}>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[#101827]">
            Projects &amp; Milestones
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Track progress, status updates, and milestone deliverables.
          </p>
        </div>

        {projectList.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-[#64748B]">
            No projects assigned yet.
          </div>
        ) : (
          <div className="space-y-6">
            {projectList.map((proj) => {
              const projMilestones = milestoneList.filter(
                (m) => m.project_id === proj.id
              );
              return (
                <div
                  key={proj.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#101827]">
                        {proj.title}
                      </h3>
                      {proj.description && (
                        <p className="mt-1 text-sm text-[#64748B]">
                          {proj.description}
                        </p>
                      )}
                    </div>
                    <Badge variant="blue">{proj.status}</Badge>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-[#64748B]">
                      <span>Overall Progress</span>
                      <span>{proj.progress}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-[#1677FF]"
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#101827] uppercase">
                      Milestones
                    </h4>
                    {projMilestones.length === 0 ? (
                      <p className="mt-2 text-xs text-[#64748B]">
                        No milestones added yet.
                      </p>
                    ) : (
                      <div className="mt-3 space-y-2">
                        {projMilestones.map((m) => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between rounded-lg border border-slate-100 bg-[#F4F7FB] px-4 py-3 text-sm"
                          >
                            <div className="flex items-center gap-2.5">
                              {m.status === "completed" ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                              ) : (
                                <Clock className="h-4 w-4 text-[#1677FF]" />
                              )}
                              <div>
                                <p className="font-medium text-[#101827]">
                                  {m.title}
                                </p>
                                {m.description && (
                                  <p className="text-xs text-[#64748B]">
                                    {m.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge
                                variant={
                                  m.status === "completed" ? "success" : "default"
                                }
                              >
                                {m.status}
                              </Badge>
                              {m.due_date && (
                                <p className="mt-1 text-[11px] text-[#64748B]">
                                  Due {m.due_date}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ClientPortalShell>
  );
}

export default function ClientProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] text-sm text-[#64748B]">
          Loading projects...
        </div>
      }
    >
      <ClientProjectsContent />
    </Suspense>
  );
}
