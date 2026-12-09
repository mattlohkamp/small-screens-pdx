import { chromium, type Browser, type BrowserContext } from "playwright";

let _browser: Browser | null = null;

// Flags that cut Chromium's footprint. They matter on the pi-scraper host (under 2 GB of
// RAM, where launching Chromium pushes other programs into swap) and cost nothing in CI.
// None of them changes what a page can see of the browser.
const LEAN_ARGS = [
  "--disable-gpu",                     // no GPU process; nothing here renders anything
  "--disable-dev-shm-usage",           // use /tmp, not the small /dev/shm tmpfs
  "--disable-extensions",
  "--disable-background-networking",   // no update checks, safe-browsing fetches, etc.
  "--disable-component-update",
  "--renderer-process-limit=1",        // one renderer shared by every page
  "--js-flags=--max-old-space-size=256", // cap each renderer's V8 heap (MB)
];

export async function getBrowser(): Promise<Browser> {
  if (!_browser) {
    _browser = await chromium.launch({
      args: ["--no-sandbox", "--disable-setuid-sandbox", ...LEAN_ARGS],
    });
  }
  return _browser;
}

// Abort images, fonts and audio/video in a context. For scrapers that read the DOM or
// call an API from the page; img src attributes are still there, only the download is skipped.
export async function blockHeavyResources(ctx: BrowserContext): Promise<void> {
  await ctx.route("**/*", (route) => {
    const type = route.request().resourceType();
    return type === "image" || type === "font" || type === "media" ? route.abort() : route.fallback();
  });
}

export async function closeBrowser(): Promise<void> {
  if (_browser) {
    await _browser.close();
    _browser = null;
  }
}
