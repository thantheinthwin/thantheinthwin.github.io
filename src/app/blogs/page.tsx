import type { Metadata } from "next";
import Link from "next/link";
import { NameTrail } from "@/components/NameTrail";
import { getAllPosts } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";

const description =
  "Articles by Thant Hein Thwin on building software with AI agents, API design and security, Go, Next.js, and lessons from shipping a fitness app.";

// The blog index sets its own canonical and share tags; without them it
// inherits the root layout's, which name the home page.
export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blogs" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/blogs",
    siteName: "Thant Hein Thwin Portfolio",
    title: "Blog · Thant Hein Thwin",
    description,
    // defining openGraph/twitter here drops the inherited site-wide images,
    // so name them explicitly
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog · Thant Hein Thwin",
    description,
    images: ["/twitter-image"],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <main className="flex justify-center p-8 3xl:p-12 fade-in">
      <div className="w-full max-w-xl py-4">
        <NameTrail
          section={{ label: "Blog", href: "/blogs", current: true }}
          className="mb-6"
        />

        <h1 className="mb-8 text-2xl font-semibold tracking-tight">Blog</h1>

        <div className="grid gap-6">
          {posts.length === 0 && (
            <p className="text-muted-foreground">No posts yet.</p>
          )}
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group grid gap-2 border-b pb-6 last:border-b-0"
            >
              <time dateTime={post.date} className="text-xs text-muted-foreground">
                {formatPostDate(post.date)}
                {" · "}
                {post.readingTimeMinutes} min read
              </time>
              <h2 className="group-hover:text-primary transition-colors">
                <Link href={`/blogs/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              {post.subtitle && (
                <p className="text-xs italic text-muted-foreground">{post.subtitle}</p>
              )}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-foreground/60 bg-muted-foreground/20 rounded px-2 py-1"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs leading-relaxed text-foreground/80 line-clamp-2">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
