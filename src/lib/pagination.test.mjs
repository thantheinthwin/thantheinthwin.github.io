import { test } from "node:test";
import assert from "node:assert/strict";
import { pageCount, pageHref, pageSlice, parsePage } from "./pagination.ts";

test("counts pages, with at least one for an empty list", () => {
  assert.equal(pageCount(0, 6), 1);
  assert.equal(pageCount(6, 6), 1);
  assert.equal(pageCount(7, 6), 2);
  assert.equal(pageCount(15, 6), 3);
});

test("slices each page, the last one short", () => {
  assert.deepEqual(pageSlice(15, 1, 6), { page: 1, totalPages: 3, start: 0, end: 6 });
  assert.deepEqual(pageSlice(15, 2, 6), { page: 2, totalPages: 3, start: 6, end: 12 });
  assert.deepEqual(pageSlice(15, 3, 6), { page: 3, totalPages: 3, start: 12, end: 15 });
});

test("an empty list still has page 1", () => {
  assert.deepEqual(pageSlice(0, 1, 6), { page: 1, totalPages: 1, start: 0, end: 0 });
});

test("pages outside the range don't exist", () => {
  for (const page of [0, -1, 4, 1.5, NaN]) {
    assert.equal(pageSlice(15, page, 6), null, `page ${page}`);
  }
});

test("page 1 is the blog index itself", () => {
  assert.equal(pageHref(1), "/blogs");
  assert.equal(pageHref(2), "/blogs/page/2");
});

test("parses only plain positive integers", () => {
  assert.equal(parsePage("2"), 2);
  assert.equal(parsePage("12"), 12);
  for (const segment of ["0", "02", "2.0", "-1", "two", ""]) {
    assert.equal(parsePage(segment), null, `segment "${segment}"`);
  }
});
