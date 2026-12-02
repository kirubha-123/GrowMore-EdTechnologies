import { describe, it, expect, vi, beforeEach } from "vitest";

const mockGetAuthenticatedProfile = vi.fn();
const mockIsSupabaseConfigured = vi.fn();
const mockRevalidateTag = vi.fn();

const mockStorageFrom = vi.fn();
const mockSupabaseFrom = vi.fn();
const mockSupabaseRpc = vi.fn();

vi.mock("next/cache", () => ({
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("@/lib/supabase/config", () => ({
  isSupabaseConfigured: () => mockIsSupabaseConfigured(),
  getSupabasePublicEnv: () => ({
    url: "https://example.supabase.co",
    anonKey: "anon-key",
  }),
}));

vi.mock("@/lib/supabase/server", () => ({
  getAuthenticatedProfile: () => mockGetAuthenticatedProfile(),
  createServerSupabaseClient: async () => ({
    from: mockSupabaseFrom,
    rpc: mockSupabaseRpc,
    storage: { from: mockStorageFrom },
  }),
}));

import { POST as postEnquiry } from "@/app/api/enquiries/route";
import {
  GET as adminGet,
  POST as adminPost,
  PATCH as adminPatch,
  DELETE as adminDelete,
} from "@/app/api/admin/crud/route";
import { POST as adminUploadPost } from "@/app/api/admin/upload/route";
import { GET as clientDocGet } from "@/app/api/client/document-url/route";
import { POST as jobApplyPost } from "@/app/api/applications/job/route";

describe("API Security & Integration Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockIsSupabaseConfigured.mockReturnValue(true);
  });

  it("blocks unauthenticated and non-admin users from /api/admin/crud", async () => {
    mockGetAuthenticatedProfile.mockResolvedValue(null);
    const unauthRes = await adminGet(
      new Request("http://localhost:3000/api/admin/crud?table=services")
    );
    expect(unauthRes.status).toBe(403);

    mockGetAuthenticatedProfile.mockResolvedValue({
      userId: "u-1",
      email: "client@example.com",
      profile: { id: "u-1", role: "client" },
    });
    const clientRes = await adminPost(
      new Request("http://localhost:3000/api/admin/crud", {
        method: "POST",
        body: JSON.stringify({ table: "services", payload: { title: "Hack" } }),
      })
    );
    expect(clientRes.status).toBe(403);
  });

  it("enforces UUID validation, role validation, and site_settings ordering in /api/admin/crud", async () => {
    mockGetAuthenticatedProfile.mockResolvedValue({
      userId: "admin-1",
      email: "admin@example.com",
      profile: { id: "admin-1", role: "admin" },
    });

    const mockOrder = vi.fn().mockResolvedValue({ data: [], error: null });
    mockSupabaseFrom.mockReturnValue({
      select: () => ({ order: mockOrder }),
    });

    const settingsRes = await adminGet(
      new Request("http://localhost:3000/api/admin/crud?table=site_settings")
    );
    expect(settingsRes.status).toBe(200);
    expect(mockOrder).toHaveBeenCalledWith("updated_at", { ascending: false });

    const invalidUuidPatch = await adminPatch(
      new Request("http://localhost:3000/api/admin/crud", {
        method: "PATCH",
        body: JSON.stringify({
          table: "services",
          id: "not-a-uuid",
          payload: { title: "X" },
        }),
      })
    );
    expect(invalidUuidPatch.status).toBe(400);

    const invalidRolePatch = await adminPatch(
      new Request("http://localhost:3000/api/admin/crud", {
        method: "PATCH",
        body: JSON.stringify({
          table: "profiles",
          id: "11111111-1111-4111-8111-111111111111",
          payload: { role: "superadmin" },
        }),
      })
    );
    expect(invalidRolePatch.status).toBe(400);

    const invalidDelete = await adminDelete(
      new Request("http://localhost:3000/api/admin/crud?table=unknown&id=123", {
        method: "DELETE",
      })
    );
    expect(invalidDelete.status).toBe(400);
  });

  it("handles duplicate detection and insertion in /api/enquiries", async () => {
    mockSupabaseRpc.mockResolvedValueOnce({ data: true, error: null });
    const dupRes = await postEnquiry(
      new Request("http://localhost:3000/api/enquiries", {
        method: "POST",
        body: JSON.stringify({
          full_name: "Test User",
          email: "test@example.com",
          phone: "9876543210",
          required_service: "Web Development",
          project_description: "Looking to build a modern corporate website.",
        }),
      })
    );
    expect(dupRes.status).toBe(429);

    mockSupabaseRpc.mockResolvedValueOnce({ data: false, error: null });
    mockSupabaseFrom.mockReturnValue({
      insert: vi.fn().mockResolvedValue({ error: null }),
    });
    const okRes = await postEnquiry(
      new Request("http://localhost:3000/api/enquiries", {
        method: "POST",
        body: JSON.stringify({
          full_name: "Test User",
          email: "test@example.com",
          phone: "9876543210",
          required_service: "Web Development",
          project_description: "Looking to build a modern corporate website.",
        }),
      })
    );
    expect(okRes.status).toBe(201);
  });

  it("enforces client isolation & UUID checks on /api/client/document-url", async () => {
    mockGetAuthenticatedProfile.mockResolvedValue(null);
    const unauth = await clientDocGet(
      new Request("http://localhost:3000/api/client/document-url?id=123")
    );
    expect(unauth.status).toBe(401);

    mockGetAuthenticatedProfile.mockResolvedValue({
      userId: "c-1",
      email: "c1@example.com",
      profile: { id: "c-1", role: "client" },
    });
    const badId = await clientDocGet(
      new Request("http://localhost:3000/api/client/document-url?id=invalid")
    );
    expect(badId.status).toBe(400);

    mockSupabaseFrom.mockReturnValue({
      select: () => ({
        eq: () => ({
          single: vi.fn().mockResolvedValue({ data: null, error: { message: "Not found" } }),
        }),
      }),
    });
    const otherClientDoc = await clientDocGet(
      new Request(
        "http://localhost:3000/api/client/document-url?id=11111111-1111-4111-8111-111111111111"
      )
    );
    expect(otherClientDoc.status).toBe(404);
  });

  it("validates job application fields before uploading resume to storage", async () => {
    const uploadMock = vi.fn();
    mockStorageFrom.mockReturnValue({ upload: uploadMock });

    const fd = new FormData();
    fd.append("full_name", "A"); // Invalid short name
    fd.append("email", "bad-email");
    fd.append("phone", "12");
    fd.append(
      "resume",
      new File(["pdf-content"], "cv.pdf", { type: "application/pdf" })
    );

    const res = await jobApplyPost(
      new Request("http://localhost:3000/api/applications/job", {
        method: "POST",
        body: fd,
      })
    );
    expect(res.status).toBe(400);
    expect(uploadMock).not.toHaveBeenCalled();
  });

  it("requires valid Client UUID folder when uploading to client-documents", async () => {
    mockGetAuthenticatedProfile.mockResolvedValue({
      userId: "admin-1",
      email: "admin@example.com",
      profile: { id: "admin-1", role: "admin" },
    });

    const fd = new FormData();
    fd.append("bucket", "client-documents");
    fd.append("folder", "not-a-uuid");
    fd.append("file", new File(["doc"], "spec.pdf", { type: "application/pdf" }));

    const res = await adminUploadPost(
      new Request("http://localhost:3000/api/admin/upload", {
        method: "POST",
        body: fd,
      })
    );
    expect(res.status).toBe(400);
  });
});
