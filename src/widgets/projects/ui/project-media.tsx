"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib/utils";

type ProjectMediaProps = {
  src: string;
  alt: string;
  initials: string;
  sizes: string;
  className?: string;
};

export function ProjectMedia({
  src,
  alt,
  initials,
  sizes,
  className,
}: ProjectMediaProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-xl bg-muted shadow-md ring-1 ring-border",
        className,
      )}
    >
      {failed ? (
        <div
          aria-hidden="true"
          className="flex size-full items-center justify-center font-mono text-4xl font-semibold text-muted-foreground"
        >
          {initials}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
