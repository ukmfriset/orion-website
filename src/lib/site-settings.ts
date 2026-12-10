import { cache } from "react";
import { client } from "@/sanity/lib/client";

export const getSiteSettings = cache(async () => {
  return client.fetch<{
    version?: string;
    taglineLine1?: string;
    taglineLine2?: string;
    copyrightYear?: string;
  } | null>(`*[_type == "siteSettings"][0]{
    version, taglineLine1, taglineLine2, copyrightYear
  }`);
});
