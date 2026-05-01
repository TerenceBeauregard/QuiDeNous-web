import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  let errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  page.on('pageerror', err => {
    errors.push(err.message);
  });
  
  await page.goto('http://localhost:5173', { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  
  if (errors.length > 0) {
    console.log("ERRORS DETECTED:", errors);
  } else {
    console.log("No console errors detected.");
    console.log(await page.content());
  }
  await browser.close();
})();
