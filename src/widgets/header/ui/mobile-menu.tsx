"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SECTIONS } from "@/shared/config";
import { Container } from "@/shared/ui/container";

const MENU_ID = "mobile-menu";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen((value) => !value)}
        className="-mr-2 inline-flex h-10 items-center gap-2 px-2 font-mono text-sm text-foreground"
      >
        {open ? <X className="size-4" /> : <Menu className="size-4" />}
        {open ? "Fermer" : "Menu"}
      </button>

      {open && (
        <nav
          id={MENU_ID}
          aria-label="Navigation principale"
          className="absolute inset-x-0 top-full border-b border-border bg-background"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-mono text-sm text-foreground transition-colors hover:text-muted-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </div>
  );
}
