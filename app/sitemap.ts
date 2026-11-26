import type { MetadataRoute } from "next";
import { projects } from "./data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/projects",
    "/projects/archive",
    "/research",
    "/about",
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ].map((path) => ({ url: `https://shoaibssm.me${path}` }));
}
