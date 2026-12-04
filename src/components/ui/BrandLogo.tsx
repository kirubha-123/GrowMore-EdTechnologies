import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  dark?: boolean;
  className?: string;
  showTagline?: boolean;
  variant?: "compact" | "full";
}

/**
 * Official GROWMORE EDTECHNOLOGIES brand mark and wordmark using the official GM logo asset.
 */
export function BrandLogo({
  dark = false,
  className,
  showTagline = false,
  variant = "compact",
}: BrandLogoProps) {
  if (variant === "full") {
    return (
      <Link
        href="/"
        className={cn("inline-flex items-center group", className)}
        aria-label="GROWMORE EDTECHNOLOGIES Home"
      >
        <div className="overflow-hidden rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200 dark:ring-white/15">
          <Image
            src="/images/growmore-logo.webp"
            alt="GROWMORE EDTECHNOLOGIES - GROW WITH GROWMORE"
            width={160}
            height={160}
            className="h-24 w-24 object-contain"
            priority
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 group", className)}
      aria-label="GROWMORE EDTECHNOLOGIES Home"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 ring-1 ring-slate-200/80 transition-transform duration-200 group-hover:scale-[1.03] dark:ring-white/20">
        <Image
          src="/images/growmore-mark.webp"
          alt="GROWMORE EDTECHNOLOGIES GM Logo"
          width={40}
          height={40}
          className="h-full w-full object-contain"
          priority
        />
      </div>
      <div className="flex flex-col">
        <span
          className={cn(
            "font-heading text-sm font-extrabold tracking-wider sm:text-base",
            dark ? "text-white" : "text-[var(--text-primary)]"
          )}
        >
          GROWMORE{" "}
          <span className="font-semibold text-[#168FE5]">EDTECHNOLOGIES</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "text-[10px] font-semibold tracking-widest uppercase",
              dark ? "text-slate-400" : "text-[var(--text-secondary)]"
            )}
          >
            GROW WITH GROWMORE
          </span>
        )}
      </div>
    </Link>
  );
}
