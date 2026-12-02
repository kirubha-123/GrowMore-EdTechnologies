"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Lock, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured()) {
      toast.error(
        "Supabase environment variables are not configured in .env.local."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user) {
        toast.error(error?.message || "Invalid login credentials.");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profile?.role !== "admin") {
        await supabase.auth.signOut();
        toast.error("Access denied. Administrator privileges are required.");
        return;
      }

      toast.success("Signed in to Admin Dashboard.");
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      toast.error("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F7FB] px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <BrandLogo variant="full" className="justify-center" />
          <h1 className="mt-5 text-2xl font-bold text-[#101827]">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Authorized personnel only. Public registration is disabled.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label className="block text-sm font-medium text-[#101827]">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@growmoreedtech.com"
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 px-3.5 text-sm focus:border-[#1677FF] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#101827]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 px-3.5 text-sm focus:border-[#1677FF] focus:outline-none"
            />
          </div>

          <Button type="submit" isLoading={loading} className="w-full" size="lg">
            <Lock className="h-4 w-4" />
            Sign In to Dashboard
          </Button>
        </form>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#101827]"
          >
            <ArrowLeft className="h-4 w-4" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
