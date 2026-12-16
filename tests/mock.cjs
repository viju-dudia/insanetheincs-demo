const { chromium } = require("playwright-core");
(async () => {
  let b = await chromium.launch({ channel: "chrome" }),
    row = null;
  async function device() {
    let c = await b.newContext({ serviceWorkers: "block" }),
      p = await c.newPage();
    p.setDefaultTimeout(4000);
    p.on("pageerror", console.error);
    await p.route("**/cloud.js", async (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: require("fs")
          .readFileSync("cloud.js", "utf8")
          .replace(
            /projectURL = "",\s*publishableKey = ""/,
            "projectURL='https://demo.supabase.co', publishableKey='test'",
          ),
      }),
    );
    await p.route("https://demo.supabase.co/**", async (route) => {
      let r = route.request(),
        m = r.method(),
        json;
      if (r.url().includes("/auth/"))
        json = {
          access_token: "demo",
          refresh_token: "fake",
          expires_in: 3600,
          token_type: "bearer",
          user: { id: "123", email: "demo@example.org" },
        };
      else if (m === "GET") json = row ? [row] : [];
      else {
        row = r.postDataJSON();
        json = { revision: row.revision };
      }
      await route.fulfill({ json });
    });
    await p.goto("http://localhost:8180/");
    await p.click("#profile");
    await p.click("text=Sign in or create account");
    await p.fill("#email", "demo@example.org");
    await p.fill("#password", "test123456");
    await p.getByText("Sign in", { exact: true }).click();
    await p.waitForSelector("text=Synced");
    return p;
  }
  let a = await device(),
    d = await device();
  await a.evaluate(() => {
    state.name = "First";
    save();
    return syncNow();
  });
  await d.evaluate(() => {
    state.name = "Second";
    save();
    return syncNow();
  });
  await d.waitForSelector("text=Two versions");
  await d.evaluate(() => {
    window.confirm = () => true;
    chooseVersion(false);
  });
  require("node:assert").equal(await d.evaluate(() => state.name), "First");
  console.log(await d.locator("h1").innerText(), row.revision);
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
