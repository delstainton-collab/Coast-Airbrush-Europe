// Coast Airbrush Europe - Mixing Calculator, Recipe Engine & Scale Assistant
// Extracted per Anti-God Monolith Architecture Skill (Laws 2 & 4)

import { calculateMixingRecipe } from '../mixingEngine.js?v=20260909_calc_engine';
import { ECOM_CATALOG } from '../../data/full_ecom_catalog.js';
import { FLAKE_KING_WET_MIX_RATIOS, FLAKE_KING_CARRIER_SYSTEMS } from '../../data/flake_king_tds.js';

const SYSTEM_TO_RATIO_ID = {
  flake_king_wet_002: 'pearls',
  flake_king_wet_004: 'micro',
  flake_king_wet_008: 'mini',
  flake_king_wet_015: 'standard',
  flake_king_wet_025: 'bass_boat',
  flake_king_wet_040: 'monster'
};

const FINISH_LEVELS = [
  { key: 'lightScatter', label: '1. Light Scatter', badge: 'Subtle Sparkle', desc: '10–15% coverage. Basecoat visible, gentle glimmer halo.' },
  { key: 'mediumCustom', label: '2. Medium Custom', badge: 'Show Standard', desc: '~80% show coverage. Classic custom candy/pearl depth.' },
  { key: 'heavyFlakeOut', label: '3. Heavy Flake-Out', badge: 'Full Saturation', desc: '100% full coverage. Complete opaque glitter-bomb.' },
  { key: 'launchPadBase', label: '4. LaunchPad™ Base', badge: 'Optical Bridge', desc: 'Matched metallic basecoat. Requires 50% less flake.' }
];

const FINISH_LEVEL_LABELS = {
  lightScatter: 'Light Scatter',
  mediumCustom: 'Medium Custom',
  heavyFlakeOut: 'Heavy Flake-Out',
  launchPadBase: 'LaunchPad™ Base'
};

export class MixingScaleUI {
  constructor(appRef) {
    this.app = appRef;
  }

  get currentCatalog() { return this.app.currentCatalog; }
  get selectedSystem() { return this.app.selectedSystem; }
  set selectedSystem(val) { this.app.selectedSystem = val; }
  get selectedColors() { return this.app.selectedColors; }
  set selectedColors(val) { this.app.selectedColors = val; }
  get totalMlNeeded() { return this.app.totalMlNeeded; }
  set totalMlNeeded(val) { this.app.totalMlNeeded = val; }
  get currentRecipe() { return this.app.currentRecipe; }
  set currentRecipe(val) { this.app.currentRecipe = val; }
  get currentScaleStepIndex() { return this.app.currentScaleStepIndex; }
  set currentScaleStepIndex(val) { this.app.currentScaleStepIndex = val; }
  get _manualVolumeOverride() { return this.app._manualVolumeOverride; }
  set _manualVolumeOverride(val) { this.app._manualVolumeOverride = val; }

  renderSystemsDropdown() {
    const select = document.getElementById('select-mixing-system');
    const grid = document.getElementById('mixing-systems-grid');
    const modalGrid = document.getElementById('modal-mixing-systems-grid');

    if (select && this.currentCatalog?.mixingSystems) {
      select.innerHTML = '';
      this.currentCatalog.mixingSystems.forEach(sys => {
        const opt = document.createElement('option');
        opt.value = sys.id;
        opt.textContent = `${sys.name} (${sys.ratioText})`;
        select.appendChild(opt);
      });
      if (this.selectedSystem) {
        select.value = this.selectedSystem.id;
      }
    }

    const renderCardGrid = (container, isModal = false) => {
      if (!container || !this.currentCatalog?.mixingSystems) return;
      container.innerHTML = '';
      this.currentCatalog.mixingSystems.forEach(sys => {
        const isSelected = this.selectedSystem && sys.id === this.selectedSystem.id;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `p-3 text-left border rounded transition-all duration-150 cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
          isSelected 
            ? 'bg-gradient-to-br from-red-950/40 via-[#18181d] to-[#141418] border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.25),inset_0_0_0_1px_rgba(220,38,38,0.4)]' 
            : 'bg-[#16161a] border-[#27272a] hover:border-neutral-500 hover:bg-[#1a1a20]'
        }`;
        card.innerHTML = `
          <div class="flex items-center justify-between mb-1.5 w-full">
            <span class="font-mono text-[9px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded ${
              isSelected 
                ? 'bg-red-500/20 text-red-400 border border-red-500/40' 
                : 'bg-neutral-800 text-neutral-400 border border-white/5'
            }">
              ${sys.badge || 'FORMULA'}
            </span>
            ${isSelected ? '<span class="material-symbols-outlined text-red-500 text-[18px]">check_circle</span>' : ''}
          </div>
          <div class="font-headline text-xs ${isSelected ? 'text-white' : 'text-neutral-200 group-hover:text-white'} uppercase font-bold leading-tight mb-1">
            ${sys.name.split('(')[0].trim()}
          </div>
          <div class="font-mono text-[10px] ${isSelected ? 'text-amber-300 font-semibold' : 'text-neutral-400 group-hover:text-amber-300/90 font-medium'} flex items-center gap-1.5">
            <span class="text-neutral-500 text-[9px] font-bold">RATIO:</span>
            <span>${sys.ratioText}</span>
          </div>
        `;
        card.addEventListener('click', () => {
          if (isModal && sys.id.startsWith('flake_king_')) {
            if (this.app.closeQuickMixModal) this.app.closeQuickMixModal();
            if (this.app.openFlakeTDSModal) {
              this.app.openFlakeTDSModal('guide');
              return;
            }
          }
          this.onSystemChange(sys.id);
        });
        container.appendChild(card);
      });
    };

    renderCardGrid(grid, false);
    renderCardGrid(modalGrid, true);

    this.updateSystemDescription();
    this.renderFlakeFinishLevelUI();
  }

  updateSystemDescription() {
    const desc = document.getElementById('system-description');
    const badge = document.getElementById('formula-ratio-badge');
    const modalRatioBadge = document.getElementById('modal-ratio-badge');

    if (desc && this.selectedSystem) {
      const isChrome = this.selectedSystem.id === 'kroma_edge_mirror_chrome';
      const isClear = this.selectedSystem.id.includes('clear');
      
      let nozzleGuide = 'Airbrush 0.3mm-0.5mm @ 25-35 PSI | Mini/HVLP Gun 0.8mm-1.3mm';
      let cureGuide = 'Air cure 24-36h @ 20°C / Force bake 60°C for 30 min';
      
      if (isChrome) {
        nozzleGuide = 'Airbrush 0.3mm-0.5mm @ 25-45 PSI | Mini Gun 0.8mm-1.2mm @ 1.2-1.5 Bar';
        cureGuide = 'Air cure min 36 hours @ >68°F (20°C) before dedicated clearcoat';
      } else if (isClear) {
        nozzleGuide = 'HVLP 1.2mm-1.4mm @ 1.8-2.2 Bar | Airbrush 0.5mm';
        cureGuide = 'Dust free 15-20 min. Polishable after 12h air cure / 30 min @ 60°C';
      }

      // Calculate Real-World Coverage for the current total volume
      const totalMl = this.totalMlNeeded || 140;
      // Coverage benchmark: ~30 mL (1 fl oz) covers 1.0 sq ft (0.093 m²) in 1 continuous wet coat
      const sqftCoverage = (totalMl / 30).toFixed(1);
      const sqmCoverage = (totalMl / 322).toFixed(2);
      
      let coverageContext = `${sqftCoverage} sq ft (~1-2 Helmets / Motorcycle Tank)`;
      if (totalMl < 70) {
        coverageContext = `${sqftCoverage} sq ft (Precision graphics & spot murals)`;
      } else if (totalMl >= 350 && totalMl < 900) {
        coverageContext = `${sqftCoverage} sq ft (Full motorcycle kit / Car bonnet)`;
      } else if (totalMl >= 900) {
        coverageContext = `${sqftCoverage} sq ft (Multiple automotive panels / large show parts)`;
      }

      desc.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
          <!-- Coverage Indicator -->
          <div class="bg-surface p-3 border border-secondary/60 rounded flex items-center gap-3">
            <div class="w-9 h-9 rounded bg-emerald-950/60 border border-emerald-500/60 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <span class="material-symbols-outlined text-lg">square_foot</span>
            </div>
            <div>
              <span class="text-[10px] text-secondary uppercase font-bold block">Live Batch Coverage:</span>
              <span class="text-white font-bold text-sm block">${sqftCoverage} sq ft <span class="text-xs text-emerald-400 font-normal">(${sqmCoverage} m²)</span></span>
              <span class="text-[10px] text-neutral-400 block truncate">${coverageContext}</span>
            </div>
          </div>

          <!-- Application Tooling -->
          <div class="bg-surface p-3 border border-secondary/60 rounded flex items-center gap-3">
            <div class="w-9 h-9 rounded bg-sky-950/60 border border-sky-500/60 flex items-center justify-center text-sky-400 flex-shrink-0">
              <span class="material-symbols-outlined text-lg">precision_manufacturing</span>
            </div>
            <div>
              <span class="text-[10px] text-secondary uppercase font-bold block">Recommended Equipment:</span>
              <span class="text-white font-bold text-xs block">${nozzleGuide.split('|')[0]}</span>
              <span class="text-[10px] text-neutral-400 block">${nozzleGuide.split('|')[1] || 'Standard 1/4" Inlet'}</span>
            </div>
          </div>

          <!-- Cure & Flash Profile -->
          <div class="bg-surface p-3 border border-secondary/60 rounded flex items-center gap-3">
            <div class="w-9 h-9 rounded bg-amber-950/60 border border-amber-500/60 flex items-center justify-center text-amber-400 flex-shrink-0">
              <span class="material-symbols-outlined text-lg">timer</span>
            </div>
            <div>
              <span class="text-[10px] text-secondary uppercase font-bold block">Flash &amp; Cure Time:</span>
              <span class="text-white font-bold text-xs block">${cureGuide.split('before')[0]}</span>
              <span class="text-[10px] text-neutral-400 block">${isChrome ? 'Single continuous wet coat' : '10 min flash between coats'}</span>
            </div>
          </div>
        </div>
      `;
    }

    const currentRatio = (this.currentRecipe && this.currentRecipe.ratioText) || this.selectedSystem?.ratioText || '';
    if (badge && this.selectedSystem) {
      badge.textContent = `Ratio: ${currentRatio}`;
    }
    if (modalRatioBadge && this.selectedSystem) {
      modalRatioBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block mr-1.5"></span><span>Ratio: <strong class="text-white font-bold">${currentRatio}</strong></span>`;
    }
  }

  setFlakeCarrierSystem(carrierId) {
    if (!this.selectedSystem || !this.selectedSystem.id.startsWith('flake_king_')) return;
    this.app.currentFlakeCarrierSystem = carrierId;
    if (this.app.quickMixModal) {
      this.app.quickMixModal.currentCarrierSystem = carrierId;
    }
    this.selectedSystem.carrierSystem = carrierId;
    this.updateCalculation();
    this.renderFlakeFinishLevelUI();
    if (typeof this.app.updateModalCalculation === 'function') {
      this.app.updateModalCalculation();
    }
  }

  setFlakeFinishLevel(levelKey) {
    if (!this.selectedSystem || !this.selectedSystem.id.startsWith('flake_king_')) return;
    this.app.currentFlakeFinishLevel = levelKey;
    if (this.app.quickMixModal) {
      this.app.quickMixModal.currentFinishLevel = levelKey;
    }
    this.selectedSystem.finishLevel = levelKey;
    const ratioId = SYSTEM_TO_RATIO_ID[this.selectedSystem.id];
    const spec = FLAKE_KING_WET_MIX_RATIOS.find(r => r.id === ratioId);
    if (spec && spec[levelKey] && spec[levelKey].defaultGramsL !== undefined) {
      const gramsL = spec[levelKey].defaultGramsL;
      if (this.selectedSystem.parts && this.selectedSystem.parts[1]) {
        this.selectedSystem.parts[1].ratio = gramsL;
        const levelLabel = FINISH_LEVEL_LABELS[levelKey] || levelKey;
        this.selectedSystem.ratioText = `${gramsL}g Flake : 1000ml Clear (${levelLabel})`;
      }
    }
    this.updateCalculation();
    this.renderFlakeFinishLevelUI();
    if (typeof this.app.updateModalCalculation === 'function') {
      this.app.updateModalCalculation();
    }
  }

  renderFlakeFinishLevelUI() {
    const container = document.getElementById('calc-flake-finish-selector');
    if (!container) return;

    const sys = this.selectedSystem;
    if (!sys || !sys.id.startsWith('flake_king_')) {
      container.classList.add('hidden');
      return;
    }

    container.classList.remove('hidden');
    const ratioId = SYSTEM_TO_RATIO_ID[sys.id];
    const spec = FLAKE_KING_WET_MIX_RATIOS.find(r => r.id === ratioId);
    const buttonsContainer = document.getElementById('calc-finish-buttons');
    const carrierContainer = document.getElementById('calc-carrier-buttons');
    const carrierDescEl = document.getElementById('calc-carrier-badge-desc');
    const noteEl = document.getElementById('calc-finish-level-note');
    const slider = document.getElementById('input-flake-finish-slider');

    // 1. Render Carrier System Buttons
    if (!this.app.currentFlakeCarrierSystem) {
      this.app.currentFlakeCarrierSystem = '2k_clear';
    }

    if (carrierContainer) {
      carrierContainer.innerHTML = '';
      FLAKE_KING_CARRIER_SYSTEMS.forEach(carrier => {
        const isActive = this.app.currentFlakeCarrierSystem === carrier.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `p-3 rounded border text-left transition-all cursor-pointer ${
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

    const activeCarrier = FLAKE_KING_CARRIER_SYSTEMS.find(c => c.id === this.app.currentFlakeCarrierSystem) || FLAKE_KING_CARRIER_SYSTEMS[0];
    if (carrierDescEl && activeCarrier) {
      carrierDescEl.textContent = activeCarrier.ratioText;
    }

    // 2. Monster Flake Handling
    if (!spec || ratioId === 'monster') {
      if (buttonsContainer) {
        buttonsContainer.innerHTML = `
          <div class="col-span-1 sm:col-span-2 lg:col-span-4 p-3 rounded bg-amber-950/20 border border-amber-500/30 text-amber-300 text-xs">
            <strong>Dry Gun Application Only:</strong> Monster Flake (.040"+ / 1000µm+) must be fluidized dry via Flake King Dry Guns (10–15 PSI) into wet clear. Conventional wet spraying causes nozzle bridging and spitting.
          </div>
        `;
      }
      if (slider && slider.parentElement && slider.parentElement.parentElement) {
        slider.parentElement.parentElement.classList.add('hidden');
      }
      if (noteEl) {
        noteEl.innerHTML = `<span><strong>System:</strong> Flake King Dry Gun (FOM500 / 1000) • 10–15 PSI</span><span class="text-amber-400 font-bold">Clearcoat Burial: 6+ coats</span>`;
      }
      return;
    }

    if (slider && slider.parentElement && slider.parentElement.parentElement) {
      slider.parentElement.parentElement.classList.remove('hidden');
    }

    if (!this.app.currentFlakeFinishLevel) {
      this.app.currentFlakeFinishLevel = 'mediumCustom';
    }

    const currentKey = this.app.currentFlakeFinishLevel;
    const activeIndex = FINISH_LEVELS.findIndex(l => l.key === currentKey);
    if (slider && activeIndex !== -1) {
      slider.value = activeIndex;
    }

    // Update slider label highlights
    FINISH_LEVELS.forEach((level, idx) => {
      const lbl = document.getElementById(`slider-label-${idx}`);
      if (lbl) {
        if (idx === activeIndex) {
          lbl.className = 'text-amber-300 font-bold transition-colors';
        } else {
          lbl.className = 'text-neutral-500 transition-colors';
        }
      }
    });

    if (slider && !slider._hasListener) {
      slider._hasListener = true;
      slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        const targetLevel = FINISH_LEVELS[val];
        if (targetLevel) {
          this.setFlakeFinishLevel(targetLevel.key);
        }
      });
    }

    if (buttonsContainer) {
      buttonsContainer.innerHTML = '';
      FINISH_LEVELS.forEach((level) => {
        const data = spec[level.key];
        if (!data) return;
        const isActive = currentKey === level.key;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `p-3.5 rounded text-left border transition-all cursor-pointer flex flex-col justify-between ${
          isActive 
            ? 'border-amber-500 bg-amber-950/40 text-white shadow-[0_0_12px_rgba(245,158,11,0.25)] ring-1 ring-amber-500/50' 
            : 'border-white/10 bg-[#16161a] text-neutral-300 hover:border-amber-500/40 hover:text-white'
        }`;
        card.innerHTML = `
          <div class="flex items-center justify-between text-[10px] mb-1.5 w-full">
            <span class="font-bold uppercase tracking-wider ${isActive ? 'text-amber-300' : 'text-neutral-300'}">${level.label}</span>
            <span class="text-[9px] px-1.5 py-0.5 rounded ${isActive ? 'bg-amber-500/30 text-amber-200' : 'bg-neutral-800 text-neutral-400'} font-semibold">${level.badge}</span>
          </div>
          <div class="font-bold text-sm ${isActive ? 'text-white' : 'text-neutral-100'} mb-1">${data.perLiter} / 1L RTS</div>
          <div class="text-[10px] text-neutral-400 font-mono mb-1.5">Cup (500ml): <strong class="${isActive ? 'text-white' : 'text-neutral-300'}">${data.perCup}</strong></div>
          <div class="text-[10px] ${isActive ? 'text-amber-200/80' : 'text-neutral-500'} italic leading-snug">${level.desc}</div>
        `;
        card.addEventListener('click', () => {
          this.setFlakeFinishLevel(level.key);
        });
        buttonsContainer.appendChild(card);
      });
    }

    if (noteEl) {
      noteEl.innerHTML = `
        <span class="text-neutral-300 flex items-center gap-1.5"><span class="material-symbols-outlined text-[15px] text-sky-400">tune</span> <strong>Gun Setup:</strong> ${spec.minGunTip} @ ${spec.psiRange}</span>
        <span class="text-amber-400/90 font-medium flex items-center gap-1.5"><span class="material-symbols-outlined text-[15px] text-amber-400">layers</span> <strong>Clearcoat Burial:</strong> ${spec.clearcoatBurial}</span>
      `;
    }
  }

  onSystemChange(systemId) {
    this._manualVolumeOverride = false;
    this.selectedSystem = this.currentCatalog?.mixingSystems?.find(s => s.id === systemId) || (this.currentCatalog?.mixingSystems ? this.currentCatalog.mixingSystems[0] : null);
    const select = document.getElementById('select-mixing-system');
    if (select && this.selectedSystem) select.value = this.selectedSystem.id;
    this.renderSystemsDropdown();
    this.updateCalculation();
    if (typeof this.app.updateModalCalculation === 'function') {
      this.app.updateModalCalculation();
    }
    if (typeof this.app.updateEstimatorCalculation === 'function') {
      this.app.updateEstimatorCalculation();
    }
    if (typeof this.app.renderApplicationGuide === 'function') {
      this.app.renderApplicationGuide();
    }
    if (typeof this.app.updateTopcoatCalculation === 'function') {
      this.app.updateTopcoatCalculation();
    }
  }

  setMixVolumePreset(vol, unit = 'ml') {
    this._manualVolumeOverride = true;
    const volInput = document.getElementById('input-total-volume');
    const unitSelect = document.getElementById('select-volume-unit');
    if (unitSelect) unitSelect.value = unit;
    if (volInput) volInput.value = vol;
    this.updateCalculation();
  }

  renderColorSwatches() {
    const container = document.getElementById('swatch-container');
    if (!container) return;
    container.innerHTML = '';

    const products = this.currentCatalog?.products || this.currentCatalog?.colors || ECOM_CATALOG.slice(0, 16);
    products.forEach(prod => {
      const item = document.createElement('div');
      item.className = 'swatch-item';
      item.innerHTML = `
        <div class="swatch-preview-box" style="background-color: ${prod.hex || '#d32f2f'};"></div>
        <div class="font-headline text-xs text-on-surface truncate">${prod.name}</div>
        <div class="font-mono text-[10px] text-secondary">${prod.sku || ''}</div>
      `;
      item.addEventListener('click', () => {
        document.querySelectorAll('.swatch-item').forEach(s => s.classList.remove('selected'));
        item.classList.add('selected');
        this.selectedColors['base'] = prod;
        this.updateCalculation();
      });
      container.appendChild(item);
    });
  }

  configureKromaEdgeInMixLab() {
    const system = this.currentCatalog?.mixingSystems?.find(s => s.id === 'kroma_edge_mirror_chrome') || (this.currentCatalog?.mixingSystems ? this.currentCatalog.mixingSystems[0] : null);
    if (system) {
      this.selectedSystem = system;
      const select = document.getElementById('select-mixing-system');
      if (select) select.value = system.id;
    }
    this.app.switchTab('tab-calculator', 'view-calculator');
    this.onSystemChange(system ? system.id : undefined);
  }

  mixThisProduct(product) {
    this.selectedColors['base'] = product;
    this.app.switchTab('tab-calculator', 'view-calculator');
    this.updateCalculation();
    if (typeof this.app.updateEstimatorCalculation === 'function') {
      this.app.updateEstimatorCalculation();
    }
  }

  updateCalculation() {
    const volInput = document.getElementById('input-total-volume');
    const unitSelect = document.getElementById('select-volume-unit');
    
    let vol = parseFloat(volInput ? volInput.value : 500) || 500;
    const unit = unitSelect ? unitSelect.value : 'ml';

    if (unit === 'floz') vol = vol * 29.5735;
    else if (unit === 'pt') vol = vol * 473.176;
    else if (unit === 'qt') vol = vol * 946.353;

    this.totalMlNeeded = vol;
    if (this.selectedSystem) {
      if (this.selectedSystem.id && this.selectedSystem.id.startsWith('flake_king_')) {
        this.selectedSystem.carrierSystem = this.app.currentFlakeCarrierSystem || '2k_clear';
        this.selectedSystem.finishLevel = this.app.currentFlakeFinishLevel || 'mediumCustom';
      }
      this.currentRecipe = calculateMixingRecipe(this.selectedSystem, this.totalMlNeeded, this.selectedColors);
    }

    this.updateSystemDescription();
    this.renderRecipeTable();
  }

  renderRecipeTable() {
    const tbody = document.getElementById('recipe-table-body');
    if (!tbody || !this.currentRecipe) return;
    tbody.innerHTML = '';

    const steps = this.currentRecipe.steps || this.currentRecipe.components || [];
    steps.forEach((step, index) => {
      const name = step.componentName || step.name;
      const sku = step.productSku || step.sku || 'COAST-MIX';
      const weight = step.targetWeightGrams !== undefined ? step.targetWeightGrams : (step.individualWeightGrams || 0);
      const cumulative = step.cumulativeWeightGrams || 0;
      const ratioLabel = step.ratioText || (step.ratioParts ? `${step.ratioParts} Parts` : '');

      const tr = document.createElement('tr');
      tr.className = 'hover:bg-white/[0.02] transition-colors';
      tr.innerHTML = `
        <td class="py-2.5 px-3"><span class="inline-flex items-center justify-center w-5 h-5 rounded bg-neutral-800 text-neutral-300 font-mono text-[10px] font-bold border border-white/10">${index + 1}</span></td>
        <td class="py-2.5 px-3">
          <div class="font-bold text-white text-xs">${name}</div>
          ${ratioLabel ? `<div class="text-[10px] text-neutral-400 font-mono">${ratioLabel}</div>` : ''}
        </td>
        <td class="py-2.5 px-3 text-neutral-400 font-mono text-[11px]">${sku}</td>
        <td class="py-2.5 px-3 text-red-400 font-bold">${step.percentage}%</td>
        <td class="py-2.5 px-3 text-neutral-300">${Math.round(step.volumeMl)} mL</td>
        <td class="py-2.5 px-3 text-neutral-200 font-semibold">${weight.toFixed(1)} g</td>
        <td class="py-2.5 px-3 font-bold text-emerald-400 font-mono">${cumulative.toFixed(1)} g</td>
      `;
      tbody.appendChild(tr);
    });
  }

  openScaleMode() {
    this.app.switchTab('tab-scale', 'view-scale');
    this.initScaleAssistant();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  initScaleAssistant() {
    this.currentScaleStepIndex = 0;
    this.renderScaleStep();
  }

  renderScaleStep() {
    if (!this.currentRecipe) {
      this.updateCalculation();
    }
    const steps = this.currentRecipe ? (this.currentRecipe.steps || this.currentRecipe.components || []) : [];
    if (steps.length === 0) return;

    const step = steps[this.currentScaleStepIndex];
    if (!step) return;

    const name = step.componentName || step.name;
    const sku = step.productSku || step.sku || 'Direct Add';
    const weight = step.targetWeightGrams !== undefined ? step.targetWeightGrams : (step.individualWeightGrams || 0);
    const cumulative = step.cumulativeWeightGrams || 0;

    const digitsEl = document.getElementById('scale-target-digits');
    const titleEl = document.getElementById('scale-step-title');
    const compEl = document.getElementById('scale-current-component');
    const weightEl = document.getElementById('scale-step-weight');

    if (digitsEl) digitsEl.textContent = `${cumulative.toFixed(1)} g`;
    if (titleEl) titleEl.textContent = `STEP ${this.currentScaleStepIndex + 1} OF ${steps.length}: POUR TO TARGET`;
    if (compEl) compEl.textContent = `${name} (${sku})`;
    if (weightEl) weightEl.textContent = `+${weight.toFixed(1)} g`;
  }

  prevScaleStep() {
    if (this.currentScaleStepIndex > 0) {
      this.currentScaleStepIndex--;
      this.renderScaleStep();
    }
  }

  nextScaleStep() {
    const steps = this.currentRecipe ? (this.currentRecipe.steps || this.currentRecipe.components || []) : [];
    if (this.currentScaleStepIndex < steps.length - 1) {
      this.currentScaleStepIndex++;
      this.renderScaleStep();
    } else {
      if (this.app.showToast) {
        this.app.showToast("✅ Mix Complete! All scale target weights reached.", "success");
      }
    }
  }
}
