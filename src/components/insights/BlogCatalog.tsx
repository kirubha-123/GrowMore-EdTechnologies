"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import type { BlogPost } from "@/types/database";
import { cn } from "@/lib/utils/cn";

export function ShareArticleButton({
  title,
  slug,
}: {
  title: string;
  slug: string;
}) {
  async function handleShare() {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/insights/${slug}`
        : `/insights/${slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success("Article link copied to clipboard.");
    } catch {
      toast.info("Share link: " + url);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Share ${title}`}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[#1677FF]/40 hover:text-[#1677FF] cursor-pointer"
    >
      <Share2 className="h-3.5 w-3.5" />
      Share
    </button>
  );
}

export function BlogCatalog({ posts }: { posts: BlogPost[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat = category === "All" || post.category === category;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [posts, search, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="h-11 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#1677FF] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                category === cat
                  ? "border-[#1677FF] bg-[#1677FF] text-white"
                  : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#1677FF]/40"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-10 text-center text-sm text-[var(--text-secondary)]">
          No articles match your search.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <div
              key={post.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-all hover:border-[#1677FF]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Badge variant="blue">{post.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)]">
                    <Clock className="h-3.5 w-3.5" />
                    {post.read_time || "5 min"}
                  </span>
                </div>
                <Link href={`/insights/${post.slug}`}>
                  <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)] hover:text-[#1677FF]">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-color)] pt-4">
                <ShareArticleButton title={post.title} slug={post.slug} />
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1677FF]"
                >
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
