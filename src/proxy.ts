import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Next.js 16 Proxy for Supabase session refresh and optimistic route protection.
 * Note: Verified role authorization is always enforced again in Server Components,
 * API routes, and PostgreSQL RLS policies.
 */
export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  // Protect Admin Dashboard routes
  if (pathname.startsWith("/admin/dashboard") && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/admin/login";
    return NextResponse.redirect(redirectUrl);
  }

  // Protect Client Portal routes (everything under /client except /client itself which is login)
  const isProtectedClientRoute =
    pathname.startsWith("/client/dashboard") ||
    pathname.startsWith("/client/projects") ||
    pathname.startsWith("/client/documents") ||
    pathname.startsWith("/client/profile");

  if (isProtectedClientRoute && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/client";
    return NextResponse.redirect(redirectUrl);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/client/:path*",
  ],
};
