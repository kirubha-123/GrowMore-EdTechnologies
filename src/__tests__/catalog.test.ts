import { describe, it, expect } from "vitest";
import {
  DEFAULT_SERVICES,
  DEFAULT_COURSES,
  DEFAULT_INTERNSHIPS,
  DEFAULT_TRAINING_PROGRAMS,
  DEFAULT_PROJECTS,
  DEFAULT_JOBS,
  DEFAULT_BLOG_POSTS,
} from "@/data/catalog";
import { siteConfig } from "@/config/site";

describe("GrowMore EdTechnologies Migrated Catalog & Branding", () => {
  it("uses official GROWMORE EDTECHNOLOGIES branding and never forbidden names", () => {
    expect(siteConfig.name).toBe("GROWMORE EDTECHNOLOGIES");
    expect(siteConfig.tagline).toBe("GROW WITH GROWMORE");
    expect(siteConfig.contact.address).toBe(
      "Hustle tech park, HSR Layout, Bangaluru"
    );
    expect(siteConfig.contact.phone).toBe("7975391823");
    expect(siteConfig.contact.email).toBe(
      "admin.growmoretechnologies@gmail.com"
    );

    const serialized = JSON.stringify({
      siteConfig,
      DEFAULT_SERVICES,
      DEFAULT_INTERNSHIPS,
      DEFAULT_TRAINING_PROGRAMS,
      DEFAULT_PROJECTS,
      DEFAULT_JOBS,
      DEFAULT_BLOG_POSTS,
    });
    expect(serialized).not.toContain("360");
    expect(serialized).not.toContain("ANZEYL");
    expect(serialized).not.toContain("SkillBridge");
  });

  it("includes all 15 migrated services with unique slugs", () => {
    expect(DEFAULT_SERVICES).toHaveLength(15);
    const slugs = new Set(DEFAULT_SERVICES.map((s) => s.slug));
    expect(slugs.size).toBe(15);
  });

  it("includes all 11 internship/course tracks with original pricing", () => {
    expect(DEFAULT_INTERNSHIPS).toHaveLength(11);
    expect(DEFAULT_COURSES).toHaveLength(11);
    DEFAULT_INTERNSHIPS.forEach((track) => {
      expect(track.pricing_online).toBe(8000);
      expect(track.pricing_offline).toBe(15000);
      expect(track.duration).toBe("1 Month / 3 Months");
      expect(track.certificate_included).toBe(true);
      expect(track.cover_image).toMatch(/^\/images\/.+\.jpg$/);
    });
  });

  it("includes all 3 training programs, 8 projects, 5 career roles, and 3 blog posts", () => {
    expect(DEFAULT_TRAINING_PROGRAMS).toHaveLength(3);
    expect(DEFAULT_PROJECTS).toHaveLength(8);
    expect(DEFAULT_JOBS).toHaveLength(5);
    expect(DEFAULT_BLOG_POSTS).toHaveLength(3);
    expect(
      DEFAULT_BLOG_POSTS.some(
        (b) => b.title === "Why Firebase is Powerful for Startup MVPs"
      )
    ).toBe(true);
  });
});
