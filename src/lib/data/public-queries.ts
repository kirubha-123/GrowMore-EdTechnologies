import { cacheLife, cacheTag } from "next/cache";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  DEFAULT_SERVICES,
  DEFAULT_COURSES,
  DEFAULT_INTERNSHIPS,
  DEFAULT_TRAINING_PROGRAMS,
  DEFAULT_PROJECTS,
  DEFAULT_JOBS,
  DEFAULT_BLOG_POSTS,
  DEFAULT_COMPANY_PROFILE,
  type CompanyProfileSetting,
} from "@/data/catalog";
import type {
  Service,
  Course,
  Internship,
  TrainingProgram,
  Project,
  Job,
  BlogPost,
} from "@/types/database";

export async function getPublishedServices(): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_SERVICES;
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_SERVICES;
    return data as Service[];
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (isSupabaseConfigured()) {
    try {
      const supabase = createPublicSupabaseClient();
      const { data } = await supabase
        .from("services")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (data) return data as Service;
    } catch {
      // Fallback to catalog
    }
  }
  return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
}

export async function getPublishedCourses(): Promise<Course[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_COURSES;
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_COURSES;
    return data as Course[];
  } catch {
    return DEFAULT_COURSES;
  }
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (isSupabaseConfigured()) {
    try {
      const supabase = createPublicSupabaseClient();
      const { data } = await supabase
        .from("courses")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (data) return data as Course;
    } catch {
      // Fallback
    }
  }
  return DEFAULT_COURSES.find((c) => c.slug === slug) ?? null;
}

export async function getPublishedInternships(): Promise<Internship[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_INTERNSHIPS;
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("internships")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_INTERNSHIPS;
    return data as Internship[];
  } catch {
    return DEFAULT_INTERNSHIPS;
  }
}

export async function getInternshipBySlug(
  slug: string
): Promise<Internship | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (isSupabaseConfigured()) {
    try {
      const supabase = createPublicSupabaseClient();
      const { data } = await supabase
        .from("internships")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (data) return data as Internship;
    } catch {
      // Fallback
    }
  }
  return DEFAULT_INTERNSHIPS.find((i) => i.slug === slug) ?? null;
}

export async function getPublishedTrainingPrograms(): Promise<
  TrainingProgram[]
> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_TRAINING_PROGRAMS;
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("training_programs")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_TRAINING_PROGRAMS;
    return data as TrainingProgram[];
  } catch {
    return DEFAULT_TRAINING_PROGRAMS;
  }
}

export async function getPublishedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_PROJECTS;
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_PROJECTS;
    return data as Project[];
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (isSupabaseConfigured()) {
    try {
      const supabase = createPublicSupabaseClient();
      const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (data) return data as Project;
    } catch {
      // Fallback
    }
  }
  return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export async function getPublishedJobs(): Promise<Job[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_JOBS;
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return DEFAULT_JOBS;
    return data as Job[];
  } catch {
    return DEFAULT_JOBS;
  }
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (isSupabaseConfigured()) {
    try {
      const supabase = createPublicSupabaseClient();
      const { data } = await supabase
        .from("jobs")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (data) return data as Job;
    } catch {
      // Fallback
    }
  }
  return DEFAULT_JOBS.find((j) => j.slug === slug) ?? null;
}

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_BLOG_POSTS;
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    if (error || !data || data.length === 0) return DEFAULT_BLOG_POSTS;
    return data as BlogPost[];
  } catch {
    return DEFAULT_BLOG_POSTS;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (isSupabaseConfigured()) {
    try {
      const supabase = createPublicSupabaseClient();
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (data) return data as BlogPost;
    } catch {
      // Fallback
    }
  }
  return DEFAULT_BLOG_POSTS.find((b) => b.slug === slug) ?? null;
}

export async function getCompanyProfileSetting(): Promise<CompanyProfileSetting> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-catalog");
  if (!isSupabaseConfigured()) return DEFAULT_COMPANY_PROFILE;
  try {
    const supabase = createPublicSupabaseClient();
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "company_profile")
      .single();
    if (!data || !data.value || typeof data.value !== "object") {
      return DEFAULT_COMPANY_PROFILE;
    }
    return {
      ...DEFAULT_COMPANY_PROFILE,
      ...(data.value as Partial<CompanyProfileSetting>),
    };
  } catch {
    return DEFAULT_COMPANY_PROFILE;
  }
}
