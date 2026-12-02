"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function ClientLoginPage() {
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
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Invalid credentials.");
        return;
      }

      toast.success("Welcome to the GrowMore Client Portal.");
      router.push("/client/dashboard");
      router.refresh();
    } catch {
      toast.error("Sign in failed. Please try again.");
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
            Client Portal Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Access your projects, milestones, shared documents, and enquiry
            history.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label className="block text-sm font-medium text-[#101827]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@company.com"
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
            <ShieldCheck className="h-4 w-4" />
            Sign In to Client Portal
          </Button>
        </form>

        <div className="text-center text-xs text-[#64748B]">
          Need portal access?{" "}
          <Link href="/contact" className="font-semibold text-[#1677FF] underline">
            Contact our team
          </Link>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#101827]"
          >
            <ArrowLeft className="h-4 w-4" /> Return to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
