import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { BlogIndex, blogIndexMetadata } from "@/components/Blog/BlogIndex";
import { PostPage, postMetadata } from "@/components/Post/PostPage";
import { pageCount, pageSlice, parsePage } from "@/lib/pagination";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// /blogs/2, /blogs/3 … are pages of the blog index and share this route with
// posts, so a post slug may never be a plain number.
function indexPage(slug: string): number | null {
  const page = parsePage(slug);
  if (page === null || page < 2) return null;
  return pageSlice(getAllPosts().length, page) ? page : null;
}

export function generateStaticParams() {
  const posts = getAllPosts();
  const numeric = posts.find((post) => parsePage(post.slug) !== null);
  if (numeric) {
    throw new Error(
      `Post slug "${numeric.slug}" is a number, which /blogs/N uses for index pages. Rename its folder.`,
    );
  }
  const pages = Array.from({ length: pageCount(posts.length) - 1 }, (_, i) => String(i + 2));
  return [...posts.map((post) => ({ slug: post.slug })), ...pages.map((slug) => ({ slug }))];
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const page = indexPage(slug);
  if (page) return blogIndexMetadata(page);
  const post = getPostBySlug(slug);
  return post ? postMetadata(post) : {};
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const page = indexPage(slug);
  if (page) return <BlogIndex page={page} />;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return <PostPage post={post} />;
}
