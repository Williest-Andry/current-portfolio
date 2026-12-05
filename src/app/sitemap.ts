import type { MetadataRoute } from "next";
import { SITE } from "@/shared/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      priority: 1,
    },
  ];
}
