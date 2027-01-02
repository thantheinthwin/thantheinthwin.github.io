import { test } from "node:test";
import assert from "node:assert/strict";
import { isTranslationLang, postLanguages, postPath } from "./i18n.ts";

test("English keeps the plain post URL, a translation adds its language", () => {
  assert.equal(postPath("a-post", "en"), "/blogs/a-post");
  assert.equal(postPath("a-post", "my"), "/blogs/a-post/my");
});

test("only translation languages are accepted in the URL", () => {
  assert.equal(isTranslationLang("my"), true);
  assert.equal(isTranslationLang("en"), false);
  assert.equal(isTranslationLang("fr"), false);
});

test("hreflang lists every version and falls back to English", () => {
  assert.deepEqual(postLanguages("a-post", ["en", "my"], "https://x.dev"), {
    en: "https://x.dev/blogs/a-post",
    my: "https://x.dev/blogs/a-post/my",
    "x-default": "https://x.dev/blogs/a-post",
  });
  assert.equal(postLanguages("a-post", ["en"]), undefined);
});
