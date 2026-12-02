import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { HeroVisual } from "@/components/home/HeroVisual";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

describe("Core UI Components", () => {
  it("renders BrandLogo with official GROWMORE EDTECHNOLOGIES text and tagline", () => {
    render(<BrandLogo showTagline />);
    expect(screen.getByText(/^GROWMORE$/i)).toBeInTheDocument();
    expect(screen.getByText(/EDTECHNOLOGIES/i)).toBeInTheDocument();
    expect(screen.getByText(/GROW WITH GROWMORE/i)).toBeInTheDocument();
    expect(
      screen.getByAltText(/GROWMORE EDTECHNOLOGIES GM Logo/i)
    ).toBeInTheDocument();
  });

  it("switches active division in HeroVisual on click", () => {
    render(<HeroVisual />);
    const academyBtn = screen.getByRole("button", {
      name: /Academy/i,
    });
    fireEvent.click(academyBtn);
    expect(
      screen.getByText(/11 Internship Tracks, 3 Training Programs/i)
    ).toBeInTheDocument();
  });

  it("renders ContactEnquiryForm fields", () => {
    render(<ContactEnquiryForm defaultService="Web Development" />);
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Submit Enquiry/i })
    ).toBeInTheDocument();
  });
});
