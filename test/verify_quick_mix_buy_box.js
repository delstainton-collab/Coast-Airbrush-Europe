import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const fileUrl = 'http://localhost:3013/index.html';
  console.log('Navigating to:', fileUrl);
  await page.goto(fileUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);

  // 1. Open Quick Mix Modal
  console.log('Opening Quick Mix modal...');
  await page.evaluate(() => {
    if (window.paintApp && typeof window.paintApp.openQuickMixModal === 'function') {
      window.paintApp.openQuickMixModal();
    } else {
      const btn = document.querySelector('[data-action="open-quick-mix"]') || document.querySelector('.quick-mix-trigger');
      if (btn) btn.click();
    }
  });
  await page.waitForTimeout(500);

  // Verify modal is active
  const isModalActive = await page.evaluate(() => {
    const modal = document.getElementById('modal-quick-mix');
    return modal && modal.classList.contains('active');
  });
  console.log('Quick Mix modal is active:', isModalActive);
  if (!isModalActive) throw new Error('Quick Mix modal did not open');

  // Verify initial matched kit card (140 mL)
  const initialCard = await page.evaluate(() => {
    return {
      title: document.getElementById('modal-matched-kit-title')?.textContent?.trim(),
      scope: document.getElementById('modal-matched-kit-scope')?.textContent?.trim(),
      price: document.getElementById('modal-matched-kit-price')?.textContent?.trim(),
      trade: document.getElementById('modal-matched-kit-trade')?.textContent?.trim(),
      buttonText: document.getElementById('btn-modal-add-matched-kit-label')?.textContent?.trim()
    };
  });
  console.log('Initial Matched Kit Card (140ml):', initialCard);

  if (!initialCard.title.includes('Small Kit (140g)')) {
    throw new Error(`Expected Small Kit (140g), got: ${initialCard.title}`);
  }
  if (!initialCard.price.includes('282.00')) {
    throw new Error(`Expected £282.00 inc VAT, got: ${initialCard.price}`);
  }

  // 2. Click 420 mL Preset Button
  console.log('Clicking 420 mL preset...');
  await page.evaluate(() => {
    const btn = document.querySelector('.quick-mix-preset-btn[data-vol="420"]');
    if (btn) btn.click();
    else if (window.setQuickMixVolumePreset) window.setQuickMixVolumePreset(420, 'ml');
  });
  await page.waitForTimeout(300);

  const updatedCard = await page.evaluate(() => {
    return {
      volInput: document.getElementById('input-modal-total-volume')?.value,
      title: document.getElementById('modal-matched-kit-title')?.textContent?.trim(),
      scope: document.getElementById('modal-matched-kit-scope')?.textContent?.trim(),
      price: document.getElementById('modal-matched-kit-price')?.textContent?.trim(),
      trade: document.getElementById('modal-matched-kit-trade')?.textContent?.trim()
    };
  });
  console.log('Updated Matched Kit Card (420ml):', updatedCard);

  if (!updatedCard.title.includes('Medium Kit (420g)')) {
    throw new Error(`Expected Medium Kit (420g), got: ${updatedCard.title}`);
  }
  if (!updatedCard.price.includes('768.00')) {
    throw new Error(`Expected £768.00 inc VAT, got: ${updatedCard.price}`);
  }

  // Screenshot modal with matched kit card
  const modalScreenshotPath = path.resolve('scratch_quick_mix_modal.png');
  await page.screenshot({ path: modalScreenshotPath, fullPage: false });
  console.log('Saved modal screenshot to:', modalScreenshotPath);

  // 3. Click ADD MATCHED KIT TO CART
  console.log('Clicking ADD MATCHED KIT TO CART...');
  await page.click('#btn-modal-add-matched-kit');
  await page.waitForTimeout(800);

  // Verify Cart Drawer is opened and contains the matched item
  const cartInfo = await page.evaluate(() => {
    const drawer = document.getElementById('cart-drawer');
    const isDrawerOpen = drawer && (drawer.classList.contains('active') || drawer.classList.contains('open') || !drawer.classList.contains('translate-x-full'));
    const items = window.paintApp?.shopifyCartManager?.cartItems || [];
    return {
      isDrawerOpen,
      itemsCount: items.length,
      items: items.map(i => ({ sku: i.sku, title: i.title, priceGbp: i.priceGbp, qty: i.quantity }))
    };
  });
  console.log('Cart State after addition:', cartInfo);

  if (cartInfo.itemsCount === 0) {
    throw new Error('Expected items in cart, but cart is empty');
  }

  const addedItem = cartInfo.items.find(i => i.sku === 'KE-MIRROR-420G');
  if (!addedItem) {
    throw new Error('KE-MIRROR-420G not found in cart!');
  }
  console.log('✓ Successfully found matched kit in cart:', addedItem);

  const cartScreenshotPath = path.resolve('scratch_cart_drawer.png');
  await page.screenshot({ path: cartScreenshotPath, fullPage: false });
  console.log('Saved cart drawer screenshot to:', cartScreenshotPath);

  await browser.close();
  console.log('ALL TESTS PASSED PERFECTLY!');
}

run().catch(err => {
  console.error('Test Failed:', err);
  process.exit(1);
});
