import { MetadataRoute } from "next";
import { getAllPosts, getPostLangs } from "@/lib/blog";
import { postLanguages, postPath } from "@/lib/i18n";
import { getAllProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://thantheinthwin.vercel.app";

  const posts = getAllPosts().flatMap((post) => {
    const langs = getPostLangs(post.slug);
    const languages = postLanguages(post.slug, langs, baseUrl);
    return langs.map((lang) => ({
      url: `${baseUrl}${postPath(post.slug, lang)}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
      ...(languages && { alternates: { languages } }),
    }));
  });

  const projects = getAllProjects().map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...projects,
    ...posts,
  ];
}
