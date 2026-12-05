import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";

export function Tag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground",
        className,
      )}
      {...props}
    />
  );
}
