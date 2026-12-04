import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "blue" | "cyan" | "navy" | "success" | "warning" | "danger";
  className?: string;
}

const badgeVariants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:
    "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
  blue: "bg-[#1677FF]/10 text-[#1677FF] border-[#1677FF]/20 dark:bg-[#1677FF]/20 dark:text-[#60A5FA] dark:border-[#1677FF]/35",
  cyan: "bg-[#32C5D2]/12 text-[#0E7490] border-[#32C5D2]/30 dark:bg-[#32C5D2]/15 dark:text-[#32C5D2] dark:border-[#32C5D2]/35",
  navy: "bg-[#101827] text-white border-[#101827] dark:bg-[#1E293B] dark:border-slate-700",
  success:
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  warning:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  danger:
    "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium tracking-wide",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
