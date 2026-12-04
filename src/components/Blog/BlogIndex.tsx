import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NameTrail } from "@/components/NameTrail";
import { getAllPosts } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";
import { pageHref, pageSlice } from "@/lib/pagination";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "Articles by Thant Hein Thwin on building software with AI agents, API design and security, Go, Next.js, and lessons from shipping a fitness app.";

// Each page of the index sets its own canonical and share tags; without them
// it inherits the root layout's, which name the home page.
export function blogIndexMetadata(page: number): Metadata {
  const url = pageHref(page);
  const title = page > 1 ? `Blog · Page ${page}` : "Blog";
  const shareTitle = `${title} · Thant Hein Thwin`;
  return {
    title,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: "Thant Hein Thwin Portfolio",
      title: shareTitle,
      description: DESCRIPTION,
      // defining openGraph/twitter here drops the inherited site-wide images,
      // so name them explicitly
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: DESCRIPTION,
      images: ["/twitter-image"],
    },
  };
}

// The 44px-tall hit area matches the other small links on the site.
const navLink =
  "flex min-h-11 min-w-11 items-center justify-center gap-1 rounded px-2 text-xs transition-colors hover:text-foreground";

function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Blog pages" className="mt-8 flex items-center justify-between border-t pt-4">
      {page > 1 ? (
        <Link href={pageHref(page - 1)} rel="prev" className={cn(navLink, "text-muted-foreground")}>
          <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.5} />
          Newer
        </Link>
      ) : (
        <span aria-hidden="true" className="min-w-11" />
      )}

      <ol className="flex items-center gap-1">
        {pages.map((n) => (
          <li key={n}>
            {n === page ? (
              <span
                aria-current="page"
                className={cn(navLink, "border font-mono text-foreground")}
              >
                <span className="sr-only">Page </span>
                {n}
              </span>
            ) : (
              <Link href={pageHref(n)} className={cn(navLink, "font-mono text-muted-foreground")}>
                <span className="sr-only">Page </span>
                {n}
              </Link>
            )}
          </li>
        ))}
      </ol>

      {page < totalPages ? (
        <Link href={pageHref(page + 1)} rel="next" className={cn(navLink, "text-muted-foreground")}>
          Older
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
        </Link>
      ) : (
        <span aria-hidden="true" className="min-w-11" />
      )}
    </nav>
  );
}

// One page of the blog index. The caller has already checked the page exists.
export function BlogIndex({ page }: { page: number }) {
  const all = getAllPosts();
  const slice = pageSlice(all.length, page) ?? pageSlice(all.length, 1)!;
  const posts = all.slice(slice.start, slice.end);

  return (
    <main className="flex justify-center p-8 3xl:p-12 fade-in">
      <div className="w-full max-w-xl py-4">
        <NameTrail
          section={{ label: "Blog", href: "/blogs", current: page === 1 }}
          className="mb-6"
        />

        <div className="mb-8 grid gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Blog</h1>
          {slice.totalPages > 1 && (
            <p className="text-xs text-muted-foreground">
              Page {slice.page} of {slice.totalPages} · {all.length} posts
            </p>
          )}
        </div>

        <div className="grid gap-6">
          {posts.length === 0 && <p className="text-muted-foreground">No posts yet.</p>}
          {posts.map((post) => (
            <article key={post.slug} className="group grid gap-2 border-b pb-6 last:border-b-0">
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

        <Pagination page={slice.page} totalPages={slice.totalPages} />
      </div>
    </main>
  );
}
