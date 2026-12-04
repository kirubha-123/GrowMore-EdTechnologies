import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { ShareArticleButton } from "@/components/insights/BlogCatalog";
import { getBlogPostBySlug } from "@/lib/data/public-queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

async function InsightDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="bg-[var(--bg-surface)] py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" /> All Articles
        </Link>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Badge variant="blue">{post.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)]">
              <Clock className="h-3.5 w-3.5" />
              {post.read_time || "5 min"}
            </span>
          </div>
          <ShareArticleButton title={post.title} slug={post.slug} />
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm font-medium text-[var(--text-secondary)]">
          By {post.author_name}
        </p>
        <div className="mt-8 space-y-5 border-t border-[var(--border-color)] pt-8 text-base leading-relaxed whitespace-pre-line text-[var(--text-primary)]">
          {post.content}
        </div>
      </div>
    </article>
  );
}

export default function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl px-4 py-20 text-sm text-[var(--text-secondary)]">
            Loading article...
          </div>
        }
      >
        <InsightDetailContent params={params} />
      </Suspense>
    </PublicShell>
  );
}
