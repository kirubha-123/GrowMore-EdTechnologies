import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AdminModuleManager } from "@/components/dashboard/AdminModuleManager";
import { ADMIN_MODULE_CONFIGS } from "@/components/dashboard/AdminModuleConfigs";

describe("AdminModuleManager Integration", () => {
  const sampleRecords = Array.from({ length: 10 }, (_, idx) => ({
    id: `11111111-1111-4111-8111-11111111110${idx}`,
    title: `Service Item ${idx + 1}`,
    slug: `service-item-${idx + 1}`,
    division: idx % 2 === 0 ? "technologies" : "digital",
    is_published: true,
  }));

  it("supports search, filtering, pagination, and create modal", () => {
    render(
      <AdminModuleManager
        config={ADMIN_MODULE_CONFIGS.services}
        records={sampleRecords}
        onRefresh={vi.fn()}
      />
    );

    // Pagination renders page 1 of 2 (pageSize = 8)
    expect(screen.getByText(/Page 1 of 2/i)).toBeInTheDocument();
    expect(screen.getByText("Service Item 1")).toBeInTheDocument();
    expect(screen.queryByText("Service Item 9")).not.toBeInTheDocument();

    // Search filters records
    const searchInput = screen.getByPlaceholderText(/Search services/i);
    fireEvent.change(searchInput, { target: { value: "Service Item 10" } });
    expect(screen.getByText("Service Item 10")).toBeInTheDocument();
    expect(screen.queryByText("Service Item 1")).not.toBeInTheDocument();

    // Clear search and open create modal
    fireEvent.change(searchInput, { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: /Add New/i }));
    expect(
      screen.getByText(/Create Services Management/i)
    ).toBeInTheDocument();
  });
});
