import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.orchharesort.com";
  const routes = [
    "",
    "/about",
    "/rooms",
    "/dining",
    "/spa",
    "/weddings",
    "/experiences",
    "/gallery",
    "/contact",
    "/book",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
