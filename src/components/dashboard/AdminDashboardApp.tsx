"use client";

import { useState, useCallback, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Cpu,
  BookOpen,
  GraduationCap,
  FolderKanban,
  Briefcase,
  FileUser,
  UserCheck,
  Mail,
  Users,
  Layers,
  Milestone,
  FileText,
  Newspaper,
  Image as ImageIcon,
  FileEdit,
  Settings,
  UserCog,
  LogOut,
  Menu,
  X,
  Trash2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useTheme } from "@/components/theme/ThemeProvider";
import { AdminModuleManager } from "./AdminModuleManager";
import { ADMIN_MODULE_CONFIGS } from "./AdminModuleConfigs";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_COMPANY_PROFILE } from "@/data/catalog";
import type { Profile } from "@/types/database";
import { cn } from "@/lib/utils/cn";

type ModuleKey =
  | "overview"
  | keyof typeof ADMIN_MODULE_CONFIGS
  | "media"
  | "website_content"
  | "website_settings"
  | "admin_profile";

const NAV_ITEMS: { key: ModuleKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { key: "services", label: "Services", icon: Cpu },
  { key: "courses", label: "Courses", icon: BookOpen },
  { key: "internships", label: "Internships", icon: GraduationCap },
  { key: "training_programs", label: "Training Programs", icon: BookOpen },
  { key: "projects", label: "Portfolio Projects", icon: FolderKanban },
  { key: "jobs", label: "Job Openings", icon: Briefcase },
  { key: "job_applications", label: "Job Applications", icon: FileUser },
  { key: "internship_applications", label: "Internship Apps", icon: UserCheck },
  { key: "enquiries", label: "Contact Enquiries", icon: Mail },
  { key: "clients", label: "Clients", icon: Users },
  { key: "client_projects", label: "Client Projects", icon: Layers },
  { key: "project_milestones", label: "Project Milestones", icon: Milestone },
  { key: "project_documents", label: "Project Documents", icon: FileText },
  { key: "blog_posts", label: "Blog & Insights", icon: Newspaper },
  { key: "media", label: "Media Library", icon: ImageIcon },
  { key: "website_content", label: "Website Content", icon: FileEdit },
  { key: "website_settings", label: "Website Settings", icon: Settings },
  { key: "admin_profile", label: "Admin Profile", icon: UserCog },
];

export function AdminDashboardApp({
  initialProfile,
  initialCounts,
}: {
  initialProfile: Profile;
  initialCounts: Record<string, number>;
}) {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<ModuleKey>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [records, setRecords] = useState<Record<string, unknown>[]>([]);
  const [loadingTable, setLoadingTable] = useState(false);
  const [mediaFiles, setMediaFiles] = useState<
    { name: string; publicUrl: string }[]
  >([]);
  const [siteSettingsJson, setSiteSettingsJson] = useState("");
  const [settingsId, setSettingsId] = useState<string | null>(null);
  const [profileName, setProfileName] = useState(initialProfile.full_name || "");
  const [profilePhone, setProfilePhone] = useState(initialProfile.phone || "");

  const loadModuleData = useCallback(async (tab: ModuleKey) => {
    if (tab === "overview" || tab === "admin_profile") return;
    setLoadingTable(true);
    try {
      if (tab === "media") {
        const res = await fetch("/api/admin/upload");
        const data = await res.json();
        if (res.ok) setMediaFiles(data.files || []);
        return;
      }
      if (tab === "website_content" || tab === "website_settings") {
        const res = await fetch("/api/admin/crud?table=site_settings");
        const data = await res.json();
        if (res.ok && Array.isArray(data.data) && data.data.length > 0) {
          const row = data.data[0];
          setSettingsId(row.id);
          setSiteSettingsJson(JSON.stringify(row.value, null, 2));
        } else {
          setSettingsId(null);
          setSiteSettingsJson(JSON.stringify(DEFAULT_COMPANY_PROFILE, null, 2));
        }
        return;
      }
      const res = await fetch(`/api/admin/crud?table=${encodeURIComponent(tab)}`);
      const data = await res.json();
      if (res.ok) setRecords(data.data || []);
      else toast.error(data.error || "Failed to load records.");
    } catch {
      toast.error("Error loading data.");
    } finally {
      setLoadingTable(false);
    }
  }, []);

  function handleTabChange(tab: ModuleKey) {
    setActiveTab(tab);
    setSidebarOpen(false);
    void loadModuleData(tab);
  }

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success("Signed out.");
    router.push("/admin/login");
    router.refresh();
  }

  async function handleSaveSiteSettings(e: FormEvent) {
    e.preventDefault();
    try {
      const parsedValue = JSON.parse(siteSettingsJson);
      const res = await fetch("/api/admin/crud", {
        method: settingsId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          settingsId
            ? { table: "site_settings", id: settingsId, payload: { value: parsedValue } }
            : { table: "site_settings", payload: { key: "company_profile", value: parsedValue } }
        ),
      });
      if (!res.ok) {
        toast.error("Failed to save website settings.");
        return;
      }
      toast.success("Website settings saved.");
    } catch {
      toast.error("Invalid JSON format.");
    }
  }

  async function handleSaveAdminProfile(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/crud", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: "profiles",
        id: initialProfile.id,
        payload: { full_name: profileName, phone: profilePhone },
      }),
    });
    if (!res.ok) {
      toast.error("Failed to update profile.");
      return;
    }
    toast.success("Admin profile updated.");
  }

  const chartData = [
    { name: "Services", count: initialCounts.services ?? 0 },
    { name: "Courses", count: initialCounts.courses ?? 0 },
    { name: "Internships", count: initialCounts.internships ?? 0 },
    { name: "Projects", count: initialCounts.projects ?? 0 },
    { name: "Enquiries", count: initialCounts.enquiries ?? 0 },
    { name: "Clients", count: initialCounts.clients ?? 0 },
  ];

  return (
    <div className="flex min-h-screen bg-[var(--bg-subtle)]">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-800 bg-[#101827] text-slate-300 transition-transform lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <BrandLogo dark />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleTabChange(item.key)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                  activeTab === item.key
                    ? "bg-[#1677FF] text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-300 hover:bg-red-500/10 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[var(--border-color)] p-2 text-[var(--text-primary)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
              Admin Control Center
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-[var(--text-secondary)] sm:inline">
              {initialProfile.email}
            </span>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  Platform Overview (Live Database Counts)
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Real-time summary of records stored in PostgreSQL.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Object.entries(initialCounts).map(([key, count]) => (
                  <div
                    key={key}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                  >
                    <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase">
                      {key.replaceAll("_", " ")}
                    </p>
                    <p className="mt-2 font-heading text-3xl font-extrabold text-[var(--text-primary)]">
                      {count}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  Catalog &amp; Operations Distribution
                </h3>
                <div className="mt-4 h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={resolvedTheme === "dark" ? "#24324A" : "#E2E8F0"}
                      />
                      <XAxis
                        dataKey="name"
                        tick={{
                          fontSize: 12,
                          fill: resolvedTheme === "dark" ? "#A6B3C5" : "#64748B",
                        }}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{
                          fontSize: 12,
                          fill: resolvedTheme === "dark" ? "#A6B3C5" : "#64748B",
                        }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor:
                            resolvedTheme === "dark" ? "#151F30" : "#FFFFFF",
                          borderColor:
                            resolvedTheme === "dark" ? "#24324A" : "#E2E8F0",
                          color: resolvedTheme === "dark" ? "#F8FAFC" : "#101827",
                          borderRadius: "0.75rem",
                        }}
                      />
                      <Bar dataKey="count" fill="#1677FF" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab in ADMIN_MODULE_CONFIGS &&
            (loadingTable ? (
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-12 text-center text-sm text-[var(--text-secondary)]">
                Loading records...
              </div>
            ) : (
              <AdminModuleManager
                config={ADMIN_MODULE_CONFIGS[activeTab]}
                records={records}
                onRefresh={() => loadModuleData(activeTab)}
              />
            ))}

          {activeTab === "media" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  Media Management
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Upload and manage public images in the{" "}
                  <code>public-assets</code> bucket.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 text-sm text-[var(--text-primary)]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const fd = new FormData();
                    fd.append("file", file);
                    fd.append("bucket", "public-assets");
                    const res = await fetch("/api/admin/upload", {
                      method: "POST",
                      body: fd,
                    });
                    if (res.ok) {
                      toast.success("Image uploaded.");
                      loadModuleData("media");
                    } else {
                      toast.error("Upload failed.");
                    }
                  }}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {mediaFiles.map((file) => (
                  <div
                    key={file.name}
                    className="space-y-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3"
                  >
                    <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                      {file.name}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={file.publicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#1677FF] underline"
                      >
                        Open
                      </a>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(
                            `/api/admin/upload?bucket=public-assets&path=${encodeURIComponent(file.name)}`,
                            { method: "DELETE" }
                          );
                          toast.success("Deleted.");
                          loadModuleData("media");
                        }}
                        className="text-red-600 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === "website_content" ||
            activeTab === "website_settings") && (
            <form
              onSubmit={handleSaveSiteSettings}
              className="max-w-3xl space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
            >
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {activeTab === "website_content"
                  ? "Website Content Management"
                  : "Website Settings"}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Edit company profile, mission, vision, contact details, and
                editable metadata stored in <code>site_settings</code>.
              </p>
              <textarea
                rows={16}
                value={siteSettingsJson}
                onChange={(e) => setSiteSettingsJson(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] p-3 font-mono text-xs text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
              />
              <Button type="submit">Save Configuration</Button>
            </form>
          )}

          {activeTab === "admin_profile" && (
            <form
              onSubmit={handleSaveAdminProfile}
              className="max-w-lg space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
            >
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Admin Profile
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase">
                  Email
                </label>
                <input
                  disabled
                  value={initialProfile.email}
                  className="mt-1 h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 text-sm text-[var(--text-secondary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase">
                  Full Name
                </label>
                <input
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] uppercase">
                  Phone
                </label>
                <input
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] focus:border-[#1677FF] focus:outline-none"
                />
              </div>
              <Button type="submit">Update Profile</Button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
