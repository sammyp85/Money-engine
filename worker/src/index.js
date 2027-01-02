import puppeteer from "@cloudflare/puppeteer";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        browser: "configured",
        version: "1.0"
      });
    }

    if (url.pathname === "/browser-test") {
      let browser;

      try {
        browser = await puppeteer.launch(env.MYBROWSER);

        const page = await browser.newPage();
        await page.goto("https://example.com", {
          waitUntil: "domcontentloaded",
          timeout: 30000
        });

        const title = await page.title();

        return Response.json({
          success: true,
          browser: "connected",
          website: "example.com",
          title
        });

      } catch (error) {
        return Response.json({
          success: false,
          error: error.message
        }, { status: 500 });

      } finally {
        if (browser) await browser.close();
      }
    }

    return Response.json({
      name: "Money Engine Browser Test",
      status: "ready",
      endpoints: ["/health", "/browser-test"]
    });
  }
};
