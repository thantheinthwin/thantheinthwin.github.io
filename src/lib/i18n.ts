// Languages a post can be translated into. A translation is a <lang>.mdx file
// next to the post's index.mdx, served at /blogs/<slug>/<lang>. Only the post
// itself is translated; the page around it stays English. No "@/"
// imports, so node:test can load it (see i18n.test.mjs).

export type Lang = "en" | "my";

export const TRANSLATION_LANGS = ["my"] as const satisfies readonly Lang[];

export const LANG_NAMES: Record<Lang, string> = { en: "English", my: "မြန်မာ" };

// og:locale values, so shared links are labelled with the right language.
export const OG_LOCALES: Record<Lang, string> = { en: "en_US", my: "my_MM" };

export function isTranslationLang(value: string): value is (typeof TRANSLATION_LANGS)[number] {
  return (TRANSLATION_LANGS as readonly string[]).includes(value);
}

export function postPath(slug: string, lang: Lang): string {
  return lang === "en" ? `/blogs/${slug}` : `/blogs/${slug}/${lang}`;
}

// The hreflang map for a post: every version's URL, plus x-default for readers
// whose language has no version. Undefined when there is only one version.
export function postLanguages(slug: string, langs: Lang[], base = ""): Record<string, string> | undefined {
  if (langs.length < 2) return undefined;
  return {
    ...Object.fromEntries(langs.map((lang) => [lang, `${base}${postPath(slug, lang)}`])),
    "x-default": `${base}${postPath(slug, "en")}`,
  };
}
