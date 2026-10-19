import assert from 'node:assert';
import { ECOM_CATALOG } from '../data/full_ecom_catalog.js';
import { ProductDetailModal } from '../js/features/productDetailModal.js';
import fs from 'node:fs';
import path from 'node:path';

console.log('=================================================================');
console.log('  Testing Product Gallery Image Labels & Alt Text Accuracy       ');
console.log('=================================================================');

const modal = new ProductDetailModal();

// [Test 1] Flake King Pro Series Kit (fk-2629)
console.log('\n[Test 1] Testing Pro Series Kit (fk-2629) Image Labels...');
const proKit = ECOM_CATALOG.find(p => p.id === 'fk-2629');
assert(proKit, 'fk-2629 must exist in ECOM_CATALOG');

const expectedProKitLabels = [
  { file: 'ProSeriesKit2.jpg', label: 'Studio Setup' },
  { file: 'ProSeries1.png', label: 'Complete Kit' },
  { file: 'ProSeries2.png', label: 'Kit Perspective' },
  { file: 'ProSeries3.png', label: 'Side Profile' },
  { file: 'ProSeries4.png', label: 'Rear 3/4 View' },
  { file: 'ProSeries5.png', label: 'Rear Profile' },
  { file: 'ProSeries6.png', label: 'Dual Jar Setup' },
  { file: 'ProSeries7.png', label: 'Gun & Diffuser' },
  { file: 'ProSeries8.png', label: 'Valve & Nozzle' }
];

proKit.images.forEach((imgSrc, idx) => {
  const meta = modal.resolveGalleryImageMeta(proKit, imgSrc, idx);
  const expected = expectedProKitLabels[idx];
  assert(imgSrc.includes(expected.file), `Expected image ${idx} to be ${expected.file}, got ${imgSrc}`);
  assert.strictEqual(meta.label, expected.label, `Expected label for ${expected.file} to be '${expected.label}', got '${meta.label}'`);
  assert(meta.alt.includes('Flake King Pro Series Kit'), `Alt text should include product name: ${meta.alt}`);
  assert(!meta.label.toLowerCase().includes('hardcase'), `Should NOT label image as hardcase since no flight case is pictured!`);
  assert(!meta.label.toLowerCase().includes('open case'), `Should NOT label image as open case!`);
  console.log(`  ✔ [fk-2629] Image ${idx + 1} (${expected.file}): "${meta.label}" - "${meta.alt}"`);
});

// [Test 2] Flake King 500 Attachment (fk-2603)
console.log('\n[Test 2] Testing Flake King 500 (fk-2603) Image Labels...');
const fk500 = ECOM_CATALOG.find(p => p.id === 'fk-2603');
assert(fk500, 'fk-2603 must exist in ECOM_CATALOG');

const expectedFk500Labels = [
  'Attachment Kit',
  'Adaptors & Tips',
  'Jar & Adaptors',
  'Barrel Opening',
  'Flake Jar Setup',
  'Spec & Jar View',
  'Anodised Barrel',
  'Intake Port',
  'Presentation Tin',
  'Boxed Packaging'
];

fk500.images.forEach((imgSrc, idx) => {
  const meta = modal.resolveGalleryImageMeta(fk500, imgSrc, idx);
  const expected = expectedFk500Labels[idx];
  assert.strictEqual(meta.label, expected, `Expected label for FOM500${idx + 1} to be '${expected}', got '${meta.label}'`);
  console.log(`  ✔ [fk-2603] Image ${idx + 1}: "${meta.label}"`);
});

// [Test 3] Flake King 1000 (fk-2602)
console.log('\n[Test 3] Testing Flake King 1000 (fk-2602) Image Labels...');
const fk1000 = ECOM_CATALOG.find(p => p.id === 'fk-2602');
assert(fk1000, 'fk-2602 must exist in ECOM_CATALOG');

const expectedFk1000Labels = [
  'Gun & Gauge',
  'Profile Angle',
  '3/4 View',
  'Rear & Airline',
  'Full Assembly'
];

fk1000.images.forEach((imgSrc, idx) => {
  const meta = modal.resolveGalleryImageMeta(fk1000, imgSrc, idx);
  const expected = expectedFk1000Labels[idx];
  assert.strictEqual(meta.label, expected, `Expected label for FOM1000${idx + 1} to be '${expected}', got '${meta.label}'`);
  console.log(`  ✔ [fk-2602] Image ${idx + 1}: "${meta.label}"`);
});

// [Test 4] Flake King 1050 & 550 Guns (fk-1972 & fk-1970)
console.log('\n[Test 4] Testing FK 1050 & FK 550 Packaging and Profile Labels...');
const fk1050 = ECOM_CATALOG.find(p => p.id === 'fk-1972');
const fk550 = ECOM_CATALOG.find(p => p.id === 'fk-1970');

const expectedFk1050Labels = [
  'Gun on Stand',
  'Profile Angle',
  '3/4 View',
  'Rear Angle',
  'Pickup Tube',
  'Side Profile',
  'Top Angle',
  'Presentation Tin',
  'Boxed Packaging'
];

fk1050.images.forEach((imgSrc, idx) => {
  const meta = modal.resolveGalleryImageMeta(fk1050, imgSrc, idx);
  const expected = expectedFk1050Labels[idx];
  assert.strictEqual(meta.label, expected, `Expected label for FK 1050 image ${idx + 1} to be '${expected}', got '${meta.label}'`);
  console.log(`  ✔ [fk-1972] Image ${idx + 1}: "${meta.label}"`);
});

const expectedFk550Labels = [
  'Mini Gun',
  'Profile Angle',
  '3/4 View',
  'Rear 3/4 View',
  'Rear Profile',
  'Side Profile',
  'Front 3/4 View',
  'Nozzle Front',
  'Gun & Adaptor',
  'Presentation Tin',
  'Boxed Packaging'
];

fk550.images.forEach((imgSrc, idx) => {
  const meta = modal.resolveGalleryImageMeta(fk550, imgSrc, idx);
  const expected = expectedFk550Labels[idx];
  assert.strictEqual(meta.label, expected, `Expected label for FK 550 image ${idx + 1} to be '${expected}', got '${meta.label}'`);
  console.log(`  ✔ [fk-1970] Image ${idx + 1}: "${meta.label}"`);
});

console.log('  ✔ Presentation Tin and Boxed Packaging accurately identified.');

// [Test 5] Verify index.html Active Caption Container
console.log('\n[Test 5] Verifying index.html Product Detail Modal markup...');
const indexHtml = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
assert(indexHtml.includes('id="detail-gallery-active-caption"'), 'index.html must have #detail-gallery-active-caption badge');
console.log('  ✔ index.html contains #detail-gallery-active-caption badge.');

// [Test 6] Verify product.html and page-product.liquid synchronization
console.log('\n[Test 6] Verifying product.html and Shopify snippet synchronization...');
const productHtml = fs.readFileSync(path.join(process.cwd(), 'product.html'), 'utf-8');
assert(productHtml.includes('function resolveGalleryImageMeta'), 'product.html must contain resolveGalleryImageMeta');
assert(productHtml.includes('function buildGalleryImages'), 'product.html must contain buildGalleryImages');

const pageProductLiquid = fs.readFileSync(path.join(process.cwd(), 'coast-airbrush-eu-shopify-theme/snippets/page-product.liquid'), 'utf-8');
assert(pageProductLiquid.includes('function resolveGalleryImageMeta'), 'page-product.liquid must contain resolveGalleryImageMeta');
assert(pageProductLiquid.includes('function buildGalleryImages'), 'page-product.liquid must contain buildGalleryImages');
console.log('  ✔ product.html and page-product.liquid verified.');

console.log('\n=================================================================');
console.log('  ALL GALLERY IMAGE LABEL ACCURACY TESTS PASSED! 🎉              ');
console.log('=================================================================\n');
