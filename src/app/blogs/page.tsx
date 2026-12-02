import { BlogIndex, blogIndexMetadata } from "@/components/Blog/BlogIndex";

// Page 1 of the blog index. Later pages live under /blogs/page/N.
export const metadata = blogIndexMetadata(1);

export default function BlogIndexPage() {
  return <BlogIndex page={1} />;
}
