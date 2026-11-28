import type { MetadataRoute } from "next";
import { isPrivacyPolicyVisible } from "@/lib/privacy-flag";
import { getSiteUrl } from "@/lib/site";

// One-page site for now; add routes here as the milestone-4 pages land.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];

  // Only list the policy while its flag is on, so the sitemap never points at a 404.
  if (await isPrivacyPolicyVisible()) {
    entries.push({ url: `${siteUrl}/politica-de-privacidade`, changeFrequency: "yearly", priority: 0.3 });
  }

  return entries;
}
