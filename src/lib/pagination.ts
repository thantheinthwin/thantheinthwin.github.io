// Pure helpers for the paginated blog index. No runtime imports, so node:test
// can load this file directly (see pagination.test.mjs).

export const POSTS_PER_PAGE = 6;

export interface PageSlice {
  page: number;
  totalPages: number;
  start: number;
  end: number;
}

// How many pages a list of `total` items needs. An empty list still has one
// page, so /blogs always renders.
export function pageCount(total: number, perPage = POSTS_PER_PAGE): number {
  return Math.max(1, Math.ceil(total / perPage));
}

// The slice of items for `page` (1-based), or null when the page doesn't exist.
export function pageSlice(total: number, page: number, perPage = POSTS_PER_PAGE): PageSlice | null {
  const totalPages = pageCount(total, perPage);
  if (!Number.isInteger(page) || page < 1 || page > totalPages) return null;
  const start = (page - 1) * perPage;
  return { page, totalPages, start, end: Math.min(start + perPage, total) };
}

// Page 1 is the blog index itself; later pages are /blogs/N, beside the posts.
export function pageHref(page: number): string {
  return page <= 1 ? "/blogs" : `/blogs/${page}`;
}

// Parses a route segment like "2". Only plain positive integers count, so
// "02", "2.0" and "two" are not pages.
export function parsePage(segment: string): number | null {
  if (!/^[1-9]\d*$/.test(segment)) return null;
  return Number(segment);
}
