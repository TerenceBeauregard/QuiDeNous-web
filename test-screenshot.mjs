import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/Users/lacreme/Documents/BeauregardSolution/QuiDeNous-web/screenshot.png' });
  await browser.close();
  console.log("Screenshot saved.");
})();
