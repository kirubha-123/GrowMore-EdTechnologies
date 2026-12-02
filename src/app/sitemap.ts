import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  DEFAULT_SERVICES,
  DEFAULT_COURSES,
  DEFAULT_INTERNSHIPS,
  DEFAULT_PROJECTS,
  DEFAULT_JOBS,
  DEFAULT_BLOG_POSTS,
} from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/internships",
    "/training",
    "/academy",
    "/academy/courses",
    "/academy/internships",
    "/projects",
    "/careers",
    "/insights",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = DEFAULT_SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const internshipRoutes = DEFAULT_INTERNSHIPS.map((i) => ({
    url: `${baseUrl}/internships/${i.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const courseRoutes = DEFAULT_COURSES.map((c) => ({
    url: `${baseUrl}/academy/courses/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectRoutes = DEFAULT_PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const jobRoutes = DEFAULT_JOBS.map((j) => ({
    url: `${baseUrl}/careers/${j.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const blogRoutes = DEFAULT_BLOG_POSTS.flatMap((b) => [
    {
      url: `${baseUrl}/insights/${b.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ]);

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...internshipRoutes,
    ...courseRoutes,
    ...projectRoutes,
    ...jobRoutes,
    ...blogRoutes,
  ];
}
