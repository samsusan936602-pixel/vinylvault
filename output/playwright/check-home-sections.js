async (page) => {
  const baseUrl = 'http://localhost:3004';
  const selectors = [
    '.archive-values',
    '.archive-category-grid',
    '.archive-shelf .product-card',
    '.archive-story',
    '.archive-gallery__item',
    '.archive-newsletter',
  ];
  const viewports = [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 360, height: 800 },
  ];
  const results = [];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto(baseUrl);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(500);

    for (const selector of selectors) {
      await page.locator(selector).first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      results.push(await page.evaluate((selector) => {
        const element = document.querySelector(selector);
        const rect = element?.getBoundingClientRect();
        const style = element ? getComputedStyle(element) : null;
        return {
          viewport: `${window.innerWidth}x${window.innerHeight}`,
          selector,
          visible: !!element && rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight && style.opacity !== '0',
          top: rect ? Math.round(rect.top) : null,
          height: rect ? Math.round(rect.height) : null,
          opacity: style ? style.opacity : null,
        };
      }, selector));
    }
  }

  return results;
}
