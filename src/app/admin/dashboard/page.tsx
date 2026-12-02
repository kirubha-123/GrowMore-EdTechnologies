import { Suspense } from "react";
import { requireAdminPage } from "@/lib/supabase/auth-guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { AdminDashboardApp } from "@/components/dashboard/AdminDashboardApp";

async function AdminDashboardContent() {
  const { profile } = await requireAdminPage();
  const supabase = await createServerSupabaseClient();

  const tables = [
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
    "blog_posts",
  ];

  const countsEntries = await Promise.all(
    tables.map(async (t) => {
      const { count } = await supabase
        .from(t)
        .select("*", { count: "exact", head: true });
      return [t, count ?? 0] as const;
    })
  );

  const initialCounts = Object.fromEntries(countsEntries);

  return (
    <AdminDashboardApp
      initialProfile={profile}
      initialCounts={initialCounts}
    />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] text-sm text-[#64748B]">
          Verifying administrator session...
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
