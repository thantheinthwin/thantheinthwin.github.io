import { notFound } from "next/navigation";
import { getAllPosts, getPostLangs, getTranslation } from "@/lib/blog";
import { PostPage, postMetadata } from "@/components/Post/PostPage";
import { isTranslationLang } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ slug: string; lang: string }>;
}

// Only the translations that exist; any other /blogs/<slug>/<x> is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().flatMap((post) =>
    getPostLangs(post.slug)
      .filter((lang) => lang !== "en")
      .map((lang) => ({ slug: post.slug, lang })),
  );
}

async function findTranslation(params: PageProps["params"]) {
  const { slug, lang } = await params;
  return isTranslationLang(lang) ? getTranslation(slug, lang) : null;
}

export async function generateMetadata({ params }: PageProps) {
  const post = await findTranslation(params);
  return post ? postMetadata(post) : {};
}

export default async function TranslatedPostPage({ params }: PageProps) {
  const post = await findTranslation(params);
  if (!post) notFound();
  return <PostPage post={post} />;
}
