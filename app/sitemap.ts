import type { MetadataRoute } from "next";
import { publishedProjects } from "../utils/projects";
import { siteUrl } from "../utils/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...publishedProjects.map((project) => ({
      url: `${siteUrl}/projects/${project.id}`,
    })),
  ];
}
