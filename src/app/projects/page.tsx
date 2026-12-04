import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";
import { getPublishedProjects } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A portfolio of real-world software systems and industry projects across AI, Healthcare, Education, ERP, CRM, Inventory, Finance, Mobile Apps, and Web Apps.",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <PublicShell>
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="blue" className="mb-4">
            Projects Portfolio
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            A portfolio of real-world software systems and industry projects.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[var(--text-secondary)]">
            We craft AI, healthcare, education, ERP, CRM, inventory, finance,
            mobile app, and web app solutions with premium UX and practical
            business logic.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsCatalog projects={projects} />
        </div>
      </section>
    </PublicShell>
  );
}
