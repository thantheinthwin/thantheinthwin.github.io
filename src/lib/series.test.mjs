import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSeries, seriesNav, seriesSiblingSlugs, seriesSlots } from "./series.ts";

const part = (seriesPart, extra = {}) => ({
  series: "Securing Forged",
  seriesPart,
  seriesTotal: 3,
  ...extra,
});

test("reports the series name, part and total", () => {
  assert.deepEqual(buildSeries(part(2)), { name: "Securing Forged", part: 2, total: 3 });
});

test("trims the series name", () => {
  assert.equal(buildSeries(part(1, { series: "  Securing Forged " })).name, "Securing Forged");
});

test("renders no line for invalid series frontmatter", () => {
  const invalid = [
    { series: undefined },
    { series: "" },
    { series: "   " },
    { series: 42 },
    { seriesPart: undefined },
    { seriesTotal: undefined },
    { seriesPart: 0 },
    { seriesPart: 4 },
    { seriesPart: 1.5 },
    { seriesPart: "1" },
    { seriesTotal: 0 },
    { seriesTotal: "3" },
  ];
  for (const fields of invalid) {
    assert.equal(buildSeries(part(1, fields)), null, JSON.stringify(fields));
  }
  assert.equal(buildSeries({}), null);
});

const member = (slug, seriesPart, series = "Debugging", seriesTotal = 3) => ({
  slug,
  series,
  seriesPart,
  seriesTotal,
});
const debugging = (n) => ({ name: "Debugging", part: n, total: 3 });

test("lists every part, with a gap where a part isn't published", () => {
  const posts = [member("p1", 1), member("p3", 3), member("other", 2, "Coach", 2)];
  const slots = seriesSlots(debugging(1), posts);
  assert.deepEqual(
    slots.map((s) => [s.part, s.post?.slug ?? null]),
    [
      [1, "p1"],
      [2, null],
      [3, "p3"],
    ],
  );
});

test("the first post to claim a part keeps it", () => {
  const slots = seriesSlots(debugging(1), [member("a", 1), member("b", 1)]);
  assert.equal(slots[0].post.slug, "a");
});

test("a middle part has a previous and a next", () => {
  const posts = [member("p1", 1), member("p2", 2), member("p3", 3)];
  const nav = seriesNav(debugging(2), posts);
  assert.equal(nav.previous.slug, "p1");
  assert.equal(nav.next.slug, "p3");
  assert.equal(nav.nextComingSoon, false);
  assert.equal(nav.isLast, false);
});

test("the first part has no previous, and a missing next is coming soon", () => {
  const nav = seriesNav(debugging(1), [member("p1", 1)]);
  assert.equal(nav.previous, null);
  assert.equal(nav.next, null);
  assert.equal(nav.nextComingSoon, true);
});

test("the last part has no next and points back to the first", () => {
  const posts = [member("p1", 1), member("p2", 2), member("p3", 3)];
  const nav = seriesNav(debugging(3), posts);
  assert.equal(nav.isLast, true);
  assert.equal(nav.next, null);
  assert.equal(nav.nextComingSoon, false);
  assert.equal(nav.first.slug, "p1");
});

test("sibling slugs leave out the post itself and other series", () => {
  const posts = [member("p1", 1), member("p2", 2), member("other", 1, "Coach", 2)];
  assert.deepEqual(seriesSiblingSlugs(posts[0], posts), ["p2"]);
  assert.deepEqual(seriesSiblingSlugs({ slug: "solo" }, posts), []);
});
