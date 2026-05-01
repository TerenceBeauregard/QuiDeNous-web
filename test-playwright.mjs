import { chromium } from 'playwright';

(async () => {
  console.log("Starting browser...");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', error => console.error('BROWSER ERROR:', error));

  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
    console.log("Page loaded");
    
    // Check if #root is empty
    const rootHTML = await page.innerHTML('#root');
    console.log("Root element HTML length:", rootHTML.length);
    if (rootHTML.length === 0) {
      console.log("Root is empty! The app failed to render.");
    }
    
    await browser.close();
  } catch (err) {
    console.error("Navigation failed", err);
    await browser.close();
  }
})();
