import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { toPostDate } from "./date";
import { TRANSLATION_LANGS, type Lang } from "./i18n";
import { linkedPostSlugs, rankRelatedPosts } from "./related";
import {
  buildSeries,
  seriesNav,
  seriesSiblingSlugs,
  type Series,
  type SeriesNav,
} from "./series";

const BLOG_DIR = path.join(process.cwd(), "content", "blogs");

export interface PostMeta {
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  tags: string[];
  excerpt: string;
  coverImage?: string;
  canonicalUrl?: string;
  draft: boolean;
  readingTimeMinutes: number;
  series?: string;
  seriesPart?: number;
  seriesTotal?: number;
  // one line about the next part, shown while that part isn't published
  seriesNextTeaser?: string;
}

export interface Post extends PostMeta {
  lang: Lang;
  content: string;
}

// Drafts render locally and on Vercel preview deployments, never in production.
const showDrafts =
  process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

function estimateReadingTime(content: string): number {
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

// Prefer the author-stated reading time (e.g. "5 min read") when present,
// since it reflects the platform's own estimate rather than a word-count guess.
function parseReadingTime(value: unknown, content: string): number {
  const match = typeof value === "string" ? value.match(/\d+/) : null;
  return match ? parseInt(match[0], 10) : estimateReadingTime(content);
}

function parsePost(slug: string): Post | null {
  const filePath = path.join(BLOG_DIR, slug, "index.mdx");
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    lang: "en",
    title: data.title ?? slug,
    subtitle: data.subtitle,
    date: toPostDate(data.date),
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? data.description ?? "",
    coverImage: data.coverImage,
    canonicalUrl: data.canonicalUrl,
    draft: data.draft ?? false,
    readingTimeMinutes: parseReadingTime(data.readingTime, content),
    // checked for type only; buildSeries decides whether they form a valid part
    series: typeof data.series === "string" ? data.series : undefined,
    seriesPart: typeof data.seriesPart === "number" ? data.seriesPart : undefined,
    seriesTotal: typeof data.seriesTotal === "number" ? data.seriesTotal : undefined,
    seriesNextTeaser: typeof data.seriesNextTeaser === "string" ? data.seriesNextTeaser : undefined,
    content,
  };
}

// X, LinkedIn, Facebook and Slack don't render SVG og:images, so an SVG cover
// is shared through the PNG of the same name next to it, when one exists.
// Without one, the post falls back to the site-wide opengraph-image.
export function getShareImage(post: PostMeta): string | undefined {
  const cover = post.coverImage;
  if (!cover || !cover.endsWith(".svg")) return cover;
  const png = cover.replace(/\.svg$/, ".png");
  return fs.existsSync(path.join(process.cwd(), "public", png)) ? png : undefined;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => parsePost(entry.name))
    .filter((post): post is Post => post !== null)
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Drops the MDX body, so post lists stay small when passed to client components.
export function toPostMeta(post: Post): PostMeta {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { content, lang, ...meta } = post;
  return meta;
}

export function getRecentPosts(limit: number): PostMeta[] {
  return getAllPosts().slice(0, limit).map(toPostMeta);
}

// Other posts ranked by shared tags, filled to `limit` with the newest,
// leaving out posts the body already links to. Ranks PostMeta copies, so no
// post `content` is ever returned.
export function getRelatedPosts(post: Post, limit = 3): PostMeta[] {
  const posts = getAllPosts().map(toPostMeta);
  // the series bar and Previous / Next already link the post's own series
  const exclude = [...linkedPostSlugs(post.content), ...seriesSiblingSlugs(post, posts)];
  return rankRelatedPosts(post, posts, limit, exclude);
}

// The series line for a post, or null when its series frontmatter is incomplete.
export function getPostSeries(post: PostMeta): Series | null {
  return buildSeries(post);
}

// The post's series with every part and its Previous / Next, or null when the
// post isn't part of a series. Only published parts count (drafts show only
// where drafts do).
export function getSeriesNav(post: PostMeta): { series: Series; nav: SeriesNav<PostMeta> } | null {
  const series = buildSeries(post);
  if (!series) return null;
  return { series, nav: seriesNav(series, getAllPosts().map(toPostMeta)) };
}

export function getPostBySlug(slug: string): Post | null {
  const post = parsePost(slug);
  if (!post) return null;
  if (post.draft && !showDrafts) return null;
  return post;
}

// The post in another language, from <lang>.mdx next to its index.mdx, or null
// when there is none to show. Its frontmatter needs only what changes (title,
// subtitle, description, coverImage) and its own draft flag; the rest comes
// from the original. Reading time does too: Burmese doesn't put spaces between
// words, so counting them says nothing.
export function getTranslation(slug: string, lang: Lang): Post | null {
  const original = getPostBySlug(slug);
  const filePath = path.join(BLOG_DIR, slug, `${lang}.mdx`);
  if (!original || lang === "en" || !fs.existsSync(filePath)) return null;

  const { data, content } = matter(fs.readFileSync(filePath, "utf-8"));
  const draft = data.draft ?? false;
  if (draft && !showDrafts) return null;

  return {
    ...original,
    lang,
    title: data.title ?? original.title,
    subtitle: data.subtitle ?? original.subtitle,
    excerpt: data.description ?? original.excerpt,
    coverImage: data.coverImage ?? original.coverImage,
    // the original's canonical URL is an English copy elsewhere
    canonicalUrl: undefined,
    draft,
    content,
  };
}

// Every language the post can be read in, English first.
export function getPostLangs(slug: string): Lang[] {
  return ["en", ...TRANSLATION_LANGS.filter((lang) => getTranslation(slug, lang) !== null)];
}
