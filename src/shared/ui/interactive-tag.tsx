import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";
import { Tag } from "./tag";

export function InteractiveTag({
  className,
  ...props
}: ComponentProps<typeof Tag>) {
  return (
    <Tag
      className={cn(
        "cursor-default text-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}
