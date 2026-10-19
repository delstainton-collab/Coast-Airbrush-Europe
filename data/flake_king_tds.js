/**
 * Flake King™ Metal Flake — Master Technical Data Sheet (TDS) & Mixing Engine
 * The Ultimate Flake King Technical Mixing & Application Guide
 * Particle Sizing, Carrier Ratios, Gun Setups, and Clearcoat Burial Schedules
 * Manufacturer: DAS64 Design Ltd. (Flake King), DL12 9DW, United Kingdom
 */

export const FLAKE_KING_TDS = {
  brand: "Flake King",
  productType: "Dry Metal Flake (Glitter) / Precision Coated Polyester Flake",
  material: "Vacuum Metallized Polyethylene Terephthalate (PET) Film with Precision Thermoset Coating",
  toxicity: "Non-Toxic (Formulated without hazardous heavy metals)",
  
  // Physical & Thermal Specifications
  maxTemperature: {
    celsius: 177,
    fahrenheit: 350,
    notes: "Endured continuous exposure to 350°F (177°C) with no loss of colour or reflectivity. Actual limit depends on dwell time, mixing abrasion, and ambient processing temperature."
  },
  
  resistances: {
    waterProof: true,
    solventProof: true,
    testedSolvents: [
      "Water",
      "MEK (Methyl Ethyl Ketone)",
      "MIBK (Methyl Isobutyl Ketone)",
      "Isopropanol / Alcohols",
      "High Flash Naphtha",
      "Solvent-borne Urethanes & Acrylics",
      "Water-based / Aqueous Binder Systems",
      "Vinyls & Resins"
    ],
    lightfastness: {
      location: "Miami, Florida (Semi-tropical maximum UV exposure)",
      duration: "18 continuous months (Unshielded, direct sun/weather exposure with no glass or plastic filters)",
      result: "Zero discernible colour change, zero reduction in brilliance/sparkle"
    },
    adhesionTests: [
      "Cellophane tape strip test (Zero coating peel)",
      "180° fold and crease test (No delamination)",
      "Wrinkle test (No cracking or flake/coating separation)"
    ],
    bleedResistance: "Finest transparent pigments formulated against bleeding or migration into surrounding clearcoat/carrier mediums."
  },

  suspensionProperties: "Significantly lower specific gravity than liquid or gel carriers, ensuring uniform suspension during wet spraying application without rapid hard settling.",

  limitations: [
    "Minute exposed aluminum edge on cut particles: Prolonged contact with strong caustics or alkaline strippers should be monitored.",
    "Concentrated sulfuric acid will cause separation of coating from the foil.",
    "Pre-testing in specific carrier resin/clear system is recommended before full production."
  ],

  manufacturer: {
    company: "DAS64 Design Ltd.",
    address: "Lartington, Barnard Castle, Co. Durham, DL12 9DW, United Kingdom",
    phone: "+44 (0)1833 650 353",
    email: "sales@flakeking.com",
    website: "https://www.flakeking.com"
  }
};

/**
 * Section 1: Master Reference Matrix: Particle Size vs. Mixing Ratios
 * All liquid quantities calculated per 1 Litre Ready-to-Spray (RTS) carrier
 * and per Standard Spray Gun Cup (500 ml RTS).
 */
export const FLAKE_KING_WET_MIX_RATIOS = [
  {
    id: "pearls",
    particleClass: "Dry Pearls / Micas",
    physicalSize: "Fine powder",
    micron: "10–60 µm",
    inch: 'N/A (< .002")',
    minGunTip: "1.2 mm – 1.4 mm (Atawi × Iwata 1.3mm)",
    psiRange: "18–22 PSI",
    lightScatter: { perLiter: "10 g – 15 g", perCup: "5 g – 8 g", defaultGramsL: 12 },
    mediumCustom: { perLiter: "20 g – 30 g", perCup: "10 g – 15 g", defaultGramsL: 25 },
    heavyFlakeOut: { perLiter: "40 g – 50 g", perCup: "20 g – 25 g", defaultGramsL: 45 },
    launchPadBase: { perLiter: "15 g – 25 g", perCup: "8 g – 12 g", defaultGramsL: 20 },
    ratioGramsPerLiter: 25,
    ratioGramsPer100ml: 2.5,
    ratioText: "20–30g per 1L RTS Clear (Medium Custom) • 10–15g per 500ml Cup",
    clearcoatBurial: "2 standard wet coats of 2K urethane clear. No intermediate flat blocking required.",
    proTip: "Never flood-coat pearls. Apply in uniform 75% overlapping passes at a slightly greater distance to prevent tiger-striping and mottling."
  },
  {
    id: "micro",
    particleClass: "Micro Flake",
    physicalSize: '.004"',
    micron: "~100 µm",
    inch: '.004"',
    minGunTip: "1.3 mm – 1.8 mm (Atawi × Iwata 1.3/1.8mm)",
    psiRange: "20–24 PSI",
    lightScatter: { perLiter: "20 g – 30 g", perCup: "10 g – 15 g", defaultGramsL: 25 },
    mediumCustom: { perLiter: "40 g – 60 g", perCup: "20 g – 30 g", defaultGramsL: 50 },
    heavyFlakeOut: { perLiter: "70 g – 90 g", perCup: "35 g – 45 g", defaultGramsL: 80 },
    launchPadBase: { perLiter: "30 g – 40 g", perCup: "15 g – 20 g", defaultGramsL: 35 },
    ratioGramsPerLiter: 50,
    ratioGramsPer100ml: 5,
    ratioText: "40–60g per 1L RTS Clear (Medium Custom) • 20–30g per 500ml Cup",
    clearcoatBurial: "2 to 3 coats of standard 2K urethane clear. Easily flattens with P1000 wet sandpaper.",
    proTip: "Micro flake can be introduced directly into intermediate basecoat graphics without leaving raised tape-lines."
  },
  {
    id: "mini",
    particleClass: "Mini Flake",
    physicalSize: '.008"',
    micron: "~200 µm",
    inch: '.008"',
    minGunTip: "1.8 mm – 2.5 mm (Atawi × Iwata 1.8/2.5mm)",
    psiRange: "22–26 PSI",
    lightScatter: { perLiter: "30 g – 45 g", perCup: "15 g – 22 g", defaultGramsL: 38 },
    mediumCustom: { perLiter: "60 g – 80 g", perCup: "30 g – 40 g", defaultGramsL: 70 },
    heavyFlakeOut: { perLiter: "90 g – 120 g", perCup: "45 g – 60 g", defaultGramsL: 100 },
    launchPadBase: { perLiter: "45 g – 60 g", perCup: "22 g – 30 g", defaultGramsL: 50 },
    ratioGramsPerLiter: 70,
    ratioGramsPer100ml: 7,
    ratioText: "60–80g per 1L RTS Clear (Medium Custom) • 30–40g per 500ml Cup",
    clearcoatBurial: "3 coats of high-solids (HS) 2K urethane clear. Sand flat with P800 before final buffing or flow-coating.",
    proTip: "Mini flake delivers 85% of the visual impact of standard flake while cutting required clearcoat burial time by 40%."
  },
  {
    id: "standard",
    particleClass: "Standard Flake",
    physicalSize: '.015"',
    micron: "~400 µm",
    inch: '.015"',
    minGunTip: "2.5 mm (Atawi × Iwata 2.5mm / Dry FK1000)",
    psiRange: "24–28 PSI",
    lightScatter: { perLiter: "40 g – 60 g", perCup: "20 g – 30 g", defaultGramsL: 50 },
    mediumCustom: { perLiter: "75 g – 100 g", perCup: "38 g – 50 g", defaultGramsL: 85 },
    heavyFlakeOut: { perLiter: "120 g – 150 g", perCup: "60 g – 75 g", defaultGramsL: 135 },
    launchPadBase: { perLiter: "60 g – 75 g", perCup: "30 g – 38 g", defaultGramsL: 65 },
    ratioGramsPerLiter: 85,
    ratioGramsPer100ml: 8.5,
    ratioText: "75–100g per 1L RTS Clear (Medium Custom) • 38–50g per 500ml Cup • 100g Jar/1L Shop Golden Ratio",
    clearcoatBurial: "4 coats of high-solids 2K urethane clear (2 wet coats, 20m flash, 2 coats, full cure, block flat P600 dry, 2 final flow coats).",
    proTip: "Keep gun passes uniform and fluid. Never dwell in one spot, which causes flakes to pool on edge and stack vertically."
  },
  {
    id: "bass_boat",
    particleClass: "Bass Boat Flake",
    physicalSize: '.025"',
    micron: "~630 µm",
    inch: '.025"',
    minGunTip: "2.5 mm – 3.5 mm (Atawi × Iwata Agitator / Dry FK1000)",
    psiRange: "Agitator cup or Flake King Dry Gun",
    lightScatter: { perLiter: "50 g – 70 g", perCup: "25 g – 35 g", defaultGramsL: 60 },
    mediumCustom: { perLiter: "90 g – 120 g", perCup: "45 g – 60 g", defaultGramsL: 105 },
    heavyFlakeOut: { perLiter: "140 g – 180 g", perCup: "70 g – 90 g", defaultGramsL: 160 },
    launchPadBase: { perLiter: "75 g – 90 g", perCup: "38 g – 45 g", defaultGramsL: 80 },
    ratioGramsPerLiter: 105,
    ratioGramsPer100ml: 10.5,
    ratioText: "90–120g per 1L RTS Clear (Medium Custom) • 45–60g per 500ml Cup",
    clearcoatBurial: "5 to 6 coats of high-solids 2K clear (2-stage burial: 3 coats, overnight cure, P400–P600 block, 2–3 final flow coats).",
    proTip: "Flakes settle rapidly due to particle mass. Use the Atawi × Iwata patented cup agitator or Flake King Dry Gun."
  },
  {
    id: "monster",
    particleClass: "Monster Flake",
    physicalSize: '.040"+',
    micron: "1000 µm+",
    inch: '.040"+',
    minGunTip: "3.5 mm Wet Agitator Gun or Flake King Dry Gun",
    psiRange: "10–15 PSI dry fluidization or 3.5mm Agitator",
    lightScatter: { perLiter: "N/A", perCup: "N/A", defaultGramsL: 0 },
    mediumCustom: { perLiter: "N/A", perCup: "N/A", defaultGramsL: 0 },
    heavyFlakeOut: { perLiter: "3.5mm Agitator / Dry Rec.", perCup: "3.5mm Agitator / Dry Rec.", defaultGramsL: 0 },
    launchPadBase: { perLiter: "N/A (3.5mm Agitator / Dry)", perCup: "N/A", defaultGramsL: 0 },
    ratioGramsPerLiter: 150,
    ratioGramsPer100ml: 15,
    ratioText: "3.5mm Agitator Gun or Flake King Dry Gun Recommended • Standard small nozzles cause clogging",
    clearcoatBurial: "6+ coats of 2K clear in multi-stage sessions.",
    proTip: "Wet-spraying .040\" flake requires the Atawi × Iwata 3.5mm setup with the patented cup agitator, or shoot dry with the FK Dry Gun."
  }
];

/**
 * Section 2: Flake King Jar Size Conversion Guide (No-Scale Bench Mixing)
 */
export const FLAKE_KING_JAR_CONVERSIONS = [
  {
    jarSize: "30g Jar",
    badge: "Project & Helmet Size",
    cupTarget: "1 Standard Spray Gun Cup (500 ml RTS)",
    launchPadUsage: "Dump 1 full 30g jar into 500 ml RTS (e.g. 250 ml LaunchPad base + 250 ml reducer). Yields 100% opaque show flake-out in 2 coats over 1 motorcycle tank or 2 helmets.",
    clearCarrierUsage: "Mix into 250 ml – 300 ml RTS for a full flake-out in a mini-gun/touch-up cup; mix into 500 ml RTS for a medium custom scatter across a motorcycle tank."
  },
  {
    jarSize: "100g Jar",
    badge: "Shop Standard / 1-Litre Standard",
    cupTarget: "1 Full Litre / Quart Can (1000 ml RTS)",
    launchPadUsage: "Mix 1 full 100g jar into 2 Litres RTS (e.g. one 1-Litre can of LaunchPad + 1 Litre reducer = 50 g/L). Complete flake-out coverage with zero ground-coat bleed.",
    clearCarrierUsage: "The golden ratio for custom shops: dump 1 full 100g jar into 1 Litre RTS carrier (100 g/L). Delivers intense, saturated flake coverage on full motorcycle sets or automotive panels."
  },
  {
    jarSize: "1kg Tub",
    badge: "Commercial & Fleet Standard",
    cupTarget: "Fleet, Marine & Production Runs (8–10 L RTS)",
    launchPadUsage: "Yields 15 to 20 Litres RTS for full car resprays, lowriders, commercial trucks, or bass boat hulls.",
    clearCarrierUsage: "Yields 8 to 10 Litres RTS of heavy show flake-out slurry (100 g to 125 g per Litre)."
  }
];

/**
 * Section 4: Carrier Dynamics (Solvent vs Waterborne vs LaunchPad™)
 */
export const FLAKE_KING_CARRIER_DYNAMICS = [
  {
    name: "Traditional Solvent 1K Carrier",
    reduction: "1 Part Carrier to 1 Part Universal Solvent Reducer (1:1)",
    behavior: "Rapid flash-off (5–10 minutes). Allows quick stacking of flake coats without resin wash-out.",
    maxLoading: "Up to 150 g / Litre RTS",
    notes: "Indefinite storage in sealed containers (shake before use)."
  },
  {
    name: "Waterborne Carrier (Polyurethane-Acrylic Dispersion)",
    reduction: "Ready-to-Spray (Optional: 5%–10% deionized water only if required for climate)",
    behavior: "Sprays slightly milky and dries 100% crystal-clear. Milky-to-clear transition indicates moisture has left the film.",
    maxLoading: "Reduce loading by 15%–20% vs solvent (maximum ~120 g / Litre RTS).",
    notes: "Requires air movement (venturi blowers or booth air) to dehydrate evenly. Avoid wet storage exceeding 30 days."
  },
  {
    name: "LaunchPad™ Matched Optical Base System",
    reduction: "1 Part LaunchPad™ Base to 1 Part Reducer (1:1)",
    behavior: "Optical Bridge Advantage: Coarse specular aluminum flake and high-chroma synthetic pearls matched to your top flake eliminate micro-gaps.",
    maxLoading: "Requires only 50% of clear carrier flake mass (30 g to 60 g / Litre RTS) to produce 100% flake-out in 2 passes.",
    notes: "Drastically reduces required clearcoat passes and booth labor."
  }
];

/**
 * Section 5: The Golden Rules of Flake Application
 */
export const FLAKE_KING_GOLDEN_RULES = [
  {
    ruleNumber: 1,
    title: 'The "Strain First, Flake Second" Rule',
    stepFlow: "[ 1. Reduce Base/Carrier ] ──► [ 2. Strain Through Filter (125µ/190µ) ] ──► [ 3. Add Flake Directly into Gun Cup ]",
    description: "NEVER pour mixed flake through a paint strainer. Standard cone strainers catch .008\", .015\", and .025\" flakes, stripping dry flake from carrier and clogging the filter. Strain carrier first, then dump dry flake directly into the cup and swirl."
  },
  {
    ruleNumber: 2,
    title: "Constant Cup Agitation",
    stepFlow: "[ Flake mass > resin density ] ──► [ Settle time: 30 seconds ] ──► [ Solution: Swirl cup between passes ]",
    description: "Polyester and aluminum flakes are significantly heavier than liquid resin. Resting the spray gun for even 30 seconds causes flake to settle into the fluid throat, resulting in a heavy dry cluster on your next trigger pull. Swirl continuously."
  },
  {
    ruleNumber: 3,
    title: 'The "Lock Coat" is Mandatory',
    stepFlow: "[ Shoot Flake Passes ] ──► [ 10-Min Flash to Matte ] ──► [ 1 Medium Neat Clear Carrier Coat (NO FLAKE) ]",
    description: "When metal flakes land on a surface, individual flakes often land on edge. The clear lock coat encapsulates these edges and pulls them flat as it dries, eliminating sharp points and drastically cutting 2K clear burial coats."
  },
  {
    ruleNumber: 4,
    title: 'Respect the "Binder-Lock" Ceiling',
    stepFlow: "[ Max Flake Ratio: 160 g / L RTS ] ──► [ Beyond 160 g/L: Resin Starvation & Delamination Risk ]",
    description: "Do not exceed 160 g of flake per Litre RTS carrier. Beyond this ratio, the carrier lacks sufficient resin volume to wet each particle, causing dry voids that bridge under clearcoat and create stone-chip delamination hazards."
  }
];

/**
 * Section 6: Clearcoat Burial Guide
 */
export const FLAKE_KING_CLEARCOAT_BURIAL = [
  {
    flakeClass: 'Pearls & Micro (.004")',
    requiredBuild: "2 Wet Coats",
    process: "Apply 2 wet coats of 2K urethane clear with 10-minute flash. Wet sand with P1000–P1500 and buff."
  },
  {
    flakeClass: 'Mini Flake (.008")',
    requiredBuild: "3 High-Solids Coats",
    process: "Apply 3 wet coats. Allow full overnight cure. Block flat with P800 wet. Buff or apply 1 final flow coat."
  },
  {
    flakeClass: 'Standard Flake (.015")',
    requiredBuild: "4 High-Solids Coats",
    process: "Apply 2 coats, flash 20 min, apply 2 coats. Cure fully. Block sand flat with P600 dry (do not break through to flake). Apply 2 final flow coats."
  },
  {
    flakeClass: 'Bass Boat (.025")',
    requiredBuild: "5 to 6 Coats (2 Sessions)",
    process: "Session 1: Apply 3 coats clear. Full cure. Block flat with P400–P600 dry. Session 2: Clean thoroughly. Apply 2 to 3 final flow coats. Buff to show finish."
  }
];

/**
 * Section 7: Frequently Asked Questions (FAQ)
 */
export const FLAKE_KING_FAQS = [
  {
    question: "Can I mix different flake sizes together?",
    answer: "Yes. Blending 70% Standard Flake (.015\") with 30% Micro Flake (.004\") is a popular custom technique. The micro flake fills the tiny voids between the large facets, producing deep, multidimensional light reflection."
  },
  {
    question: "Why is my flake standing on edge ('corn-flaking')?",
    answer: "This occurs when the carrier is reduced too thin, applied too dry, or when air pressure is excessively high, blowing flakes sideways into wet paint. Ensure you are reducing strictly 1:1, spraying with the recommended needle/nozzle setup, and applying a neat lock coat."
  },
  {
    question: "How long can I leave flake mixed in a carrier?",
    answer: "Solvent 1K carrier can hold mixed flake in a sealed container indefinitely, but the flake will settle into a bottom cake over time. Shake and stir thoroughly before spraying. For waterborne carriers, avoid long-term wet storage exceeding 30 days to prevent moisture from degrading coated polyester finishes."
  },
  {
    question: "Can I spray .015\" flake through a 1.4 mm basecoat gun?",
    answer: "It is not recommended. While individual flakes may pass through, they will regularly bridge across the nozzle aperture, causing spitting, pressure drops, and uneven banding. Use a minimum 1.8 mm fluid tip or switch to the Flake King Dry Gun System."
  }
];

/**
 * Complete Technical Guide Bundle Export
 */
export const FLAKE_KING_TECHNICAL_GUIDE = {
  title: "The Ultimate Flake King Technical Mixing & Application Guide",
  subtitle: "Particle Sizing, Carrier Ratios, Gun Setups, and Clearcoat Burial Schedules",
  volumeConversions: {
    literFlOz: 33.8,
    cupMl: 500,
    cupFlOz: 16.9,
    usQuartFlOz: 32,
    usQuartCorrectionFactor: 0.95
  },
  matrix: FLAKE_KING_WET_MIX_RATIOS,
  jarConversions: FLAKE_KING_JAR_CONVERSIONS,
  carrierDynamics: FLAKE_KING_CARRIER_DYNAMICS,
  goldenRules: FLAKE_KING_GOLDEN_RULES,
  clearcoatBurial: FLAKE_KING_CLEARCOAT_BURIAL,
  faqs: FLAKE_KING_FAQS
};

/**
 * Standard Finish Levels / Coverage Densities for Custom Flake Finishing
 */
export const FLAKE_KING_FINISH_LEVELS = [
  { key: 'lightScatter', label: '1. Light Scatter', badge: '10–20% Coverage', desc: 'Subtle sparkle & glimmer halo. Basecoat color dominates.' },
  { key: 'mediumCustom', label: '2. Medium Custom', badge: '70–80% Show Standard', desc: 'Classic custom candy depth & intense reflection.' },
  { key: 'heavyFlakeOut', label: '3. Heavy Flake-Out', badge: '100% Saturation', desc: 'Solid wall-to-wall glitter bomb masking groundcoat.' },
  { key: 'launchPadBase', label: '4. LaunchPad™ Base', badge: 'Optical Bridge', desc: 'Over matched metallic basecoat. Requires 50% less flake.' }
];

/**
 * Calibrated Carrier Systems for Flake Suspension
 */
export const FLAKE_KING_CARRIER_SYSTEMS = [
  {
    id: "2k_clear",
    name: "2K High-Solids Clearcoat System",
    shortName: "2K HS Clear (2:1 + 10%)",
    badge: "2:1 + 10% Reducer",
    ratioText: "2 Parts Clear Base : 1 Part Hardener : 10% Reducer",
    desc: "Industry benchmark for high-gloss depth and flake suspension.",
    components: [
      { role: "clear_base", name: "2K High-Solids Clear Base Resin", ratioParts: 20, density: 0.99, sku: "KE-CLEAR-BASE" },
      { role: "hardener", name: "2K Urethane Hardener / Activator", ratioParts: 10, density: 1.02, sku: "KE-CLEAR-ACT" },
      { role: "reducer", name: "Universal Reactive Reducer", ratioParts: 3, density: 0.85, sku: "KE-REDUCER" }
    ]
  },
  {
    id: "1k_solvent",
    name: "1K Solvent Intercoat Clear (Basecoat Blender)",
    shortName: "1K Intercoat Clear (1:1)",
    badge: "1:1 Ratio",
    ratioText: "1 Part 1K Intercoat Binder : 1 Part Universal Reducer",
    desc: "Rapid flash-off for tapeouts, multi-color panels & graphics.",
    components: [
      { role: "clear_base", name: "1K Solvent Intercoat Clear Binder", ratioParts: 1, density: 0.94, sku: "FK-1K-BINDER" },
      { role: "reducer", name: "Universal Solvent Reducer", ratioParts: 1, density: 0.85, sku: "FK-SOLV-RED" }
    ]
  },
  {
    id: "fk50_water",
    name: "Flake King FK50 Waterborne Flake Carrier",
    shortName: "FK50 Waterborne (RTS)",
    badge: "Ready to Spray",
    ratioText: "100% Aqueous Polyurethane-Acrylic Dispersion (Ready to Spray)",
    desc: "Non-hazardous aqueous carrier with zero solvent attack.",
    components: [
      { role: "carrier", name: "Flake King FK50 Waterborne Carrier", ratioParts: 1, density: 1.02, sku: "FK50-500ML" }
    ]
  },
  {
    id: "launchpad_base",
    name: "LaunchPad™ Matched Optical Base System",
    shortName: "LaunchPad™ Base (1:1)",
    badge: "1:1 Base : Reducer",
    ratioText: "1 Part LaunchPad™ Basecoat : 1 Part Universal Reducer",
    desc: "Coarse metallic groundcoat cutting flake usage by 50%.",
    components: [
      { role: "basecoat", name: "LaunchPad™ Optical Groundcoat Base", ratioParts: 1, density: 0.96, sku: "LP-BASE" },
      { role: "reducer", name: "Universal Solvent Reducer", ratioParts: 1, density: 0.85, sku: "FK-SOLV-RED" }
    ]
  }
];

/**
 * Mix Calculator System Formula definitions for Flake King products
 */
export const FLAKE_KING_MIXING_SYSTEMS = [
  {
    id: "flake_king_wet_002",
    ratioId: "pearls",
    isFlakeSystem: true,
    name: "Flake King Wet Spray — Dry Pearls / Micas (10–60 µm)",
    badge: "10–60 Micron Pearl/Mica",
    category: "Metal Flake Wet Mix",
    ratioText: "Complete Finish Ratio (10–50g/L RTS in 2K Clear or 1K Intercoat)",
    gunRecommendation: "Spray Gun 1.2mm – 1.4mm @ 18–22 PSI",
    parts: [
      { role: "clear_base", name: "2K High-Solids Clear Base Resin", ratio: 20, defaultDensity: 0.99 },
      { role: "hardener", name: "2K Urethane Hardener / Activator", ratio: 10, defaultDensity: 1.02 },
      { role: "reducer", name: "Universal Reactive Reducer", ratio: 3, defaultDensity: 0.85 },
      { role: "flake", name: "Flake King Dry Pearl / Mica Powder", ratio: 25, defaultDensity: 1.35 }
    ],
    description: "Wet spraying formulation for Dry Pearls & Micas (10–60µm). Complete ratios dependent upon finish level. 2 wet coats clear burial."
  },
  {
    id: "flake_king_wet_004",
    ratioId: "micro",
    isFlakeSystem: true,
    name: "Flake King Wet Spray — Micro Flake (.004\" / ~100 µm)",
    badge: "100 Micron Micro Flake",
    category: "Metal Flake Wet Mix",
    ratioText: "Complete Finish Ratio (20–90g/L RTS in 2K Clear or 1K Intercoat)",
    gunRecommendation: "Spray Gun 1.3mm – 1.4mm @ 20–24 PSI",
    parts: [
      { role: "clear_base", name: "2K High-Solids Clear Base Resin", ratio: 20, defaultDensity: 0.99 },
      { role: "hardener", name: "2K Urethane Hardener / Activator", ratio: 10, defaultDensity: 1.02 },
      { role: "reducer", name: "Universal Reactive Reducer", ratio: 3, defaultDensity: 0.85 },
      { role: "flake", name: "Flake King .004\" Micro Flake", ratio: 50, defaultDensity: 1.38 }
    ],
    description: "Wet spraying formulation for Micro .004\" (100µm) flake. Complete ratios dependent upon finish level. 2–3 coats clear burial."
  },
  {
    id: "flake_king_wet_008",
    ratioId: "mini",
    isFlakeSystem: true,
    name: "Flake King Wet Spray — Mini Flake (.008\" / ~200 µm)",
    badge: "200 Micron Mini Flake",
    category: "Metal Flake Wet Mix",
    ratioText: "Complete Finish Ratio (30–120g/L RTS in 2K Clear or 1K Intercoat)",
    gunRecommendation: "Spray Gun 1.5mm – 1.8mm @ 22–26 PSI",
    parts: [
      { role: "clear_base", name: "2K High-Solids Clear Base Resin", ratio: 20, defaultDensity: 0.99 },
      { role: "hardener", name: "2K Urethane Hardener / Activator", ratio: 10, defaultDensity: 1.02 },
      { role: "reducer", name: "Universal Reactive Reducer", ratio: 3, defaultDensity: 0.85 },
      { role: "flake", name: "Flake King .008\" Mini Flake", ratio: 70, defaultDensity: 1.38 }
    ],
    description: "The custom industry benchmark. Complete ratios dependent upon finish level (Light Scatter, Medium Custom, Heavy Flake-Out, LaunchPad). 3 coats HS 2K clear burial."
  },
  {
    id: "flake_king_wet_015",
    ratioId: "standard",
    isFlakeSystem: true,
    name: "Flake King Wet Spray — Standard Flake (.015\" / ~400 µm)",
    badge: "400 Micron Standard Flake",
    category: "Metal Flake Wet Mix",
    ratioText: "Complete Finish Ratio (40–150g/L RTS in 2K Clear or 1K Intercoat)",
    gunRecommendation: "Spray Gun 1.8mm – 2.2mm @ 24–28 PSI",
    parts: [
      { role: "clear_base", name: "2K High-Solids Clear Base Resin", ratio: 20, defaultDensity: 0.99 },
      { role: "hardener", name: "2K Urethane Hardener / Activator", ratio: 10, defaultDensity: 1.02 },
      { role: "reducer", name: "Universal Reactive Reducer", ratio: 3, defaultDensity: 0.85 },
      { role: "flake", name: "Flake King .015\" Standard Flake", ratio: 85, defaultDensity: 1.38 }
    ],
    description: "Classic American sparkle. Complete ratios dependent upon finish level (Golden Ratio: 100g Jar / 1L RTS in 2K Clear). 4 coats HS 2K clear burial."
  },
  {
    id: "flake_king_wet_025",
    ratioId: "bass_boat",
    isFlakeSystem: true,
    name: "Flake King Wet Spray — Bass Boat Flake (.025\" / ~630 µm)",
    badge: "630 Micron Bass Boat Flake",
    category: "Metal Flake Wet Mix",
    ratioText: "Complete Finish Ratio (50–180g/L RTS in 2K Clear or 1K Intercoat)",
    gunRecommendation: "Atawi × Iwata 2.5mm–3.5mm Agitator Gun or FK Dry Gun",
    parts: [
      { role: "clear_base", name: "2K High-Solids Clear Base Resin", ratio: 20, defaultDensity: 0.99 },
      { role: "hardener", name: "2K Urethane Hardener / Activator", ratio: 10, defaultDensity: 1.02 },
      { role: "reducer", name: "Universal Reactive Reducer", ratio: 3, defaultDensity: 0.85 },
      { role: "flake", name: "Flake King .025\" Bass Boat Flake", ratio: 105, defaultDensity: 1.38 }
    ],
    description: "Chunky facets for maximum light reflection. Complete ratios dependent upon finish level. 5–6 coats HS clear across 2 sessions."
  },
  {
    id: "flake_king_wet_040",
    ratioId: "monster",
    isFlakeSystem: true,
    name: "Flake King Dry System — Monster Flake (.040\"+ / 1000 µm+)",
    badge: "1000 Micron Monster Flake",
    category: "Metal Flake Wet Mix",
    ratioText: "3.5mm Agitator Gun or Dry Gun Recommended (10–15 PSI into wet clear)",
    gunRecommendation: "Atawi × Iwata 3.5mm Agitator Gun or FK Dry Gun (10–15 PSI)",
    parts: [
      { role: "clear_base", name: "2K Wet Clear Intercoat Carrier (Clear Base)", ratio: 20, defaultDensity: 0.99 },
      { role: "hardener", name: "2K Urethane Hardener", ratio: 10, defaultDensity: 1.02 },
      { role: "reducer", name: "Universal Reactive Reducer", ratio: 3, defaultDensity: 0.85 },
      { role: "flake", name: "Flake King .040\" Monster Flake (Shot Dry)", ratio: 150, defaultDensity: 1.38 }
    ],
    description: "Mosaic-like reflections. Wet spraying causes clogging and edge-stacking. Shoot dry at 10–15 PSI into wet clearcoat."
  }
];
