async (page) => {
  const baseUrl = 'http://localhost:3004';
  const screenshotDir = 'E:/web/web28/output/playwright';
  const consoleIssues = [];
  const failedRequests = [];
  const badResponses = [];

  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) {
      consoleIssues.push({ type: message.type(), text: message.text(), url: message.location().url });
    }
  });
  page.on('requestfailed', (request) => {
    failedRequests.push({ url: request.url(), failure: request.failure()?.errorText || 'unknown' });
  });
  page.on('response', (response) => {
    if (response.status() >= 400) {
      badResponses.push({ url: response.url(), status: response.status() });
    }
  });

  const waitReady = async () => {
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(350);
  };

  const layout = async (width, height) => {
    await page.setViewportSize({ width, height });
    await page.goto(baseUrl);
    await waitReady();
    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const nav = document.querySelector('.record-nav');
      const hero = document.querySelector('.archive-hero');
      const brokenImages = Array.from(document.images)
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src);
      return {
        width: window.innerWidth,
        height: window.innerHeight,
        scrollWidth: doc.scrollWidth,
        overflowX: doc.scrollWidth > window.innerWidth + 1,
        navHeight: nav ? Math.round(nav.getBoundingClientRect().height) : null,
        heroHeight: hero ? Math.round(hero.getBoundingClientRect().height) : null,
        brokenImages,
      };
    });
    await page.screenshot({ path: `${screenshotDir}/home-${width}x${height}.png`, fullPage: true });
    if (width <= 390) {
      await page.getByLabel('Open menu').click();
      await page.waitForTimeout(150);
      await page.screenshot({ path: `${screenshotDir}/nav-mobile-${width}x${height}.png`, fullPage: false });
      const mobileMetrics = await page.evaluate(() => ({
        mobileMenuVisible: !!document.querySelector('.record-nav-mobile'),
        overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      }));
      await page.getByLabel('Close menu').click();
      metrics.mobileMenu = mobileMetrics;
    }
    return metrics;
  };

  await page.goto(baseUrl);
  await page.evaluate(() => localStorage.clear());

  const viewports = [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [360, 800],
  ];
  const layouts = [];
  for (const [width, height] of viewports) {
    layouts.push(await layout(width, height));
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(baseUrl);
  await waitReady();
  await page.getByRole('link', { name: 'Explore Collection' }).click();
  await waitReady();
  await page.locator('#shop-search').fill('crate');
  await page.waitForTimeout(200);
  const searchResultText = await page.locator('body').innerText();
  await page.locator('#shop-search').fill('zzzz-no-record-store-match');
  await page.waitForTimeout(200);
  const noResultsVisible = await page.getByText('No products found matching your criteria.').isVisible();
  await page.getByRole('button', { name: 'Clear filters' }).last().click();
  await page.getByRole('button', { name: 'Cleaning & Care' }).click();
  await page.waitForTimeout(200);
  const filterResultText = await page.locator('body').innerText();

  const products = await page.evaluate(async () => fetch('/data/products.json').then((response) => response.json()));
  const inStockProduct = products.find((product) => product.inStock && product.variants && product.variants.length);
  const outOfStockProduct = products.find((product) => !product.inStock);

  await page.goto(`${baseUrl}/product/${inStockProduct.id}`);
  await waitReady();
  await page.getByRole('heading', { name: inStockProduct.name }).waitFor({ timeout: 10000 });
  const firstVariant = inStockProduct.variants[0].options[1] || inStockProduct.variants[0].options[0];
  const variantButton = page.getByRole('button', { name: firstVariant });
  if (await variantButton.count()) {
    await variantButton.click();
  } else {
    await page.locator('[aria-pressed]').nth(1).click();
  }
  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await page.waitForTimeout(350);
  await page.goto(`${baseUrl}/cart`);
  await waitReady();
  const cartHasItem = await page.getByText(inStockProduct.name).first().isVisible();
  await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
  await waitReady();
  await page.getByRole('button', { name: 'Place Demo Order' }).click();
  await page.waitForTimeout(200);
  const invalidFormHeld = await page.evaluate(() => {
    const form = document.querySelector('form');
    return !!form && !form.checkValidity() && location.pathname.startsWith('/checkout');
  });
  await page.locator('#first-name').fill('Maya');
  await page.locator('#last-name').fill('Reed');
  await page.locator('#checkout-email').fill('maya.reed@example.com');
  await page.locator('#phone').fill('3035550199');
  await page.locator('#address').fill('1234 Walnut Street');
  await page.locator('#city').fill('Denver');
  await page.locator('#state').selectOption('CO');
  await page.locator('#zip').fill('80202');
  await page.locator('#agree-terms').check();
  await page.getByRole('button', { name: 'Place Demo Order' }).click();
  await page.waitForURL('**/order-confirmation**', { timeout: 10000 });
  await waitReady();
  const orderReceived = await page.getByText('Order received').isVisible();

  await page.goto(`${baseUrl}/cart`);
  await waitReady();
  const emptyCartVisible = await page.getByText('Your cart is empty').first().isVisible();
  await page.goto(`${baseUrl}/order-confirmation`);
  await waitReady();
  const noConfirmationVisible = await page.getByText('No order confirmation found').isVisible();

  await page.goto(`${baseUrl}/product/${outOfStockProduct.id}`);
  await waitReady();
  const outOfStockVisible = await page.getByText('Out of Stock').first().isVisible();
  const outOfStockAddDisabled = await page.getByRole('button', { name: 'Add to Cart' }).isDisabled();

  await page.screenshot({ path: `${screenshotDir}/flow-complete.png`, fullPage: true });

  return {
    layouts,
    commerce: {
      searchResultIncludesCrate: searchResultText.toLowerCase().includes('crate'),
      noResultsVisible,
      filterResultIncludesCleaning: filterResultText.includes('Cleaning & Care'),
      productId: inStockProduct.id,
      variant: firstVariant,
      cartHasItem,
      invalidFormHeld,
      orderReceived,
      emptyCartVisible,
      noConfirmationVisible,
      outOfStockProductId: outOfStockProduct.id,
      outOfStockVisible,
      outOfStockAddDisabled,
    },
    network: {
      badResponses: badResponses.filter((entry) => !entry.url.includes('/__nextjs_original-stack-frames')),
      failedRequests,
    },
    consoleIssues,
  };
}
