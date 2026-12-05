import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl",
        className,
      )}
      {...props}
    />
  );
}
