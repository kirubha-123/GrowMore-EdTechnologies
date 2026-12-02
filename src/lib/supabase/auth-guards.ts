import { redirect } from "next/navigation";
import { getAuthenticatedProfile } from "./server";
import type { Profile } from "@/types/database";

/**
 * Verifies an authenticated administrator session in Server Components.
 * Redirects to /admin/login if unauthenticated or not an admin.
 */
export async function requireAdminPage(): Promise<{
  userId: string;
  email: string;
  profile: Profile;
}> {
  const auth = await getAuthenticatedProfile();
  if (!auth || !auth.profile || auth.profile.role !== "admin") {
    redirect("/admin/login");
  }
  return {
    userId: auth.userId,
    email: auth.email,
    profile: auth.profile,
  };
}

/**
 * Verifies an authenticated client or admin session in Server Components.
 */
export async function requireClientPage(): Promise<{
  userId: string;
  email: string;
  profile: Profile;
}> {
  const auth = await getAuthenticatedProfile();
  if (!auth || !auth.profile) {
    redirect("/client");
  }
  return {
    userId: auth.userId,
    email: auth.email,
    profile: auth.profile,
  };
}
