import { BlogIndex, blogIndexMetadata } from "@/components/Blog/BlogIndex";

// Page 1 of the blog index. Later pages are /blogs/N (see blogs/[slug]).
export const metadata = blogIndexMetadata(1);

export default function BlogIndexPage() {
  return <BlogIndex page={1} />;
}
