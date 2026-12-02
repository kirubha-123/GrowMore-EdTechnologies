"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";

export function ClientProfileForm({ profile }: { profile: Profile }) {
  const [fullName, setFullName] = useState(profile.full_name || "");
  const [phone, setPhone] = useState(profile.phone || "");
  const [companyName, setCompanyName] = useState(profile.company_name || "");
  const [saving, setSaving] = useState(false);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: fullName,
          phone,
          company_name: companyName,
        })
        .eq("id", profile.id);

      if (error) {
        toast.error(error.message || "Failed to update profile.");
        return;
      }
      toast.success("Profile updated.");
    } catch {
      toast.error("Error updating profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6"
    >
      <div>
        <label className="block text-xs font-semibold uppercase">Email</label>
        <input
          disabled
          value={profile.email}
          className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase">
          Full Name
        </label>
        <input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase">
          Company Name
        </label>
        <input
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase">Phone</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
        />
      </div>
      <Button type="submit" isLoading={saving}>
        Save Profile
      </Button>
    </form>
  );
}
