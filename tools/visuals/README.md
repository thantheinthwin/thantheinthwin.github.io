# Visuals

Scripts that draw the blog diagrams, post covers and LinkedIn carousels. They aren't part of the site build.

## Use

```bash
cd tools/visuals && npm i
node post-measure-before-you-animate.mjs ../../public/blog/measure-before-you-animate
node render-png.cjs <folder>            # every .svg in the folder -> .png (covers need a cover.png too)
node carousel-web-search.mjs <out> && node render-carousel.cjs <out> <pdf-name>   # 1080x1350 PNGs + PDF; <out> must be an absolute path
```

Rendering needs Playwright. `post-web-search.mjs` writes both parts' images into one folder, with the covers as `cover-1` and `cover-2`; copy each to its post.

| File | Draws |
|---|---|
| `lib-d.mjs` | `D`, the SVG helper (card, pill, arrow, rect, text, icon), and `C`, the palette |
| `lib-iso.mjs` | the isometric kit in the ISO-GLOW look: `iso()` (box, plate, TOP/FRONT/SIDE planes), title, before/after table, licence comments |
| `post-measure-before-you-animate.mjs` | phones (blur, animation gap), timers (results), key board (suspects), towers (CPU), server racks (memory), layer stack, cover |
| `post-web-search.mjs` | journey, page check, guard, endpoints, fetch loop, page text, two covers |
| `lib-carousel.mjs` | the scrapbook kit: phone, tape, stickers, handwritten notes, and the 1080x1350 page |
| `carousel-web-search.mjs` | LinkedIn carousel for the web search series |
| `carousel-measure.mjs` | LinkedIn carousel for "Measure Before You Animate": stopwatches, gauges, crossed-out suspects |

## Style

**Diagrams and covers**
- Dark background with a dot grid, thin borders, indigo accent. Green is good, red is bad, amber is in between. No teal.
- Phosphor regular icons, with the licence comment kept in each SVG.
- Covers: a two-line title, then one panel of small boxes with concrete, technical content.
- Room to breathe. Check every image at phone width.
- Isometric pictures: dark hairline objects where only the live parts are coloured. Show the thing itself (a phone stuttering), not a code the reader has to learn first (windows that stand for frames).
- Generic labels ("Screen 1"), never the app's own tab names.
- No blur filters; fake a glow with stacked outlines. Keep the ISO-GLOW licence comment when its projection is used.
- Animation is CSS inside the SVG, so it plays in an `<img>`. Always add a `prefers-reduced-motion` rule.
- The site shows an image's alt text as its caption, so keep it to one short line.

**LinkedIn carousels**
- Four slides that tell a story; the detail stays in the post.
- Scrapbook look: torn indigo band, drawn objects rather than boxes, tape, handwritten notes, and stickers with a thick white edge.

**Writing**
- Tell the story for people who have never seen the product. No internal names, ticket numbers or file paths.
- Every number comes from a real measurement. Say plainly what wasn't measured.
- Around 6 to 9 minutes to read. Split anything much longer.
