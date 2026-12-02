import { notFound } from "next/navigation";
import { BlogIndex, blogIndexMetadata } from "@/components/Blog/BlogIndex";
import { getAllPosts } from "@/lib/blog";
import { pageCount, pageSlice, parsePage } from "@/lib/pagination";

interface PageProps {
  params: Promise<{ page: string }>;
}

// Pages 2 and up are built ahead of time; page 1 is /blogs itself, and any
// other segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  const total = pageCount(getAllPosts().length);
  return Array.from({ length: total - 1 }, (_, i) => ({ page: String(i + 2) }));
}

function resolvePage(segment: string): number | null {
  const page = parsePage(segment);
  if (page === null || page < 2) return null;
  return pageSlice(getAllPosts().length, page) ? page : null;
}

export async function generateMetadata({ params }: PageProps) {
  const page = resolvePage((await params).page);
  return page ? blogIndexMetadata(page) : {};
}

export default async function BlogIndexPageN({ params }: PageProps) {
  const page = resolvePage((await params).page);
  if (!page) notFound();
  return <BlogIndex page={page} />;
}
