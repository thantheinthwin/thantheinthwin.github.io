// Pure helper for the series line under a post's date ("Part 1 of 3 ·
// Securing Forged"). No runtime imports, so node:test can load this file
// directly (see series.test.mjs).

export interface SeriesFields {
  series?: unknown;
  seriesPart?: unknown;
  seriesTotal?: unknown;
}

export interface Series {
  name: string;
  part: number;
  total: number;
}

function isPartNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1;
}

// The post's place in its series. Returns null unless the post has a series
// name and a part between 1 and its total, so bad frontmatter renders no line.
export function buildSeries({ series, seriesPart, seriesTotal }: SeriesFields): Series | null {
  if (typeof series !== "string" || series.trim() === "") return null;
  if (!isPartNumber(seriesPart) || !isPartNumber(seriesTotal)) return null;
  if (seriesPart > seriesTotal) return null;
  return { name: series.trim(), part: seriesPart, total: seriesTotal };
}

export interface SeriesMember extends SeriesFields {
  slug: string;
}

export interface SeriesSlot<T> {
  part: number;
  // null when that part isn't published (a draft, or not written yet)
  post: T | null;
}

export interface SeriesNav<T> {
  slots: SeriesSlot<T>[];
  previous: T | null;
  next: T | null;
  // the next part exists in the series but isn't published yet
  nextComingSoon: boolean;
  isLast: boolean;
  first: T | null;
}

// Every part 1..total of `series`, each with the published post that claims
// it, or null. Posts match on the series name; if two claim the same part,
// the first in `posts` wins.
export function seriesSlots<T extends SeriesMember>(series: Series, posts: readonly T[]): SeriesSlot<T>[] {
  const byPart = new Map<number, T>();
  for (const post of posts) {
    const own = buildSeries(post);
    if (!own || own.name !== series.name || byPart.has(own.part)) continue;
    byPart.set(own.part, post);
  }
  return Array.from({ length: series.total }, (_, i) => ({
    part: i + 1,
    post: byPart.get(i + 1) ?? null,
  }));
}

// Where the reader can go from `series.part`: the parts list, the published
// previous and next parts, and whether the next one is still to come.
export function seriesNav<T extends SeriesMember>(series: Series, posts: readonly T[]): SeriesNav<T> {
  const slots = seriesSlots(series, posts);
  const at = (part: number) => slots[part - 1]?.post ?? null;
  const isLast = series.part === series.total;
  const next = isLast ? null : at(series.part + 1);
  return {
    slots,
    previous: series.part > 1 ? at(series.part - 1) : null,
    next,
    nextComingSoon: !isLast && next === null,
    isLast,
    first: at(1),
  };
}

// Slugs of the other published parts, so "Keep reading" doesn't repeat them.
export function seriesSiblingSlugs<T extends SeriesMember>(post: T, posts: readonly T[]): string[] {
  const series = buildSeries(post);
  if (!series) return [];
  return seriesSlots(series, posts)
    .map((slot) => slot.post?.slug)
    .filter((slug): slug is string => slug !== undefined && slug !== post.slug);
}
