import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/ui/button";

export function NotFoundActions() {
  return (
    <Button
      size="lg"
      nativeButton={false}
      render={<Link href="/" />}
      className="group/btn mt-8 h-11 w-full gap-2 rounded-full px-6 font-mono text-sm sm:h-12 sm:w-auto sm:px-7"
    >
      <ArrowLeft
        className="size-4 transition-transform duration-200 group-hover/btn:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0"
        aria-hidden="true"
      />
      Retour à l&apos;accueil
    </Button>
  );
}
