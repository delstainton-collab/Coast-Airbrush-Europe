import assert from "assert";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  FLAKE_KING_TECHNICAL_GUIDE,
  FLAKE_KING_WET_MIX_RATIOS,
  FLAKE_KING_JAR_CONVERSIONS,
  FLAKE_KING_CARRIER_DYNAMICS,
  FLAKE_KING_GOLDEN_RULES,
  FLAKE_KING_CLEARCOAT_BURIAL,
  FLAKE_KING_FAQS,
  FLAKE_KING_MIXING_SYSTEMS,
  FLAKE_KING_CARRIER_SYSTEMS,
  FLAKE_KING_FINISH_LEVELS
} from "../data/flake_king_tds.js";
import { calculateMixingRecipe, calculateFlakeMixingRecipe } from "../js/mixingEngine.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.dirname(__dirname);

console.log("=================================================================");
console.log("  Testing Flake King Technical & Flake Mixing Guide (2026 Master)");
console.log("=================================================================\n");

// [Test 1] Verify data structures in data/flake_king_tds.js
console.log("[Test 1] Verifying Data Specifications in data/flake_king_tds.js...");
assert.strictEqual(FLAKE_KING_TECHNICAL_GUIDE.title, "The Ultimate Flake King Technical Mixing & Application Guide");
assert.strictEqual(FLAKE_KING_WET_MIX_RATIOS.length, 6, "Matrix must contain all 6 particle classes");

const classes = FLAKE_KING_WET_MIX_RATIOS.map(r => r.particleClass);
assert(classes.includes("Dry Pearls / Micas"));
assert(classes.includes("Micro Flake"));
assert(classes.includes("Mini Flake"));
assert(classes.includes("Standard Flake"));
assert(classes.includes("Bass Boat Flake"));
assert(classes.includes("Monster Flake"));

// Verify Jar conversions (30g, 100g, 1kg)
assert.strictEqual(FLAKE_KING_JAR_CONVERSIONS.length, 3);
assert(FLAKE_KING_JAR_CONVERSIONS.some(j => j.jarSize === "30g Jar"));
assert(FLAKE_KING_JAR_CONVERSIONS.some(j => j.jarSize === "100g Jar"));
assert(FLAKE_KING_JAR_CONVERSIONS.some(j => j.jarSize === "1kg Tub"));

// Verify Carrier Dynamics (Solvent, Waterborne, LaunchPad)
assert.strictEqual(FLAKE_KING_CARRIER_DYNAMICS.length, 3);
assert(FLAKE_KING_CARRIER_DYNAMICS.some(c => c.name.includes("Solvent 1K")));
assert(FLAKE_KING_CARRIER_DYNAMICS.some(c => c.name.includes("Waterborne")));
assert(FLAKE_KING_CARRIER_DYNAMICS.some(c => c.name.includes("LaunchPad™")));

// Verify 4 Golden Rules
assert.strictEqual(FLAKE_KING_GOLDEN_RULES.length, 4);
assert(FLAKE_KING_GOLDEN_RULES[0].title.includes("Strain First"));
assert(FLAKE_KING_GOLDEN_RULES[1].title.includes("Agitation"));
assert(FLAKE_KING_GOLDEN_RULES[2].title.includes("Lock Coat"));
assert(FLAKE_KING_GOLDEN_RULES[3].title.includes("Binder-Lock"));

// Verify Clearcoat Burial Schedule
assert.strictEqual(FLAKE_KING_CLEARCOAT_BURIAL.length, 4);

// Verify FAQs
assert.strictEqual(FLAKE_KING_FAQS.length, 4);
console.log("✔ All 7 technical sections and benchmark data structures verified.\n");

// [Test 2] Verify Anti-God Monolith Modular Architecture in snippets
console.log("[Test 2] Verifying Anti-God Monolith Modular Snippets...");
const snippetsDir = path.join(ROOT_DIR, "coast-airbrush-eu-shopify-theme", "snippets");

const modalSnippet = fs.readFileSync(path.join(snippetsDir, "modal-flake-tds.liquid"), "utf-8");
const modalLines = modalSnippet.splitlines ? modalSnippet.splitlines().length : modalSnippet.split("\n").length;
assert(modalLines <= 120, `modal-flake-tds.liquid should be <= 120 lines (got ${modalLines})`);
console.log(`✔ modal-flake-tds.liquid is ${modalLines} lines (well under 120-line target!)`);

const gunsSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-guns.liquid"), "utf-8");
const gunsLines = gunsSnippet.split("\n").length;
assert(gunsLines <= 200, `flake-tds-guns.liquid should be <= 200 lines (got ${gunsLines})`);
console.log(`✔ flake-tds-guns.liquid is ${gunsLines} lines`);

const matrixSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-guide-matrix.liquid"), "utf-8");
const matrixLines = matrixSnippet.split("\n").length;
assert(matrixLines <= 200, `flake-tds-guide-matrix.liquid should be <= 200 lines (got ${matrixLines})`);
console.log(`✔ flake-tds-guide-matrix.liquid is ${matrixLines} lines`);

const jarsSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-guide-jars.liquid"), "utf-8");
const jarsLines = jarsSnippet.split("\n").length;
assert(jarsLines <= 150, `flake-tds-guide-jars.liquid should be <= 150 lines (got ${jarsLines})`);
console.log(`✔ flake-tds-guide-jars.liquid is ${jarsLines} lines`);

const profilesSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-guide-profiles.liquid"), "utf-8");
const profilesLines = profilesSnippet.split("\n").length;
assert(profilesLines <= 200, `flake-tds-guide-profiles.liquid should be <= 200 lines (got ${profilesLines})`);
console.log(`✔ flake-tds-guide-profiles.liquid is ${profilesLines} lines`);

const carriersSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-guide-carriers.liquid"), "utf-8");
const carriersLines = carriersSnippet.split("\n").length;
assert(carriersLines <= 150, `flake-tds-guide-carriers.liquid should be <= 150 lines (got ${carriersLines})`);
console.log(`✔ flake-tds-guide-carriers.liquid is ${carriersLines} lines`);

const burialFaqSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-guide-burial-faq.liquid"), "utf-8");
const burialFaqLines = burialFaqSnippet.split("\n").length;
assert(burialFaqLines <= 150, `flake-tds-guide-burial-faq.liquid should be <= 150 lines (got ${burialFaqLines})`);
console.log(`✔ flake-tds-guide-burial-faq.liquid is ${burialFaqLines} lines`);

const wetSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-wet-system.liquid"), "utf-8");
const wetLines = wetSnippet.split("\n").length;
assert(wetLines <= 200, `flake-tds-wet-system.liquid should be <= 200 lines (got ${wetLines})`);
console.log(`✔ flake-tds-wet-system.liquid is ${wetLines} lines`);

const dryGunsSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-dry-guns.liquid"), "utf-8");
const dryGunsLines = dryGunsSnippet.split("\n").length;
assert(dryGunsLines <= 200, `flake-tds-dry-guns.liquid should be <= 200 lines (got ${dryGunsLines})`);
console.log(`✔ flake-tds-dry-guns.liquid is ${dryGunsLines} lines`);

const complianceSnippet = fs.readFileSync(path.join(snippetsDir, "flake-tds-compliance.liquid"), "utf-8");
const complianceLines = complianceSnippet.split("\n").length;
assert(complianceLines <= 100, `flake-tds-compliance.liquid should be <= 100 lines (got ${complianceLines})`);
console.log(`✔ flake-tds-compliance.liquid is ${complianceLines} lines\n`);

// [Test 3] Verify index.html contains all 7 sections and interactive elements
console.log("[Test 3] Verifying index.html integration and full content...");
const indexHtml = fs.readFileSync(path.join(ROOT_DIR, "index.html"), "utf-8");
assert(indexHtml.includes('id="tab-btn-flake-guns"'));
assert(indexHtml.includes('id="tab-btn-flake-guide"'));
assert(indexHtml.includes('id="tab-btn-flake-specs"'));
assert(indexHtml.includes('id="tab-pane-flake-guns"'));
assert(indexHtml.includes('id="tab-pane-flake-guide"'));
assert(indexHtml.includes('id="tab-pane-flake-specs"'));

assert(indexHtml.includes("The Ultimate Flake King Technical Mixing &amp; Application Guide"));
assert(indexHtml.includes("NO-SCALE BENCH MIXING"));
assert(indexHtml.includes("LaunchPad™ Matched Base:"));
assert(indexHtml.includes("Particle Geometry &amp; Fluid Tip Progression"));
assert(indexHtml.includes("CHOOSE YOUR CARRIER PATH"));
assert(indexHtml.includes("The Golden Rules of Flake Application"));
assert(indexHtml.includes("Clearcoat Burial Guide"));
assert(indexHtml.includes("Why is my flake standing on edge"));
assert(indexHtml.includes("ATAWI × ANEST IWATA"));
assert(indexHtml.includes("PATENTED GRAVITY CUP AGITATOR"));
assert(indexHtml.includes("Custom Flight Case"));
assert(indexHtml.includes("1.3mm TO 3.5mm MULTI-FLUID CAPABILITY"));
assert(indexHtml.includes("Which System Should You Use? (Dry vs. Wet Decision Matrix)"));
console.log("✔ index.html contains complete technical guide, ASCII visualizers, Atawi x Iwata wet gun system, and flight case specs.\n");

// [Test 4] Verify Shopify Theme Bundle contains updated technical data
console.log("[Test 4] Verifying coast-storefront-bundle.js in Shopify Theme Assets...");
const bundleJs = fs.readFileSync(path.join(ROOT_DIR, "coast-airbrush-eu-shopify-theme", "assets", "coast-storefront-bundle.js"), "utf-8");
assert(bundleJs.includes("FLAKE_KING_TECHNICAL_GUIDE"));
assert(bundleJs.includes("Dry Pearls / Micas"));
assert(bundleJs.includes("LaunchPad™ Matched Optical Base System"));
console.log("✔ coast-storefront-bundle.js contains active updated technical data.\n");

// [Test 5] Verify Finish-Dependent Carrier & Flake Mixing Recipe Calculations
console.log("[Test 5] Verifying Finish-Dependent Complete Mixing Ratio Calculations...");

// Verify Carrier Systems
assert.strictEqual(FLAKE_KING_CARRIER_SYSTEMS.length, 4, "Must define all 4 carrier systems");
assert(FLAKE_KING_CARRIER_SYSTEMS.some(c => c.id === '2k_clear'));
assert(FLAKE_KING_CARRIER_SYSTEMS.some(c => c.id === '1k_solvent'));
assert(FLAKE_KING_CARRIER_SYSTEMS.some(c => c.id === 'fk50_water'));
assert(FLAKE_KING_CARRIER_SYSTEMS.some(c => c.id === 'launchpad_base'));

// Verify Finish Levels
assert.strictEqual(FLAKE_KING_FINISH_LEVELS.length, 4, "Must define 4 finish levels");
assert(FLAKE_KING_FINISH_LEVELS.some(f => f.key === 'lightScatter'));
assert(FLAKE_KING_FINISH_LEVELS.some(f => f.key === 'mediumCustom'));
assert(FLAKE_KING_FINISH_LEVELS.some(f => f.key === 'heavyFlakeOut'));
assert(FLAKE_KING_FINISH_LEVELS.some(f => f.key === 'launchPadBase'));

// 1. Test 2K Clear Carrier + Mini Flake @ Medium Custom (70g/L) for 420 mL
const miniSystem = {
  id: 'flake_king_wet_008',
  name: 'Flake King Mini Flake (.008" / 200µm)',
  carrierSystem: '2k_clear',
  finishLevel: 'mediumCustom'
};
const miniRecipe = calculateMixingRecipe(miniSystem, 420);
assert(miniRecipe, "Recipe should calculate successfully");
assert.strictEqual(miniRecipe.carrierId, '2k_clear');
assert.strictEqual(miniRecipe.finishKey, 'mediumCustom');
assert.strictEqual(miniRecipe.flakeGramsPerLiter, 70);
assert.strictEqual(miniRecipe.steps.length, 4, "2K Clear recipe must break down into 4 distinct steps (Base, Hardener, Reducer, Flake)");
assert.strictEqual(miniRecipe.steps[0].role, 'clear_base');
assert.strictEqual(miniRecipe.steps[1].role, 'hardener');
assert.strictEqual(miniRecipe.steps[2].role, 'reducer');
assert.strictEqual(miniRecipe.steps[3].role, 'flake');
assert.strictEqual(miniRecipe.steps[0].individualWeightGrams, 252.0);
assert.strictEqual(miniRecipe.steps[1].individualWeightGrams, 129.8);
assert.strictEqual(miniRecipe.steps[2].individualWeightGrams, 32.5);
assert.strictEqual(miniRecipe.steps[3].individualWeightGrams, 29.4);
assert.strictEqual(miniRecipe.steps[3].cumulativeWeightGrams, 443.7);
assert.strictEqual(miniRecipe.totalWeightGrams, 443.7);

// 2. Test 1K Solvent Intercoat + Standard Flake @ Heavy Flake-Out (100g/L) for 500 mL
const standard1kSystem = {
  id: 'flake_king_wet_015',
  name: 'Flake King Standard Flake (.015" / 400µm)',
  carrierSystem: '1k_solvent',
  finishLevel: 'heavyFlakeOut'
};
const standard1kRecipe = calculateMixingRecipe(standard1kSystem, 500);
assert.strictEqual(standard1kRecipe.steps.length, 3, "1K Solvent recipe must break down into 3 steps (Intercoat, Reducer, Flake)");
assert.strictEqual(standard1kRecipe.steps[0].role, 'clear_base');
assert.strictEqual(standard1kRecipe.steps[1].role, 'reducer');
assert.strictEqual(standard1kRecipe.steps[2].role, 'flake');
assert.strictEqual(standard1kRecipe.steps[2].individualWeightGrams, 67.5); // 135g/L * 0.5L (Standard flake heavy flake-out)

// 3. Test FK50 Waterborne RTS + Pearls @ Light Scatter (12g/L) for 250 mL
const waterborneSystem = {
  id: 'flake_king_wet_002',
  name: 'Flake King Pearls',
  carrierSystem: 'fk50_water',
  finishLevel: 'lightScatter'
};
const waterRecipe = calculateMixingRecipe(waterborneSystem, 250);
assert.strictEqual(waterRecipe.steps.length, 2, "FK50 Waterborne is RTS so it has 2 steps (Base, Pearl)");
assert.strictEqual(waterRecipe.steps[1].individualWeightGrams, 3.0); // 12g/L * 0.25L = 3.0g

// 4. Test Monster Flake (.040"+ / 1000µm) dry-only handling
const monsterSystem = {
  id: 'flake_king_wet_040',
  name: 'Flake King Monster Flake (.040")',
  carrierSystem: '2k_clear',
  finishLevel: 'heavyFlakeOut'
};
const monsterRecipe = calculateMixingRecipe(monsterSystem, 500);
assert.strictEqual(monsterRecipe.flakeGramsPerLiter, 0, "Monster flake wet spray mass must be 0g");
assert(monsterRecipe.ratioText.includes("Flake King Dry Gun"));

console.log("✔ Finish-dependent multi-step mixing ratio engine verified for all carriers and finish levels.\n");

console.log("=================================================================");
console.log("  ALL FLAKE TECHNICAL & MIXING GUIDE TESTS PASSED! 🎉           ");
console.log("=================================================================");
