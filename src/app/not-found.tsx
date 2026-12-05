import type { Metadata } from "next";
import { NotFound } from "@/widgets/not-found";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFoundPage() {
  return <NotFound />;
}
