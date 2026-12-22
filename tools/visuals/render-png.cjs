const { chromium } = require("playwright");
const fs = require("fs");
(async () => {
  const dir = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".svg"))) {
    const svg = fs.readFileSync(dir + "/" + f, "utf8");
    const w = +svg.match(/width="(\d+)"/)[1], h = +svg.match(/height="(\d+)"/)[1];
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<style>body{margin:0;background:#000}</style>${svg}`);
    await p.screenshot({ path: dir + "/" + f.replace(".svg", ".png") });
  }
  await b.close();
})();
