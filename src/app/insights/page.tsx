import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { BlogCatalog } from "@/components/insights/BlogCatalog";
import { getPublishedBlogPosts } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Career, technology, cloud, and startup growth insights from GROWMORE EDTECHNOLOGIES.",
};

export default async function InsightsPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <PublicShell>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="cyan" className="mb-4">
            Blog &amp; Insights
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Career, technology, cloud, and startup growth insights.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
            Articles powered by Supabase for software career roadmaps, MVP
            engineering, and developer portfolio building.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogCatalog posts={posts} />
        </div>
      </section>
    </PublicShell>
  );
}
