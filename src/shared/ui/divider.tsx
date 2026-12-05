import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";

export function Divider({ className, ...props }: ComponentProps<"hr">) {
  return (
    <hr
      className={cn("border-0 border-t border-border", className)}
      {...props}
    />
  );
}
