const { chromium } = require("playwright-core");
(async () => {
  let b = await chromium.launch({ channel: "chrome" }),
    c = await b.newContext({ viewport: { width: 375, height: 812 } }),
    p = await c.newPage();
  p.setDefaultTimeout(4000);
  p.on("pageerror", console.error);
  await p.goto(process.argv[2] || "http://127.0.0.1:8180/");
  let click = (t) => p.getByText(t, { exact: true }).first().click();
  await p.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await click("Train");
  await click("+ New program");
  await p.fill("#title", "Mix");
  for (let i of [1, 8]) await p.selectOption("dialog select", String(i));
  await p.locator("#moves input").first().fill("1");
  await click("Save program");
  await c.setOffline(true);
  await p.reload();
  await click("Train");
  await click("Start");
  await click("Complete set");
  await click("Skip rest");
  await click("Finish early");
  await p.waitForSelector("text=Mix · 1 sets");
  await click("Progress");
  await click("Hold (s)");
  require("node:assert").equal(
    await p.evaluate(() => state.logs[0].name),
    "Mix",
  );
  console.log(
    await p.locator(".chart").innerText(),
    await p.evaluate(() => document.body.scrollWidth),
  );
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
