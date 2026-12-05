import { ArrowLeft } from "lucide-react";
import { SheetClose } from "@/shared/ui/sheet";

export function ProjectDetailHeader() {
  return (
    <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-8">
      <SheetClose
        aria-label="Retour aux projets"
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
      </SheetClose>

      <SheetClose className="cursor-pointer text-sm font-bold text-foreground transition-colors hover:text-muted-foreground">
        Retour aux projets
      </SheetClose>
    </div>
  );
}
