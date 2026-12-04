import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Footer } from "@/components/layout/Footer";

function mockMatchMedia(prefersDark: boolean) {
  const listeners = new Set<(ev: MediaQueryListEvent) => void>();
  let matches = prefersDark;

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      get matches() {
        return query === "(prefers-color-scheme: dark)" ? matches : false;
      },
      media: query,
      onchange: null,
      addEventListener: (_event: string, cb: (ev: MediaQueryListEvent) => void) => {
        listeners.add(cb);
      },
      removeEventListener: (_event: string, cb: (ev: MediaQueryListEvent) => void) => {
        listeners.delete(cb);
      },
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  return {
    setPrefersDark(nextDark: boolean) {
      matches = nextDark;
      listeners.forEach((cb) =>
        cb({ matches: nextDark } as MediaQueryListEvent)
      );
    },
  };
}

describe("Theme system & Footer contact details", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "";
  });

  it("switches between Light, Dark, and System themes and persists preference", () => {
    const media = mockMatchMedia(false);

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const trigger = screen.getByRole("button", { name: /change theme/i });

    // Switch to Dark mode
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("menuitemradio", { name: /dark/i }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("growmore-theme")).toBe("dark");

    // Switch to Light mode
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("menuitemradio", { name: /light/i }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(window.localStorage.getItem("growmore-theme")).toBe("light");

    // Switch to System mode and simulate OS dark preference change
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("menuitemradio", { name: /system/i }));
    expect(window.localStorage.getItem("growmore-theme")).toBe("system");
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    media.setPrefersDark(true);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("closes the theme menu on Escape key press", () => {
    mockMatchMedia(false);

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const trigger = screen.getByRole("button", { name: /change theme/i });
    fireEvent.click(trigger);
    expect(screen.getByRole("menu", { name: /theme options/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(
      screen.queryByRole("menu", { name: /theme options/i })
    ).not.toBeInTheDocument();
  });

  it("renders updated official email mailto link, HSR Layout address, and safe Google Maps link in Footer", () => {
    mockMatchMedia(false);
    render(<Footer />);

    const emailLink = screen.getByRole("link", {
      name: /hr\.growmoreedtechnologies@gmail\.com/i,
    });
    expect(emailLink).toHaveAttribute(
      "href",
      "mailto:hr.growmoreedtechnologies@gmail.com"
    );

    const addressLink = screen.getByRole("link", {
      name: /L-194, Venkatapura, Santhosapuram, Sector 6, HSR Layout, Bengaluru, Karnataka 560102/i,
    });
    expect(addressLink).toHaveAttribute(
      "href",
      "https://maps.app.goo.gl/nQostTJ6knX8ZnMS6?g_st=iw"
    );
    expect(addressLink).toHaveAttribute("target", "_blank");
    expect(addressLink).toHaveAttribute("rel", "noopener noreferrer");

    const viewMapsLink = screen.getByRole("link", {
      name: /View on Google Maps/i,
    });
    expect(viewMapsLink).toHaveAttribute(
      "href",
      "https://maps.app.goo.gl/nQostTJ6knX8ZnMS6?g_st=iw"
    );
    expect(viewMapsLink).toHaveAttribute("target", "_blank");
    expect(viewMapsLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
