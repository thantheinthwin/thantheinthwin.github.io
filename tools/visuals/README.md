# Visuals

Scripts that draw the blog diagrams, post covers and LinkedIn carousels. They aren't part of the site build.

## Use

```bash
cd tools/visuals && npm i
node post-measure-before-you-animate.mjs ../../public/blog/measure-before-you-animate
node render-png.cjs <folder>            # every .svg in the folder -> .png (covers need a cover.png too)
node carousel-web-search.mjs <out> && node render-carousel.cjs <out>   # 1080x1350 PNGs + PDF
```

Rendering needs Playwright. `post-web-search.mjs` writes both parts' images into one folder, with the covers as `cover-1` and `cover-2`; copy each to its post.

| File | Draws |
|---|---|
| `lib-d.mjs` | `D`, the SVG helper (card, pill, arrow, rect, text, icon), and `C`, the palette |
| `post-measure-before-you-animate.mjs` | bars, CPU chart, suspects, memory, frame gap, animated layer stack, cover |
| `post-web-search.mjs` | journey, page check, guard, endpoints, fetch loop, page text, two covers |
| `carousel-web-search.mjs` | the scrapbook LinkedIn carousel |

## Style

**Diagrams and covers**
- Dark background with a dot grid, thin borders, indigo accent. Green is good, red is bad, amber is in between. No teal.
- Phosphor regular icons, with the licence comment kept in each SVG.
- Covers: a two-line title, then one panel of small boxes with concrete, technical content.
- Room to breathe. Check every image at phone width.
- Animation is CSS inside the SVG, so it plays in an `<img>`. Always add a `prefers-reduced-motion` rule.
- The site shows an image's alt text as its caption, so keep it to one short line.

**LinkedIn carousels**
- Four slides that tell a story; the detail stays in the post.
- Scrapbook look: torn indigo band, drawn objects rather than boxes, tape, handwritten notes, and stickers with a thick white edge.

**Writing**
- Tell the story for people who have never seen the product. No internal names, ticket numbers or file paths.
- Every number comes from a real measurement. Say plainly what wasn't measured.
- Around 6 to 9 minutes to read. Split anything much longer.
