const assert = require("node:assert/strict"), fs = require("node:fs"),
  path = require("node:path"), http = require("node:http"),
  { chromium } = require("playwright");
const root = path.resolve(__dirname, "../site"), prefix = "/planet-measure-atlas/",
  known = new Set(fs.readdirSync(root, {
    recursive: true
  }).filter(f => fs.statSync(path.join(root, f)).isFile())), mime = {
  ".html": "text/html", ".mjs": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain"
};
const server = http.createServer((req, res) => {
  let u = new URL(req.url, "http://localhost"),
    file = u.pathname === prefix ? "index.html" : u.pathname.startsWith(prefix)
      ? u.pathname.slice(prefix.length) : "";
  let ok = known.has(file);
  if (!ok) file = "404.html";
  res.writeHead(ok ? 200: 404, {
    "Content-Type": mime [path.extname(file)] || "text/plain"
  });
  res.end(fs.readFileSync(path.join(root, file)));
});
async function run(browser, url, width, motion) {
  const context = await browser.newContext({
    viewport: {
      width, height: 900
    }, hasTouch: width <= 390, reducedMotion: motion
  }), page = await context.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  assert.equal((await page.goto(url)).status(), 200);
  const read = id => page.locator("#" + id).textContent(),
    attr = async (id, key) => Number(await page.locator("#" + id).getAttribute(key)),
    near = (v, w) => assert.ok(Math.abs(v - w) < 1e-7);
  await page.waitForFunction(() => document.getElementById("rows").children.length === 8);
  assert.equal(await read("pair"), "Earth / Jupiter");
  assert.equal(await read("dr"), "11.209");
  assert.equal(await read("pr"), "11.859");
  assert.equal(await read("ea"), "1.000");
  near(await attr("circleA", "r"), 100 * 12756 / 142984);
  assert.equal(await attr("circleB", "r"), 100);
  assert.equal(await page.locator("#linear").isVisible(), true);
  const click = async id => {
    if (width <= 390) await page.locator("#" + id).tap();
    else await page.locator("#" + id).click();
  };
  await page.locator("#a").focus();
  await page.keyboard.press("Home");
  assert.equal(await page.locator("#a").inputValue(), "mercury");
  await page.locator("#b").selectOption({
    value: "neptune"
  });
  assert.equal(await read("pair"), "Mercury / Neptune");
  assert.equal(await read("dr"), "10.151");
  assert.equal(await read("pr"), "679.545");
  near(await attr("circleA", "r"), 3.4122699043249596);
  near(await attr("circleB", "r"), 34.63884070945001);
  await page.locator("#scale").selectOption({
    value: "log"
  });
  assert.equal(await page.locator("#linear").isVisible(), false);
  assert.equal(await page.locator("#log").isVisible(), true);
  near(await attr("logA", "cx"), 50);
  near(await attr("logB", "cx"), 365.6188668966412);
  assert.equal(await attr("logA", "r"), 6);
  assert.equal(await attr("logB", "r"), 6);
  await click("swap");
  assert.equal(await read("pair"), "Neptune / Mercury");
  assert.equal(await read("dr"), "0.099");
  near(await attr("logB", "cx"), 50);
  await page.locator("#a").selectOption({
    value: "earth"
  });
  await page.locator("#b").selectOption({
    value: "earth"
  });
  assert.equal(await read("dr"), "1.000");
  assert.equal(await read("pr"), "1.000");
  near(await attr("logA", "cx"), await attr("logB", "cx"));
  await page.locator("#group").selectOption({
    value: "outer"
  });
  await page.locator("#sort").selectOption({
    value: "diameter"
  });
  assert.equal(await read("count"), "4 planets");
  assert.deepEqual(await page.locator("#rows tr").evaluateAll(es => es.map(e => e.dataset.planet)),
    ["neptune", "uranus", "saturn", "jupiter"]);
  assert.equal(await read("pair"), "Earth / Earth");
  await click("reset");
  assert.equal(await read("count"), "8 planets");
  assert.equal(await read("pair"), "Earth / Jupiter");
  assert.equal(await page.locator("#scale").inputValue(), "linear");
  assert.equal(await page.locator("#group").inputValue(), "all");
  assert.equal(await page.locator("#sort").inputValue(), "order");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.equal((await page.goto(url + "absent")).status(), 404);
  assert.deepEqual(errors, []);
  await context.close();
}

(async () => {
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  let browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH, headless: true, args: ["--no-sandbox"]
  });
  try {
    for (let width of [1280, 768, 390, 320]) for (let motion of ["reduce", "no-preference"])
      await run(browser, "http://127.0.0.1:" + server.address().port + prefix, width, motion);
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => {
  console.error(e);
  server.close();
  process.exitCode = 1;
});
