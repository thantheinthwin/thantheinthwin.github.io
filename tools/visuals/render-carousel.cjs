const { chromium } = require("playwright");
(async () => {
  const dir = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto("file://" + dir + "/carousel.html", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const slides = await p.$$("section.slide");
  for (let i = 0; i < slides.length; i++) {
    await slides[i].screenshot({ path: `${dir}/slide-${String(i + 1).padStart(2, "0")}.png` });
  }
  await p.pdf({ path: `${dir}/${process.argv[3] || "carousel"}.pdf`, width: "1080px", height: "1350px", printBackground: true });
  console.log("fonts:", await p.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family).filter((v, i, a) => a.indexOf(v) === i).join(", ")));
  await b.close();
})();
