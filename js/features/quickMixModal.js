import { calculateMixingRecipe } from '../mixingEngine.js';
import { 
  FLAKE_KING_WET_MIX_RATIOS, 
  FLAKE_KING_CARRIER_SYSTEMS, 
  FLAKE_KING_FINISH_LEVELS 
} from '../../data/flake_king_tds.js';

const SYSTEM_TO_RATIO_ID = {
  flake_king_wet_002: 'pearls',
  flake_king_wet_004: 'micro',
  flake_king_wet_008: 'mini',
  flake_king_wet_015: 'standard',
  flake_king_wet_025: 'bass_boat',
  flake_king_wet_040: 'monster'
};

const FINISH_LEVELS = FLAKE_KING_FINISH_LEVELS;

const FINISH_LEVEL_LABELS = {
  lightScatter: 'Light Scatter',
  mediumCustom: 'Medium Custom',
  heavyFlakeOut: 'Heavy Flake-Out',
  launchPadBase: 'LaunchPad™ Base'
};

export class QuickMixModal {
  constructor(appRef) {
    this.app = appRef;
    this.currentFinishLevel = this.app.currentFlakeFinishLevel || 'mediumCustom';
    this.currentCarrierSystem = this.app.currentFlakeCarrier || '2k_clear';
    this.currentMatchedKit = null;
  }

  setup() {
    const modal = document.getElementById('modal-quick-mix');
    if (!modal) return;

    this.app.addSafeListener('btn-close-quick-mix-modal', 'click', () => this.closeQuickMixModal());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.closeQuickMixModal();
    });

    this.app.addSafeListener('input-modal-total-volume', 'input', () => this.updateModalCalculation());
    this.app.addSafeListener('select-modal-volume-unit', 'change', () => this.updateModalCalculation());
    this.app.addSafeListener('btn-modal-add-matched-kit', 'click', () => this.addMatchedKitToCart());

    this.app.addSafeListener('btn-modal-download-tds', () => {
      if (this.app.selectedSystem) this.app.downloadSystemTDS(this.app.selectedSystem);
    });
    this.app.addSafeListener('btn-modal-download-sds', () => {
      if (this.app.selectedSystem) this.app.downloadSystemSDS(this.app.selectedSystem);
    });

    if (typeof window !== 'undefined') {
      window.setQuickMixVolumePreset = (vol, unit) => this.setQuickMixVolumePreset(vol, unit);
      window.setFlakeFinishLevel = (level) => this.setFlakeFinishLevel(level);
      window.setFlakeCarrierSystem = (carrier) => this.setFlakeCarrierSystem(carrier);
    }
  }

  setQuickMixVolumePreset(vol, unit = 'ml') {
    const volInput = document.getElementById('input-modal-total-volume');
    const unitSelect = document.getElementById('select-modal-volume-unit');
    if (unitSelect) unitSelect.value = unit;
    if (volInput) volInput.value = vol;

    document.querySelectorAll('.quick-mix-preset-btn').forEach(btn => {
      const bVol = parseFloat(btn.getAttribute('data-vol'));
      const bUnit = btn.getAttribute('data-unit') || 'ml';
      if (bVol === parseFloat(vol) && bUnit === unit) {
        btn.classList.add('border-red-500/80', 'bg-red-950/40', 'text-white', 'shadow-[0_0_8px_rgba(220,38,38,0.25)]');
        btn.classList.remove('bg-[#1c1c22]', 'border-white/10', 'text-neutral-300');
      } else {
        btn.classList.remove('border-red-500/80', 'bg-red-950/40', 'text-white', 'shadow-[0_0_8px_rgba(220,38,38,0.25)]');
        btn.classList.add('bg-[#1c1c22]', 'border-white/10', 'text-neutral-300');
      }
    });

    this.updateModalCalculation();
  }

  setFlakeCarrierSystem(carrierId) {
    this.currentCarrierSystem = carrierId;
    this.app.currentFlakeCarrier = carrierId;
    if (this.app.selectedSystem && this.app.selectedSystem.id.startsWith('flake_king_')) {
      this.app.selectedSystem.carrierSystem = carrierId;
    }
    this.updateModalCalculation();
    if (this.app.mixingScaleUI && typeof this.app.mixingScaleUI.renderFlakeFinishLevelUI === 'function') {
      this.app.mixingScaleUI.renderFlakeFinishLevelUI();
      this.app.mixingScaleUI.updateCalculation();
    }
  }

  setFlakeFinishLevel(levelKey) {
    if (!this.app.selectedSystem || !this.app.selectedSystem.id.startsWith('flake_king_')) return;
    this.currentFinishLevel = levelKey;
    this.app.currentFlakeFinishLevel = levelKey;
    this.app.selectedSystem.finishLevel = levelKey;
    
    this.updateModalCalculation();
    if (this.app.mixingScaleUI && typeof this.app.mixingScaleUI.renderFlakeFinishLevelUI === 'function') {
      this.app.mixingScaleUI.renderFlakeFinishLevelUI();
      this.app.mixingScaleUI.updateCalculation();
    }
  }

  renderFlakeFinishLevelUI() {
    const container = document.getElementById('modal-flake-finish-selector');
    const buttonsContainer = document.getElementById('quick-mix-finish-buttons');
    const carrierContainer = document.getElementById('modal-carrier-buttons');
    const noteEl = document.getElementById('modal-finish-level-note');
    const carrierDescEl = document.getElementById('modal-carrier-badge-desc');
    const finishRateBadge = document.getElementById('modal-finish-rate-badge');

    if (!container) return;

    const sys = this.app.selectedSystem;
    if (!sys || !sys.id.startsWith('flake_king_')) {
      container.classList.add('hidden');
      return;
    }

    container.classList.remove('hidden');
    const ratioId = SYSTEM_TO_RATIO_ID[sys.id] || 'mini';
    const spec = FLAKE_KING_WET_MIX_RATIOS.find(r => r.id === ratioId);

    // 1. Render Carrier System Buttons
    if (carrierContainer) {
      carrierContainer.innerHTML = '';
      FLAKE_KING_CARRIER_SYSTEMS.forEach(carrier => {
        const isActive = this.currentCarrierSystem === carrier.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `p-2.5 rounded border text-left transition-all cursor-pointer ${
          isActive 
            ? 'border-sky-500 bg-sky-950/50 text-white shadow-[0_0_12px_rgba(14,165,233,0.3)] ring-1 ring-sky-500/50' 
            : 'border-white/10 bg-[#16161a] text-neutral-300 hover:border-sky-500/40 hover:text-white'
        }`;
        btn.innerHTML = `
          <div class="flex items-center justify-between mb-1">
            <span class="font-bold text-xs ${isActive ? 'text-sky-300' : 'text-neutral-200'} uppercase">${carrier.shortName || carrier.name}</span>
            <span class="text-[9px] px-1.5 py-0.5 rounded ${isActive ? 'bg-sky-500/30 text-sky-200' : 'bg-neutral-800 text-neutral-400'} font-mono font-semibold">${carrier.badge}</span>
          </div>
          <div class="text-[10px] ${isActive ? 'text-neutral-300' : 'text-neutral-400'} truncate">${carrier.ratioText}</div>
        `;
        btn.addEventListener('click', () => {
          this.setFlakeCarrierSystem(carrier.id);
        });
        carrierContainer.appendChild(btn);
      });
    }

    const activeCarrier = FLAKE_KING_CARRIER_SYSTEMS.find(c => c.id === this.currentCarrierSystem) || FLAKE_KING_CARRIER_SYSTEMS[0];
    if (carrierDescEl && activeCarrier) {
      carrierDescEl.textContent = activeCarrier.ratioText;
    }

    // 2. Monster Flake (Dry Only) Handling
    if (!spec || ratioId === 'monster') {
      if (buttonsContainer) {
        buttonsContainer.innerHTML = `
          <div class="col-span-2 sm:col-span-4 p-3 rounded bg-amber-950/20 border border-amber-500/30 text-amber-300 text-xs leading-relaxed">
            <strong>Dry Gun Application Only:</strong> Monster Flake (.040"+ / 1000µm+) must be fluidized dry via Flake King Dry Guns (10–15 PSI) into wet clear. Conventional wet spraying causes severe fluid nozzle bridging and spitting.
          </div>
        `;
      }
      if (noteEl) {
        noteEl.innerHTML = `<span><strong>Application:</strong> Flake King Dry Gun (FOM500 / 1000) • 10–15 PSI into wet clear</span><span class="text-amber-400 font-bold">Clearcoat Burial: 6+ coats</span>`;
      }
      return;
    }

    if (!this.currentFinishLevel) {
      this.currentFinishLevel = this.app.currentFlakeFinishLevel || 'mediumCustom';
    }

    const modalSlider = document.getElementById('input-modal-flake-finish-slider');
    const currentKey = this.currentFinishLevel;
    const activeIndex = FINISH_LEVELS.findIndex(l => l.key === currentKey);

    if (modalSlider && activeIndex !== -1) {
      modalSlider.value = activeIndex;
    }

    FINISH_LEVELS.forEach((level, idx) => {
      const lbl = document.getElementById(`modal-slider-label-${idx}`);
      if (lbl) {
        if (idx === activeIndex) {
          lbl.className = 'text-amber-300 font-bold transition-colors';
        } else {
          lbl.className = 'text-neutral-500 transition-colors';
        }
      }
    });

    if (modalSlider && !modalSlider._hasListener) {
      modalSlider._hasListener = true;
      modalSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        const targetLevel = FINISH_LEVELS[val];
        if (targetLevel) {
          this.setFlakeFinishLevel(targetLevel.key);
        }
      });
    }

    // 3. Render Finish Level Cards
    if (buttonsContainer) {
      buttonsContainer.innerHTML = '';
      FINISH_LEVELS.forEach(level => {
        const data = spec[level.key];
        if (!data) return;
        const isActive = this.currentFinishLevel === level.key;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `p-3 rounded text-left border transition-all cursor-pointer flex flex-col justify-between ${
          isActive 
            ? 'border-amber-500 bg-amber-950/50 text-white shadow-[0_0_12px_rgba(245,158,11,0.25)] ring-1 ring-amber-500/50' 
            : 'border-white/10 bg-[#16161a] text-neutral-300 hover:border-amber-500/40 hover:text-white'
        }`;
        btn.innerHTML = `
          <div class="flex items-center justify-between text-[10px] mb-1.5 w-full">
            <span class="font-bold uppercase tracking-wider ${isActive ? 'text-amber-300' : 'text-neutral-300'}">${level.label}</span>
            <span class="text-[9px] px-1.5 py-0.5 rounded ${isActive ? 'bg-amber-500/30 text-amber-200' : 'bg-neutral-800 text-neutral-400'} font-semibold">${level.badge}</span>
          </div>
          <div class="font-bold text-sm ${isActive ? 'text-white' : 'text-neutral-200'} mb-0.5">${data.perLiter} / 1L RTS</div>
          <div class="text-[10px] text-neutral-400 font-mono mb-1">Cup (500ml): <strong class="${isActive ? 'text-white' : 'text-neutral-300'}">${data.perCup}</strong></div>
          <div class="text-[10px] ${isActive ? 'text-amber-200/90' : 'text-neutral-500'} italic leading-snug">${level.desc}</div>
        `;
        btn.addEventListener('click', () => {
          this.setFlakeFinishLevel(level.key);
        });
        buttonsContainer.appendChild(btn);
      });
    }

    const currentFinishData = spec[this.currentFinishLevel];
    if (finishRateBadge && currentFinishData) {
      finishRateBadge.textContent = `${currentFinishData.perLiter} / 1L RTS (${currentFinishData.perCup} per Cup)`;
    }

    if (noteEl) {
      noteEl.innerHTML = `
        <span class="text-neutral-300 flex items-center gap-1.5"><span class="material-symbols-outlined text-[15px] text-sky-400">tune</span> <strong>Gun Setup:</strong> ${spec.minGunTip} @ ${spec.psiRange}</span>
        <span class="text-amber-400 font-medium flex items-center gap-1.5"><span class="material-symbols-outlined text-[15px] text-amber-400">layers</span> <strong>Clearcoat Burial:</strong> ${spec.clearcoatBurial}</span>
      `;
    }
  }

  openQuickMixModal(systemId) {
    if (systemId && systemId.startsWith('flake_king_')) {
      if (this.app.openFlakeTDSModal) {
        this.app.openFlakeTDSModal('guide');
        return;
      }
    }
    const activeProd = this.app.activeModalProduct;
    if (!systemId && activeProd) {
      const isFlake = activeProd.category === 'Dry Metal Flake (Glitter)' || activeProd.category === 'Metal Flake' || activeProd.brand === 'Flake King' || (activeProd.name || '').toLowerCase().includes('flake');
      if (isFlake && this.app.openFlakeTDSModal) {
        this.app.openFlakeTDSModal('guide');
        return;
      }
    }
    if (systemId) {
      this.app.onSystemChange(systemId);
    } else {
      this.app.renderSystemsDropdown();
      this.updateModalCalculation();
    }
    const modal = document.getElementById('modal-quick-mix');
    if (!modal) return;
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  closeQuickMixModal() {
    const modal = document.getElementById('modal-quick-mix');
    if (modal) modal.classList.remove('active');
    if (!document.querySelector('.modal-overlay.active')) {
      document.body.classList.remove('modal-open');
    }
  }

  updateModalCalculation() {
    this.renderFlakeFinishLevelUI();

    const volInput = document.getElementById('input-modal-total-volume');
    const unitSelect = document.getElementById('select-modal-volume-unit');
    let vol = parseFloat(volInput ? volInput.value : 140) || 140;
    const unit = unitSelect ? unitSelect.value : 'ml';

    if (unit === 'floz') vol = vol * 29.5735;
    else if (unit === 'pt') vol = vol * 473.176;
    else if (unit === 'qt') vol = vol * 946.353;

    if (this.app.selectedSystem && this.app.selectedSystem.id.startsWith('flake_king_')) {
      this.app.selectedSystem.carrierSystem = this.currentCarrierSystem || '2k_clear';
      this.app.selectedSystem.finishLevel = this.currentFinishLevel || 'mediumCustom';
    }

    const recipe = calculateMixingRecipe(this.app.selectedSystem, vol, this.app.selectedColors);

    const ratioBadge = document.getElementById('modal-ratio-badge');
    if (ratioBadge && recipe) {
      ratioBadge.innerHTML = `
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block mr-1"></span>
        <span>Ratio: <strong class="text-white font-bold">${recipe.ratioText}</strong></span>
      `;
    }

    const tbody = document.getElementById('modal-recipe-table-body');
    if (!tbody || !recipe) return;
    tbody.innerHTML = '';

    const steps = recipe.steps || recipe.components || [];
    steps.forEach((step, index) => {
      const name = step.componentName || step.name;
      const weight = step.targetWeightGrams !== undefined ? step.targetWeightGrams : (step.individualWeightGrams || 0);
      const cumulative = step.cumulativeWeightGrams || 0;
      const ratioLabel = step.ratioText || (step.ratioParts ? `${step.ratioParts} Parts` : '');

      const tr = document.createElement('tr');
      tr.className = 'hover:bg-white/[0.03] transition-colors';
      tr.innerHTML = `
        <td class="py-2.5 px-3">
          <span class="w-6 h-5 rounded bg-neutral-800 text-neutral-300 font-mono text-[10px] font-bold inline-flex items-center justify-center border border-white/10">0${index + 1}</span>
        </td>
        <td class="py-2.5 px-3">
          <div class="font-semibold text-white text-xs">${name}</div>
          ${ratioLabel ? `<span class="text-[10px] text-neutral-400 font-mono">${ratioLabel}</span>` : ''}
        </td>
        <td class="py-2.5 px-3 text-right text-neutral-300 font-mono text-xs">${step.percentage}%</td>
        <td class="py-2.5 px-3 text-right text-neutral-400 font-mono text-xs">${Math.round(step.volumeMl)} mL</td>
        <td class="py-2.5 px-3 text-right text-neutral-300 font-mono text-xs font-semibold">${weight.toFixed(1)} g</td>
        <td class="py-2.5 px-3 text-right">
          <span class="inline-block px-2.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 font-mono font-bold text-xs tracking-tight shadow-[0_0_8px_rgba(34,197,94,0.15)]">${cumulative.toFixed(1)} g</span>
        </td>
      `;
      tbody.appendChild(tr);
    });

    this.updateMatchedKitCard(this.app.selectedSystem, vol);
  }

  getAssetPath(localPath, themeFilename) {
    if (typeof window !== 'undefined' && window.Shopify) {
      const initialImg = document.getElementById('modal-matched-kit-image');
      if (initialImg && initialImg.src && initialImg.src.includes('/assets/')) {
        const parts = initialImg.src.split('/assets/');
        if (parts.length > 1) {
          const queryPart = parts[1].includes('?') ? '?' + parts[1].split('?')[1] : '';
          return parts[0] + '/assets/' + themeFilename + queryPart;
        }
      }
    }
    return localPath;
  }

  updateMatchedKitCard(system, volumeMl) {
    const card = document.getElementById('modal-matched-kit-card');
    if (!card) return;

    const imgEl = document.getElementById('modal-matched-kit-image');
    const titleEl = document.getElementById('modal-matched-kit-title');
    const scopeEl = document.getElementById('modal-matched-kit-scope');
    const priceEl = document.getElementById('modal-matched-kit-price');
    const vatEl = document.getElementById('modal-matched-kit-vat');
    const tradeEl = document.getElementById('modal-matched-kit-trade');

    const isUK = !this.app.selectedCountry || this.app.selectedCountry.currency === 'GBP' || this.app.shopifyCartManager?.activeCurrency === 'GBP';
    const curSymbol = isUK ? '£' : '€';

    const isFlake = system && (system.id?.startsWith('flake_king_') || system.category === 'Metal Flake');

    if (isFlake) {
      if (volumeMl <= 420) {
        this.currentMatchedKit = {
          type: 'flake_bundle',
          sku: 'FKS0120030',
          title: 'Flake King Show Krome Flake (30g) + FK50 Binder (500ml)',
          scope: 'Airbrush Murals & Helmets (Up to 500 mL)',
          priceGbp: 20.33,
          priceEur: 23.90,
          image: this.getAssetPath('assets/images/flakes/fk-2610.jpg', 'flake-king-orange-mixed-set.jpg'),
          bundledItems: [
            {
              sku: 'FKS0120030',
              title: 'Show Krome Metal Flake (30g Jar - Gun Mount)',
              priceGbp: 11.08,
              priceEur: 13.03,
              retailPriceGbp: 11.08,
              retailPriceEur: 13.03,
              quantity: 1,
              variantDetails: '30g Gun Mount Jar • Lab Matched'
            },
            {
              sku: 'FK50500',
              title: 'FK50 Surface Binder (500ml)',
              priceGbp: 9.25,
              priceEur: 10.87,
              retailPriceGbp: 9.25,
              retailPriceEur: 10.87,
              quantity: 1,
              variantDetails: '500ml Bottle • Wet Flake Carrier'
            }
          ]
        };
      } else {
        this.currentMatchedKit = {
          type: 'flake_bundle',
          sku: 'FKS01200100',
          title: 'Flake King Show Krome Flake (100g) + FK50 Binder (1000ml)',
          scope: 'Car Panels & Respray (Up to 1000 mL)',
          priceGbp: 48.63,
          priceEur: 57.20,
          image: this.getAssetPath('assets/images/flakes/fk-2610.jpg', 'flake-king-orange-mixed-set.jpg'),
          bundledItems: [
            {
              sku: 'FKS01200100',
              title: 'Show Krome Metal Flake (100g Jar - Trade Refill)',
              priceGbp: 33.63,
              priceEur: 39.55,
              retailPriceGbp: 33.63,
              retailPriceEur: 39.55,
              quantity: 1,
              variantDetails: '100g Trade Jar • Lab Matched'
            },
            {
              sku: 'FK501000',
              title: 'FK50 Surface Binder (1000ml)',
              priceGbp: 15.00,
              priceEur: 17.65,
              retailPriceGbp: 15.00,
              retailPriceEur: 17.65,
              quantity: 1,
              variantDetails: '1000ml Bottle • Wet Flake Carrier'
            }
          ]
        };
      }
    } else {
      // Default: KromaEdge Mirror Chrome Kit
      if (volumeMl <= 140) {
        this.currentMatchedKit = {
          sku: 'KE-MIRROR-140G',
          title: 'KromaEdge Mirror System Small Kit (140g)',
          scope: 'Motorcycle Tank & 2 Helmets (140 mL)',
          priceGbp: 235.00,
          priceEur: 276.47,
          image: this.getAssetPath('assets/images/kroma-detail-skull.jpg', 'kroma-detail-skull.jpg')
        };
      } else if (volumeMl <= 440) {
        this.currentMatchedKit = {
          sku: 'KE-MIRROR-420G',
          title: 'KromaEdge Mirror System Medium Kit (420g)',
          scope: 'Full Motorcycle Tins & Fenders (420 mL)',
          priceGbp: 640.00,
          priceEur: 752.94,
          image: this.getAssetPath('assets/images/kroma-helmet-mirror.jpg', 'kroma-helmet-mirror.jpg')
        };
      } else if (volumeMl <= 1360) {
        this.currentMatchedKit = {
          sku: 'KE-MIRROR-1260G',
          title: 'KromaEdge Mirror System Large Kit (1,260g)',
          scope: 'Car Panels / Chopper / Sculptures (1260 mL)',
          priceGbp: 1450.00,
          priceEur: 1705.88,
          image: this.getAssetPath('assets/images/kroma-silver-surfer-wave.webp', 'kroma-skull-studio-dark.jpg')
        };
      } else if (volumeMl <= 2700) {
        this.currentMatchedKit = {
          sku: 'KE-MIRROR-2520G',
          title: 'KromaEdge Mirror System X-Large Kit (2,520g)',
          scope: 'Multiple Automotive Panels / Full Chopper (2520 mL)',
          priceGbp: 2550.00,
          priceEur: 3000.00,
          image: this.getAssetPath('assets/images/kroma-surfer-front-studio.webp', 'kroma-skull-studio-dark.jpg')
        };
      } else {
        this.currentMatchedKit = {
          sku: 'KE-MIRROR-10080G',
          title: 'KromaEdge Mirror System Ultra XL Kit (10,080g)',
          scope: 'Full Vehicle Respray / Studio Volumes (10,080 mL)',
          priceGbp: 9250.00,
          priceEur: 10882.35,
          image: this.getAssetPath('assets/images/kroma-surfer-front-studio.webp', 'kroma-skull-studio-dark.jpg')
        };
      }
    }

    const kit = this.currentMatchedKit;
    const net = isUK ? kit.priceGbp : kit.priceEur;
    const incVat = net * 1.20;

    if (titleEl) titleEl.textContent = kit.title;
    if (scopeEl) scopeEl.textContent = kit.scope;
    if (priceEl) priceEl.textContent = `${curSymbol}${incVat.toFixed(2)}`;
    if (vatEl) vatEl.textContent = 'inc. 20% VAT';
    if (tradeEl) tradeEl.textContent = `Trade Net: ${curSymbol}${net.toFixed(2)}`;
    if (imgEl && kit.image) {
      imgEl.src = kit.image;
    }
  }

  addMatchedKitToCart() {
    if (!this.currentMatchedKit) {
      const volInput = document.getElementById('input-modal-total-volume');
      const vol = parseFloat(volInput ? volInput.value : 140) || 140;
      this.updateMatchedKitCard(this.app.selectedSystem, vol);
    }
    const kit = this.currentMatchedKit;
    if (!kit) return;

    const btn = document.getElementById('btn-modal-add-matched-kit');
    const label = document.getElementById('btn-modal-add-matched-kit-label');
    const originalLabel = label ? label.textContent : 'ADD MATCHED KIT TO CART';

    // 1. Add to cart manager
    if (this.app.shopifyCartManager) {
      if (kit.bundledItems && kit.bundledItems.length > 0) {
        kit.bundledItems.forEach(item => {
          this.app.shopifyCartManager.addItem(item);
        });
      } else {
        this.app.shopifyCartManager.addItem({
          sku: kit.sku,
          title: kit.title,
          priceGbp: kit.priceGbp,
          priceEur: kit.priceEur,
          retailPriceGbp: kit.priceGbp,
          retailPriceEur: kit.priceEur,
          quantity: 1,
          variantDetails: kit.scope || 'Calibrated Formulation Kit'
        });
      }
    }

    // 2. Feedback animation
    if (btn) {
      btn.classList.remove('bg-[#dc2626]', 'hover:bg-[#b91c1c]');
      btn.classList.add('bg-emerald-600', 'hover:bg-emerald-500');
    }
    if (label) {
      label.textContent = '✓ ADDED TO CART — OPENING CART...';
    }

    // 3. Close modal and open cart drawer
    setTimeout(() => {
      this.closeQuickMixModal();
      if (typeof this.app.openCartDrawer === 'function') {
        this.app.openCartDrawer();
      }

      // Reset button after close
      setTimeout(() => {
        if (btn) {
          btn.classList.remove('bg-emerald-600', 'hover:bg-emerald-500');
          btn.classList.add('bg-[#dc2626]', 'hover:bg-[#b91c1c]');
        }
        if (label) {
          label.textContent = originalLabel;
        }
      }, 500);
    }, 450);
  }
}
