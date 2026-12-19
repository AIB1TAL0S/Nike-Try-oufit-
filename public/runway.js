(() => {
  'use strict';

  const STORAGE_KEY = 'runway-styling-bag-v3';
  const ASSET_BASE = 'https://reel-ref-try-the-look.vercel.app/';
  const ALLOWED_HOST = 'nike-makknzjs.myshopify.com';

  const NATIVE_CATALOG = {
    source: 'https://nike-makknzjs.myshopify.com/pages/runway',
    looks: [
      {
        name: 'The City Edit',
        description: 'A charcoal knit and easy denim.',
        image: `${ASSET_BASE}assets/original-look-1.webp`,
        products: ['tatum-5-orbit-copy', 'tshirt', 'sweatshirt'],
      },
      {
        name: 'Gallery Opening',
        description: 'A clean white tee and relaxed denim.',
        image: `${ASSET_BASE}assets/original-look-5.webp`,
        products: ['tatum-5-orbit', 'hoodie-black', 'tshirt'],
      },
      {
        name: 'Gallery Opening',
        description: 'Olive knitwear. A grounded palette.',
        image: `${ASSET_BASE}assets/original-look-4.webp`,
        products: ['sweatshirt-plus', 'tatum-5-orbit', 'tshirt'],
      },
      {
        name: 'Studio Day',
        description: 'Black, white and laid-back denim.',
        image: `${ASSET_BASE}assets/original-look-6.webp`,
        products: ['hoodie-black', 'tatum-5-orbit-copy', 'tshirt'],
      },
      {
        name: 'Studio Day',
        description: 'Burgundy layers. A tailored perspective.',
        image: `${ASSET_BASE}assets/original-look-3.webp`,
        products: ['sweatshirt', 'tatum-5-orbit', 'tshirt'],
      },
      {
        name: 'Studio Day',
        description: 'A grey crew and your favourite denim.',
        image: `${ASSET_BASE}assets/original-look-2.webp`,
        products: ['hoodie', 'air-jordan-12-retro-copy', 'tshirt'],
      },
    ],
    items: [
      {
        id: 'tatum-5-orbit-copy',
        name: 'Air Jordan 12 Retro',
        type: 'From the original lookbook',
        price: 149.0,
        image: `${ASSET_BASE}assets/source-tatum-5-orbit-copy.webp`,
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015167025457, a: true, o: ['40'] },
          { id: 57015167058225, a: true, o: ['41'] },
          { id: 57015167090993, a: true, o: ['42'] },
          { id: 57015167123761, a: true, o: ['43'] },
          { id: 57015167156529, a: true, o: ['44'] },
          { id: 57015167189297, a: true, o: ['45'] },
          { id: 57015167222065, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy',
      },
      {
        id: 'tshirt',
        name: 'Tshirt',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}assets/source-tshirt.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582001, a: true, o: ['S'] },
          { id: 56835911614769, a: true, o: ['L'] },
          { id: 56835911647537, a: true, o: ['M'] },
          { id: 56835911680305, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'sweatshirt',
        name: 'Sweatshirt',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}assets/source-sweatshirt.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835806396721, a: true, o: ['S'] },
          { id: 56835806429489, a: true, o: ['L'] },
          { id: 56835806462257, a: true, o: ['M'] },
          { id: 56835806495025, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt',
      },
      {
        id: 'tatum-5-orbit',
        name: 'Tatum 5 Orbit',
        type: 'From the original lookbook',
        price: 149.0,
        image: `${ASSET_BASE}assets/source-tatum-5-orbit.webp`,
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015166730545, a: true, o: ['40'] },
          { id: 57015166763313, a: true, o: ['41'] },
          { id: 57015166796081, a: true, o: ['42'] },
          { id: 57015166828849, a: true, o: ['43'] },
          { id: 57015166861617, a: true, o: ['44'] },
          { id: 57015166894385, a: true, o: ['45'] },
          { id: 57015166927153, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit',
      },
      {
        id: 'hoodie-black',
        name: 'Hoodie Black',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}assets/source-hoodie-black.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836251681073, a: true, o: ['S'] },
          { id: 56836251713841, a: true, o: ['L'] },
          { id: 56836251746609, a: true, o: ['M'] },
          { id: 56836251779377, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/hoodie-black',
      },
      {
        id: 'sweatshirt-plus',
        name: 'Sweatshirt Plus',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}assets/source-sweatshirt-plus.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836143743281, a: true, o: ['S'] },
          { id: 56836143776049, a: true, o: ['L'] },
          { id: 56836143808817, a: true, o: ['M'] },
          { id: 56836143841585, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt-plus',
      },
      {
        id: 'hoodie',
        name: 'Hoodie',
        type: 'From the original lookbook',
        price: 199.0,
        image: `${ASSET_BASE}assets/source-hoodie.webp`,
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836002185521, a: true, o: ['S'] },
          { id: 56836002218289, a: true, o: ['L'] },
          { id: 56836002251057, a: true, o: ['M'] },
          { id: 56836002283825, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/hoodie',
      },
      {
        id: 'air-jordan-12-retro-copy',
        name: 'Luka 5',
        type: 'From the original lookbook',
        price: 149.0,
        image: `${ASSET_BASE}assets/source-air-jordan-12-retro-copy.webp`,
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015176364337, a: true, o: ['40'] },
          { id: 57015176397105, a: true, o: ['41'] },
          { id: 57015176429873, a: true, o: ['42'] },
          { id: 57015176462641, a: true, o: ['43'] },
          { id: 57015176495409, a: true, o: ['44'] },
          { id: 57015176528177, a: true, o: ['45'] },
          { id: 57015176560945, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy',
      },
    ],
  };

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const mod = (v, n) => ((v % n) + n) % n;
  const fmtUSD = (val) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  /* =====================================================================
     Local Styling Bag
     ===================================================================== */
  const Bag = (() => {
    let entries = [];
    let catalogCache = null;
    let toastTimer = null;

    const statusEl = document.getElementById('bag-status');
    const dialogEl = document.getElementById('bag-dialog');
    const openBtn = document.getElementById('open-bag');
    const closeBtn = document.getElementById('close-bag');
    const itemsEl = document.getElementById('bag-items');
    const totalEl = document.getElementById('bag-total');
    const exportBtn = document.getElementById('export-bag');

    function validateCatalog(data) {
      if (!data || !Array.isArray(data.items)) {
        throw new Error('The product list is unavailable.');
      }
      const byVariant = new Map();
      for (const item of data.items) {
        if (
          typeof item.id !== 'string' ||
          typeof item.name !== 'string' ||
          typeof item.price !== 'number' ||
          !Number.isFinite(item.price) ||
          item.price < 0 ||
          !Array.isArray(item.variants)
        ) {
          throw new Error('The product list is unavailable.');
        }
        for (const v of item.variants) {
          if (
            !Number.isSafeInteger(v.id) ||
            typeof v.a !== 'boolean' ||
            !Array.isArray(v.o) ||
            !v.o.every((o) => typeof o === 'string')
          ) {
            throw new Error('The product list is unavailable.');
          }
          byVariant.set(v.id, { item, variant: v });
        }
      }
      return { raw: data, byVariant };
    }

    async function loadCatalog() {
      if (catalogCache) return catalogCache;
      try {
        catalogCache = validateCatalog(NATIVE_CATALOG);
        return catalogCache;
      } catch (err) {
        if (err && err.message === 'The product list is unavailable.') throw err;
        throw new Error('The product list could not load.');
      }
    }

    function loadEntries() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
          .filter(
            (e) =>
              e &&
              Number.isSafeInteger(e.id) &&
              Number.isSafeInteger(e.quantity) &&
              e.quantity >= 1 &&
              e.quantity <= 20
          )
          .slice(0, 50)
          .map((e) => ({ id: e.id, quantity: e.quantity }));
      } catch {
        return [];
      }
    }

    function saveEntries() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      } catch {
        // Ignore storage errors
      }
    }

    function updateCounters() {
      const total = entries.reduce((sum, e) => sum + e.quantity, 0);
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = String(total);
      });
    }

    function toast(msg) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.add('is-on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        statusEl.classList.remove('is-on');
      }, 2500);
    }

    function assertAllowedUrl(urlStr) {
      const parsed = new URL(urlStr);
      if (parsed.hostname !== ALLOWED_HOST) {
        throw new Error('Invalid product link host.');
      }
      return parsed.href;
    }

    async function render() {
      updateCounters();
      if (!itemsEl || !totalEl || !exportBtn) return;
      let catalog;
      try {
        catalog = await loadCatalog();
      } catch (err) {
        itemsEl.innerHTML = '';
        const p = document.createElement('p');
        p.className = 'bag-note';
        p.textContent = err.message;
        itemsEl.appendChild(p);
        totalEl.textContent = '';
        exportBtn.disabled = true;
        return;
      }

      const validEntries = entries.filter((e) => catalog.byVariant.has(e.id));
      itemsEl.innerHTML = '';

      if (validEntries.length === 0) {
        const p = document.createElement('p');
        p.className = 'bag-note';
        p.textContent = 'Your styling bag is empty. Choose a size beside a piece to save it.';
        itemsEl.appendChild(p);
        totalEl.textContent = '';
        exportBtn.disabled = true;
        return;
      }

      let subtotal = 0;
      for (const entry of validEntries) {
        const { item, variant } = catalog.byVariant.get(entry.id);
        const safeUrl = assertAllowedUrl(item.url);
        subtotal += item.price * entry.quantity;

        const row = document.createElement('div');
        row.className = 'bag-row';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.loading = 'lazy';
        img.decoding = 'async';

        const details = document.createElement('div');
        const h3 = document.createElement('h3');
        h3.textContent = item.name;
        const meta = document.createElement('p');
        meta.textContent = `Size ${variant.o.join(' / ')} · Quantity ${entry.quantity} · ${fmtUSD(item.price)}`;
        const link = document.createElement('a');
        link.href = safeUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'View original piece ↗';
        details.append(h3, meta, link);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = '×';
        removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
        removeBtn.addEventListener('click', () => {
          entries = entries.filter((e) => e.id !== entry.id);
          saveEntries();
          render();
        });

        row.append(img, details, removeBtn);
        itemsEl.appendChild(row);
      }

      totalEl.textContent = `Reference subtotal ${fmtUSD(subtotal)}`;
      exportBtn.disabled = false;
    }

    async function add(items) {
      const catalog = await loadCatalog();
      if (!Array.isArray(items) || items.length === 0) {
        throw new Error('Please choose an available size.');
      }
      for (const req of items) {
        const match = catalog.byVariant.get(Number(req.id));
        if (!match || !match.variant.a) {
          throw new Error('Please choose an available size.');
        }
      }
      for (const req of items) {
        const id = Number(req.id);
        const qty = clamp(Number(req.quantity) || 1, 1, 20);
        const existing = entries.find((e) => e.id === id);
        if (existing) {
          existing.quantity = Math.min(20, existing.quantity + qty);
        } else if (entries.length < 50) {
          entries.push({ id, quantity: qty });
        }
      }
      saveEntries();
      await render();
      toast(items.length === 1 ? 'Piece saved to your styling bag' : 'Look saved to your styling bag');
    }

    async function exportShortlist() {
      const catalog = await loadCatalog();
      const parts = [
        'RUNWAY — STYLING SHORTLIST',
        'Reference prices; no order or payment has been placed.',
        '',
      ];
      for (const entry of entries) {
        const match = catalog.byVariant.get(entry.id);
        if (!match) continue;
        const { item, variant } = match;
        parts.push(
          `${item.name} · Size ${variant.o.join(' / ')} · Quantity ${entry.quantity}\n${assertAllowedUrl(item.url)}`
        );
      }
      const blob = new Blob([parts.join('\n\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'runway-outfit-shortlist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    entries = loadEntries();
    updateCounters();

    if (openBtn && dialogEl) {
      openBtn.addEventListener('click', async () => {
        await render();
        if (typeof dialogEl.showModal === 'function') {
          dialogEl.showModal();
        }
      });
    }
    if (closeBtn && dialogEl) {
      closeBtn.addEventListener('click', () => dialogEl.close());
    }
    if (dialogEl) {
      dialogEl.addEventListener('click', (e) => {
        const rect = dialogEl.getBoundingClientRect();
        const outside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (outside) dialogEl.close();
      });
    }
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        exportShortlist().catch(() => {});
      });
    }

    return { add, render };
  })();

  /* =====================================================================
     <runway-section> Custom Element
     ===================================================================== */
  const COPIED_VARS = [
    '--rw-panel',
    '--rw-text',
    '--rw-muted',
    '--rw-line',
    '--rw-accent',
    '--rw-on-accent',
    '--rw-btn-bg',
    '--rw-btn-fg',
    '--rw-btn-radius',
    '--rw-pill-radius',
    '--rw-bar-r',
    '--rw-thumb-radius',
    '--rw-pt-size',
    '--rw-price',
    '--rw-opt',
    '--rw-ease',
    '--rw-ease-sheet',
    '--rw-ease-spring',
  ];

  class RunwaySection extends HTMLElement {
    connectedCallback() {
      if (this._init) return;
      this._init = true;

      this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      this.mobileMQ = window.matchMedia('(max-width: 749px)');

      this.stage = this.querySelector('[data-rw-stage]');
      this.actorsEl = this.querySelector('[data-rw-actors]');
      this.heroesEl = this.querySelector('[data-rw-heroes]');
      this.liveEl = this.querySelector('[data-rw-live]');
      this.piecesEl = this.querySelector('[data-rw-pieces]');
      this.panelEl = this.querySelector('.rw__panel');
      this.autoBtn = this.querySelector('[data-rw-auto]');
      this.cursorEl = this.querySelector('[data-rw-cursor]');
      this.lbEl = this.querySelector('[data-rw-lb]');
      this.lbStage = this.querySelector('[data-rw-lb-stage]');
      this.lbKicker = this.querySelector('[data-rw-lb-kicker]');
      this.lbName = this.querySelector('[data-rw-lb-name]');

      this.ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
      this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
      this.heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
      this.n = this.heroes.length;

      // Config
      this.autoplayCfg = this.dataset.autoplay === 'true';
      this.speed = Math.max(1000, parseInt(this.dataset.speed || '5000', 10));
      this.mHeightVh = clamp(parseFloat(this.dataset.mheightVh || '109'), 50, 120);
      this.msgChoose = this.dataset.msgChoose || 'Pick a size for: [items]';
      this.msgError = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      this.msgSoldout = this.dataset.msgSoldout || 'Sold out';

      // Physics (feel: balanced)
      this.K = 95;
      this.C = 2 * Math.sqrt(this.K);
      this.lag = 0.04;

      // Bodies: clone 0..5 -> 6..11 (N = 12)
      const originals = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      this.N = this.n * Math.ceil(8 / this.n);
      this.bodies = [];

      const startOffset = this.reduced ? 0 : 1.15;
      for (let a = 0; a < this.N; a++) {
        let el;
        if (a < originals.length) {
          el = originals[a];
        } else {
          el = originals[a % originals.length].cloneNode(true);
          el.setAttribute('data-rw-clone', '');
          el.querySelectorAll('img').forEach((img) => img.setAttribute('loading', 'lazy'));
          this.actorsEl.appendChild(el);
        }
        el.dataset.actor = String(a);
        const hit = el.querySelector('[data-rw-go]');
        const img = el.querySelector('img[data-model-image]');
        this.bodies.push({
          a,
          look: a % this.n,
          el,
          hit,
          img,
          w: 300,
          x: a + startOffset,
          g: a + startOffset,
          v: 0,
          from: a + startOffset,
          trip: false,
          lastGoal: a,
          lastBlur: -1,
        });
      }

      // State
      this.index = 0;
      this.target = 0;
      this.cur = -startOffset;
      this.vel = 0;
      this.still = false;
      this.mode = this.mobileMQ.matches ? 'classic' : 'ring';
      this.W = 0;
      this.H = 0;
      this.fs = 1;
      this.unit = 200;
      this.latchedW = 0;
      this.latchedH = 0;

      this.visible = true;
      this.rafId = 0;
      this.lastTime = 0;
      this.playing = false;
      this.panelHover = false;
      this.engaged = false;
      this.zoomed = false;
      this.autoTimer = 0;
      this.lbCloseTimer = 0;
      this.resizeTimer = 0;
      this.wheelAcc = 0;
      this.wheelLock = 0;
      this.dragSuppressUntil = 0;
      this.drag = null;

      this.sheetHost = null;
      this.openSheetPicker = null;
      this.openSheetOrigin = null;
      this.openSheetCard = null;
      this.openSheetBtn = null;

      // Initialize pickers
      this.initPickers();

      // Decode images & probe feet
      this.querySelectorAll('img[data-model-image]').forEach((img) => this.decodeImg(img));
      this.probeFeet();

      // Reveal setup
      this.classList.add('rw--js');
      if (this.reduced) {
        this.classList.add('is-revealed');
      }

      // Custom cursor
      if (this.finePointer && this.cursorEl) {
        this.classList.add('rw--cursor');
        this.initCursor();
      } else if (this.cursorEl) {
        this.cursorEl.remove();
        this.cursorEl = null;
      }

      // Initial measure & render
      this.measure();
      this.setIndex(0, true);
      if (this.reduced) {
        this.cur = this.target;
        this.vel = 0;
        this.bodies.forEach((b) => {
          b.x = b.g = b.lastGoal = mod(b.a - this.target, this.N);
          b.v = 0;
          b.trip = false;
        });
        this.setStill(true);
        this.renderAll();
      } else {
        this.setStill(false);
        this.renderAll();
        this.kick();
      }

      // Bind listeners
      this.bindEvents();

      // Observers
      this.setupObservers();

      // Autoplay
      if (this.autoplayCfg && !this.reduced && !(window.Shopify && window.Shopify.designMode)) {
        this.play(true);
      }
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.rafId);
      cancelAnimationFrame(this.cursorRaf);
      clearTimeout(this.autoTimer);
      clearTimeout(this.lbCloseTimer);
      clearTimeout(this.resizeTimer);
      clearTimeout(this.wheelLock);
      if (this.visObs) this.visObs.disconnect();
      if (this.revObs) this.revObs.disconnect();
      if (this.resizeObs) this.resizeObs.disconnect();
      if (this._cleanupListeners) this._cleanupListeners();
      this.dockAllSheets();
      if (this.sheetHost) {
        this.sheetHost.remove();
        this.sheetHost = null;
      }
    }

    decodeImg(img) {
      if (!img) return;
      const done = () => img.classList.add('is-decoded');
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(done)
          .catch(() => {
            if (img.naturalWidth > 0) done();
            else img.addEventListener('load', done, { once: true });
          });
      } else if (img.complete && img.naturalWidth > 0) {
        done();
      } else {
        img.addEventListener('load', done, { once: true });
      }
    }

    probeFeet() {
      this.heroes.forEach((hero, i) => {
        const url = hero.dataset.probe;
        if (!url) return;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.decoding = 'async';
        img.onload = () => {
          try {
            const w = 48;
            const h = Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * w));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            ctx.drawImage(img, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h).data;
            let lastRow = h - 1;
            let found = false;
            for (let y = h - 1; y >= 0; y--) {
              const rowStart = y * w * 4;
              for (let x = 0; x < w; x++) {
                if (data[rowStart + x * 4 + 3] > 40) {
                  lastRow = y;
                  found = true;
                  break;
                }
              }
              if (found) break;
            }
            const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
            const footStr = foot.toFixed(4);
            hero.style.setProperty('--rw-foot', footStr);
            this.bodies.forEach((b) => {
              if (b.look === i) b.el.style.setProperty('--rw-foot', footStr);
            });
          } catch {
            // Tainted canvas; keep offset 0
          }
        };
        img.src = url;
      });
    }

    measure() {
      const isMobile = this.mobileMQ.matches;
      const newMode = isMobile ? 'classic' : 'ring';
      const switched = newMode !== this.mode;
      this.mode = newMode;

      if (!isMobile) {
        let headerH = 0;
        document
          .querySelectorAll('.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar')
          .forEach((el) => {
            if (!el.contains(this) && el.offsetParent !== null) {
              headerH += el.getBoundingClientRect().height;
            }
          });
        const frameH = Math.max(380, window.innerHeight - headerH);
        this.style.setProperty('--rw-frame-h', `${frameH}px`);
        this.dockAllSheets();
      } else {
        const iw = window.innerWidth;
        const ih = window.innerHeight;
        if (!this.latchedW || iw !== this.latchedW || Math.abs(ih - this.latchedH) >= 160) {
          this.latchedW = iw;
          this.latchedH = ih;
        }
        const frameH = (this.latchedH * this.mHeightVh) / 100;
        this.style.setProperty('--rw-frame-h', `${frameH}px`);
      }

      const rect = this.stage.getBoundingClientRect();
      this.W = Math.max(1, rect.width);
      this.H = Math.max(1, rect.height);

      this.fs = this.mode === 'ring' ? 1.08 : 1;
      this.stage.style.setProperty('--rw-fs', String(this.fs));

      let modelH;
      let hx;
      let hy;
      if (this.mode === 'ring') {
        modelH = Math.max(200, Math.round((this.H - 34 - 18) / 1.08));
        hx = 0.5 * this.W;
        hy = 34;
        this.unit = Math.max(120, 0.3 * this.W);
      } else if (isMobile) {
        modelH = Math.max(200, Math.round(this.H - 24 - 18));
        hx = 0.3 * this.W;
        hy = 22;
        this.unit = Math.max(90, this.W * 0.32 * 1.6);
      } else {
        modelH = Math.max(200, Math.round(this.H - 36 - 18));
        hx = 0.4 * this.W;
        hy = 36;
        this.unit = Math.max(120, this.W * 0.2);
      }

      this.stage.style.setProperty('--rw-model-h', `${modelH}px`);
      this.stage.style.setProperty('--rw-hx', `${hx}px`);
      this.stage.style.setProperty('--rw-hy', `${hy}px`);
      this.style.setProperty('--rw-ax', `${((hx / this.W) * 100).toFixed(2)}%`);

      for (const b of this.bodies) {
        b.w = b.el.offsetWidth || modelH * 0.5625;
      }

      if (switched) {
        this.bodies.forEach((b) => {
          b.x = b.g = b.lastGoal = mod(b.a - this.target, this.N);
          b.v = 0;
          b.trip = false;
        });
        this.cur = this.target;
        this.vel = 0;
        this.setStill(true);
      }

      if (this.zoomed) {
        this.sizeLightboxModel();
      }

      this.renderAll();
      this.kick();
    }

    put(s, x, bottom, scale, opacity, blur, z) {
      let op = opacity;
      const halfW = (s.w * scale) / 2;
      if (x + halfW < -4 || x - halfW > this.W + 4) {
        op = 0;
      }
      const el = s.el;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = op.toFixed(3);
      el.style.zIndex = String(z);
      el.style.visibility = op < 0.01 ? 'hidden' : 'visible';
      el.style.pointerEvents = op < 0.5 ? 'none' : '';

      const b = Math.round(blur * 10) / 10;
      if (b !== s.lastBlur) {
        s.lastBlur = b;
        el.style.filter = b <= 0.05 ? '' : `blur(${b}px)`;
      }
    }

    renderAll() {
      const W = this.W;
      const H = this.H;
      if (!W || !H) return;

      if (this.mode === 'ring') {
        const cx = 0.5 * W;
        const R = 0.62 * W;
        const P = 1.65 * W;
        const floor = H - 34;
        const horizon = 0.36 * H;
        const step = (2 * Math.PI) / this.N;

        for (const s of this.bodies) {
          let phi = ((s.a - this.cur) * step) % (2 * Math.PI);
          if (phi > Math.PI) phi -= 2 * Math.PI;
          if (phi <= -Math.PI) phi += 2 * Math.PI;

          const z = R * (1 - Math.cos(phi));
          const persp = P / (P + z);
          const sl = Math.abs(phi) / step;
          const scale = persp * (1 + (this.fs - 1) * clamp(1 - sl, 0, 1));
          const x = cx + R * Math.sin(phi) * persp;
          const feet = horizon + (floor - horizon) * persp;
          const bottom = H - feet;
          const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
          let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);

          if (this.still && sl < 0.02) {
            opacity = 0;
          }
          const zIdx = Math.round(scale * 1000);
          this.put(s, x, bottom, scale, opacity, blur, zIdx);
        }
      } else {
        // Classic phone (or desktop fallback)
        const isMobile = this.mobileMQ.matches;
        const ax = isMobile ? 0.3 : 0.4;
        const ay = isMobile ? 22 : 36;
        const sx = isMobile ? 0.32 : 0.125;
        const sy = isMobile ? 22 : 58;
        const sr = 0.76;
        const ex = isMobile ? 0.55 : 0.38;
        const d = isMobile ? 4 : 5;

        for (const s of this.bodies) {
          let k = s.x;
          let e = -1;
          const goal = mod(s.a - this.target, this.N);

          if (s.trip) {
            const denom = Math.abs(goal - s.from) || 1;
            const u = clamp(Math.abs(s.x - s.from) / denom, 0, 1);
            if (goal > s.from) {
              if (u < 0.5) e = 2 * u * 1.4;
              else k = goal + 2 * (1 - u);
            } else {
              if (u < 0.5) k = s.from + 2 * u;
              else e = 2 * (1 - u) * 1.4;
            }
          } else if (k < 0) {
            e = Math.min(-k, 1.4);
          }

          if (e >= 0) {
            const x = W * (ax - ex * e);
            const bottom = ay - 22 * e;
            const scale = 1 + 0.14 * e;
            const opacity = Math.max(0, 1 - 1.05 * e);
            const blur = 4 * Math.min(e, 1);
            this.put(s, x, bottom, scale, opacity, blur, 1100);
          } else {
            const x = W * (ax + sx * k);
            const bottom = ay + sy * k;
            const scale = Math.pow(sr, k);
            let opacity = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (d - k));
            if (this.still && Math.abs(k) < 0.02) {
              opacity = 0;
            }
            const blur = Math.min(0.9 * k, 3.2);
            const zIdx = 1000 - Math.round(10 * k);
            this.put(s, x, bottom, scale, opacity, blur, zIdx);
          }
        }
      }
    }

    setStill(val) {
      if (this.still === val) return;
      this.still = val;
      this.classList.toggle('rw--still', val);
    }

    kick() {
      if (this.rafId || !this.visible || document.hidden) return;
      this.lastTime = 0;
      this.rafId = requestAnimationFrame((t) => this.tick(t));
    }

    tick(now) {
      this.rafId = 0;
      if (!this.visible || document.hidden) return;

      const dt = this.lastTime ? Math.min(0.034, (now - this.lastTime) / 1000) : 1 / 60;
      this.lastTime = now;

      let moving = Boolean(this.drag);

      if (this.mode === 'ring') {
        if (this.reduced) {
          this.cur = this.target;
          this.vel = 0;
        } else {
          const h = dt / 3;
          for (let i = 0; i < 3; i++) {
            const acc = -this.K * (this.cur - this.target) - this.C * this.vel;
            this.vel += acc * h;
            this.cur += this.vel * h;
          }
          if (Math.abs(this.cur - this.target) <= 0.0005 && Math.abs(this.vel) <= 0.0005) {
            this.cur = this.target;
            this.vel = 0;
          } else {
            moving = true;
          }
        }
      } else {
        let anyMoving = false;
        const h = dt / 3;
        for (const s of this.bodies) {
          const goal = mod(s.a - this.target, this.N);
          if (this.reduced) {
            s.x = s.g = s.lastGoal = goal;
            s.v = 0;
            s.trip = false;
            continue;
          }
          if (Math.abs(goal - s.lastGoal) > this.N / 2) {
            s.from = s.x;
            s.trip = true;
          }
          s.lastGoal = goal;

          const tau = this.drag
            ? 0.016
            : s.trip
            ? 0.1
            : 0.03 + this.lag * Math.min(goal, 4);
          s.g += (goal - s.g) * (1 - Math.exp(-dt / tau));

          for (let i = 0; i < 3; i++) {
            const acc = -this.K * (s.x - s.g) - this.C * s.v;
            s.v += acc * h;
            s.x += s.v * h;
          }

          if (s.trip && Math.abs(s.x - goal) < 0.02) {
            s.trip = false;
          }

          if (
            Math.abs(s.x - goal) <= 0.0006 &&
            Math.abs(s.g - goal) <= 0.0006 &&
            Math.abs(s.v) <= 0.0006
          ) {
            s.x = goal;
            s.g = goal;
            s.v = 0;
            s.trip = false;
          } else {
            anyMoving = true;
          }
        }
        moving = moving || anyMoving;
      }

      if (moving) {
        this.setStill(false);
        this.renderAll();
        this.rafId = requestAnimationFrame((t) => this.tick(t));
      } else {
        this.setStill(true);
        this.renderAll();
      }
    }

    updateBodyAccessibility() {
      const refTarget = Math.round(this.target);
      for (const s of this.bodies) {
        let k;
        if (this.mode === 'ring') {
          k = mod(s.a - refTarget, this.N);
          if (k > this.N / 2) k -= this.N;
        } else {
          k = mod(s.a - refTarget, this.N);
        }
        const reachable =
          k !== 0 && (this.mode === 'ring' ? Math.abs(k) <= 2 : k <= 3);
        if (reachable) {
          s.el.removeAttribute('aria-hidden');
          if (s.hit) s.hit.tabIndex = 0;
        } else {
          s.el.setAttribute('aria-hidden', 'true');
          if (s.hit) s.hit.tabIndex = -1;
        }
      }
    }

    moveTo(T) {
      this.target = T;
      this.setStill(false);
      this.setIndex(mod(T, this.n), false);
      this.kick();
    }

    next() {
      this.moveTo(Math.round(this.target) + 1);
    }

    prev() {
      this.moveTo(Math.round(this.target) - 1);
    }

    go(i) {
      let d = mod(i - this.index, this.n);
      if (d > this.n / 2) d -= this.n;
      this.moveTo(Math.round(this.target) + d);
    }

    setIndex(i, silent = false) {
      const old = this.index;
      this.index = i;
      this.updateBodyAccessibility();
      this.style.setProperty('--rw-progress', ((i + 1) / this.n).toFixed(3));

      if (!silent) {
        if (this.zoomed) this.closeLightbox();
        if (this.mobileMQ.matches) this.dockAllSheets();

        this.heroes.forEach((hero, idx) => {
          hero.classList.remove('was');
          if (idx === old) hero.classList.add('was');
          const on = idx === i;
          hero.classList.toggle('is-on', on);
          hero.setAttribute('aria-hidden', on ? 'false' : 'true');
          const zBtn = hero.querySelector('[data-rw-zoom]');
          if (zBtn) zBtn.tabIndex = on ? 0 : -1;
        });

        // Sweep
        if (!this.reduced) {
          this.stage.classList.remove('is-sweep');
          void this.stage.offsetWidth;
          this.stage.classList.add('is-sweep');
        }

        // Announce
        const activeHero = this.heroes[i];
        if (this.liveEl && activeHero) {
          this.liveEl.textContent = activeHero.dataset.label || '';
        }

        // Ticks
        this.ticks.forEach((t, j) => {
          t.setAttribute('aria-current', j === i ? 'true' : 'false');
          t.classList.toggle('is-past', j < i);
        });

        // Panels
        this.panels.forEach((p, j) => {
          p.hidden = j !== i;
          p.classList.remove('is-in');
        });
        const activePanel = this.panels[i];
        if (activePanel) {
          void activePanel.offsetWidth;
          activePanel.classList.add('is-in');
          const tpl = activePanel.querySelector('template[data-rw-pieces-text]');
          if (this.piecesEl && tpl) {
            this.piecesEl.textContent = tpl.content.textContent || '';
            this.piecesEl.classList.remove('is-swap');
            void this.piecesEl.offsetWidth;
            this.piecesEl.classList.add('is-swap');
          }
        }

        this.clearHot();
        this.restartAutoplay();
      } else {
        this.heroes.forEach((hero, idx) => {
          const on = idx === i;
          hero.classList.toggle('is-on', on);
          hero.setAttribute('aria-hidden', on ? 'false' : 'true');
          const zBtn = hero.querySelector('[data-rw-zoom]');
          if (zBtn) zBtn.tabIndex = on ? 0 : -1;
        });
      }

      this.kick();
    }

    play(val) {
      this.playing = Boolean(val);
      this.classList.toggle('is-playing', this.playing);
      if (this.autoBtn) {
        this.autoBtn.setAttribute('aria-pressed', this.playing ? 'true' : 'false');
      }
      if (this.playing) {
        this.restartAutoplay();
      } else {
        clearTimeout(this.autoTimer);
        this.ticks.forEach((t) => t.classList.remove('is-run'));
      }
    }

    restartAutoplay() {
      clearTimeout(this.autoTimer);
      this.ticks.forEach((t) => t.classList.remove('is-run'));
      if (!this.playing) return;
      const curTick = this.ticks[this.index];
      if (curTick) {
        void curTick.offsetWidth;
        curTick.classList.add('is-run');
      }
      this.autoTimer = setTimeout(() => {
        if (
          this.playing &&
          this.visible &&
          !this.drag &&
          !document.hidden &&
          !this.panelHover &&
          !this.zoomed &&
          !this.engaged
        ) {
          this.next();
        } else {
          this.restartAutoplay();
        }
      }, this.speed);
    }

    engage() {
      if (!this.engaged) {
        this.engaged = true;
      }
      if (this.playing) {
        this.play(false);
      }
    }

    clearHot() {
      this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
    }

    hot(n, scroll = false) {
      this.clearHot();
      const scope = this.zoomed ? this.lbStage : this.heroes[this.index];
      if (scope) {
        const pin = scope.querySelector(`[data-rw-pin="${n}"]`);
        if (pin) pin.classList.add('is-hot');
      }
      const panel = this.panels[this.index];
      if (!panel) return;
      const card = panel.querySelector(`[data-rw-card="${n}"]`);
      if (!card) return;
      card.classList.add('is-hot');

      if (scroll) {
        this.revealCard(card);
      }
    }

    revealCard(card) {
      const list = card.closest('.rw__items');
      const behavior = this.reduced ? 'auto' : 'smooth';
      if (list && list.scrollWidth > list.clientWidth + 2) {
        const left = card.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft - 20;
        list.scrollTo({ left, behavior });
      } else if (list && list.scrollHeight > list.clientHeight + 2) {
        list.scrollTo({ top: card.offsetTop - list.offsetTop - 12, behavior });
      } else {
        const rect = card.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight - 140) {
          window.scrollBy({ top: rect.top - 0.3 * window.innerHeight, behavior });
        }
      }
    }

    /* =====================================================================
       Lightbox (View Look popup)
       ===================================================================== */
    sizeLightboxModel() {
      const model = this.lbStage && this.lbStage.querySelector('.rw__lb-model');
      if (!model) return;
      const sr = this.lbStage.getBoundingClientRect();
      const h = Math.max(160, Math.min(sr.height, sr.width / 0.5625));
      model.style.setProperty('--rw-model-h', `${h}px`);
      const img = model.querySelector('img[data-model-image]');
      if (img) img.setAttribute('sizes', `${Math.round(h * 0.5625)}px`);
    }

    openLightbox() {
      if (this.zoomed) return;
      this.engage();
      this.clearHot();
      clearTimeout(this.lbCloseTimer);

      const hero = this.heroes[this.index];
      if (!hero || !this.lbEl || !this.lbStage) return;

      const srcFig = hero.querySelector('.rw__figure');
      const srcShadow = hero.querySelector('.rw__shadow');
      if (!srcFig) return;

      this.lbStage.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'rw__lb-model';
      if (srcShadow) wrap.appendChild(srcShadow.cloneNode(true));
      const figClone = srcFig.cloneNode(true);
      const zBtn = figClone.querySelector('[data-rw-zoom]');
      if (zBtn) zBtn.remove();
      const foot = getComputedStyle(hero).getPropertyValue('--rw-foot').trim();
      if (foot) figClone.style.setProperty('--rw-foot', foot);

      figClone.querySelectorAll('[data-rw-pin]').forEach((pin) => {
        pin.tabIndex = 0;
      });
      figClone.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.setAttribute('loading', 'eager');
        this.decodeImg(img);
      });

      wrap.appendChild(figClone);
      this.lbStage.appendChild(wrap);
      this.sizeLightboxModel();

      if (this.lbKicker) {
        this.lbKicker.textContent = `${this.lbEl.dataset.word || 'Look'} ${String(this.index + 1).padStart(2, '0')}`;
      }
      if (this.lbName) {
        this.lbName.textContent = hero.dataset.name || '';
      }

      if (!this.reduced) {
        const a = srcFig.getBoundingClientRect();
        const b = figClone.getBoundingClientRect();
        wrap.style.transition = 'none';
        wrap.style.transformOrigin = '0 100%';
        wrap.style.transform = `translate3d(${a.left - b.left}px, ${a.bottom - b.bottom}px, 0) scale(${a.height / b.height})`;
        void wrap.offsetWidth;
        wrap.style.transition = '';
        wrap.style.transform = '';
      }

      this.zoomed = true;
      this.classList.add('rw--zoom');
      this.lbEl.setAttribute('aria-hidden', 'false');
      const closeBtn = this.lbEl.querySelector('[data-rw-zoom-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    closeLightbox() {
      if (!this.zoomed) return;
      const hadFocus = this.lbEl && this.lbEl.contains(document.activeElement);
      const wrap = this.lbStage && this.lbStage.querySelector('.rw__lb-model');
      const hero = this.heroes[this.index];
      const srcFig = hero && hero.querySelector('.rw__figure');
      const figClone = wrap && wrap.querySelector('.rw__figure');

      if (!this.reduced && wrap && srcFig && figClone) {
        const a = srcFig.getBoundingClientRect();
        const b = figClone.getBoundingClientRect();
        wrap.style.transformOrigin = '0 100%';
        wrap.style.transform = `translate3d(${a.left - b.left}px, ${a.bottom - b.bottom}px, 0) scale(${a.height / b.height})`;
      }

      this.zoomed = false;
      this.classList.remove('rw--zoom');
      this.lbEl.setAttribute('aria-hidden', 'true');
      clearTimeout(this.lbCloseTimer);
      this.lbCloseTimer = setTimeout(() => {
        if (!this.zoomed && this.lbStage) {
          this.lbStage.innerHTML = '';
        }
      }, this.reduced ? 0 : 950);

      if (hadFocus && this.stage) {
        this.stage.focus({ preventScroll: true });
      }
    }

    /* =====================================================================
       Pickers & Mobile Sheet Portal
       ===================================================================== */
    initPickers() {
      this.querySelectorAll('[data-rw-card]').forEach((card) => {
        const picker = card.querySelector('[data-rw-picker]');
        if (!picker) return;
        const script = picker.querySelector('script[data-rw-variants]');
        let variants = [];
        try {
          variants = JSON.parse(script ? script.textContent : '[]');
        } catch {
          variants = [];
        }
        picker._variants = variants;
        picker._card = card;
        this.syncPicker(picker, true);
      });
    }

    syncPicker(picker, initial = false) {
      const card = picker._card;
      const variants = picker._variants || [];
      if (!card) return;

      const radios = Array.from(picker.querySelectorAll('input[type="radio"][data-rw-option]'));
      const groups = new Map();
      for (const r of radios) {
        const idx = r.dataset.rwOption || '0';
        if (!groups.has(idx)) groups.set(idx, []);
        groups.get(idx).push(r);
      }

      const selected = [];
      for (const [idx, list] of groups.entries()) {
        const checked = list.find((r) => r.checked) || list[0];
        selected[Number(idx)] = checked ? checked.value : '';
      }

      // Mark availability per value
      for (const [idxStr, list] of groups.entries()) {
        const idx = Number(idxStr);
        for (const r of list) {
          const val = r.value;
          const avail = variants.some(
            (v) =>
              v.a &&
              v.o[idx] === val &&
              selected.every((sel, j) => j === idx || !sel || v.o[j] === sel)
          );
          const pill = r.closest('.rw__pill');
          if (pill) pill.classList.toggle('is-unavailable', !avail);
        }
      }

      const match = variants.find((v) => v.o.every((o, j) => o === selected[j]));
      const confirmBtn = picker.querySelector('[data-rw-confirm]');
      const labelEl = picker.querySelector('[data-rw-confirm-label]');

      if (match && match.a) {
        card.dataset.selected = String(match.id);
        if (confirmBtn) confirmBtn.disabled = false;
        if (labelEl) labelEl.textContent = labelEl.dataset.add || 'Add to bag';
      } else {
        delete card.dataset.selected;
        if (confirmBtn) confirmBtn.disabled = true;
        if (labelEl) labelEl.textContent = this.msgSoldout;
      }

      if (!initial) {
        card.dataset.touched = '1';
      }
    }

    ensureSheetHost() {
      if (this.sheetHost) return this.sheetHost;
      const host = document.createElement('div');
      host.className = 'rw-sheet-host';
      const scrim = document.createElement('button');
      scrim.type = 'button';
      scrim.className = 'rw__pick-scrim';
      scrim.setAttribute('data-rw-pick-close', '');
      scrim.tabIndex = -1;
      scrim.setAttribute('aria-hidden', 'true');
      host.appendChild(scrim);

      host.addEventListener('click', (e) => this.handleClick(e));
      host.addEventListener('change', (e) => {
        this.engage();
        const picker = e.target.closest('[data-rw-picker]');
        if (picker) this.syncPicker(picker, false);
      });
      host.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          const btn = this.openSheetBtn;
          this.dockAllSheets();
          if (btn) btn.focus({ preventScroll: true });
        }
      });

      document.body.appendChild(host);
      this.sheetHost = host;
      return host;
    }

    syncHostTokens(host) {
      const cs = getComputedStyle(this);
      for (const v of COPIED_VARS) {
        host.style.setProperty(v, cs.getPropertyValue(v));
      }
      host.style.fontFamily = cs.fontFamily;
      host.style.color = cs.color;
    }

    openPicker(card) {
      const picker = card.querySelector('[data-rw-picker]') || (this.openSheetCard === card ? this.openSheetPicker : null);
      const addBtn = card.querySelector('[data-rw-add]');
      if (!picker || !addBtn) return;

      if (this.mobileMQ.matches) {
        if (this.openSheetPicker && this.openSheetPicker !== picker) {
          this.dockAllSheets();
        }
        const host = this.ensureSheetHost();
        this.syncHostTokens(host);
        this.openSheetPicker = picker;
        this.openSheetCard = card;
        this.openSheetBtn = addBtn;
        this.openSheetOrigin = card;
        host.appendChild(picker);
        picker.hidden = false;
        card.classList.add('is-picking');
        addBtn.setAttribute('aria-expanded', 'true');
        this.classList.add('rw--picking');
        void host.offsetWidth;
        host.classList.add('is-open');
      } else {
        picker.hidden = false;
        card.classList.add('is-picking');
        addBtn.setAttribute('aria-expanded', 'true');
        this.revealCard(card);
      }

      const checked = picker.querySelector('input[type="radio"]:checked');
      if (checked) checked.focus({ preventScroll: true });
    }

    closePicker(card) {
      if (this.openSheetCard === card) {
        this.dockAllSheets();
        return;
      }
      const picker = card.querySelector('[data-rw-picker]');
      const addBtn = card.querySelector('[data-rw-add]');
      if (picker) picker.hidden = true;
      card.classList.remove('is-picking');
      if (addBtn && !card.classList.contains('is-added')) {
        addBtn.setAttribute('aria-expanded', 'false');
      }
    }

    dockAllSheets() {
      if (!this.openSheetPicker) return;
      const picker = this.openSheetPicker;
      const origin = this.openSheetOrigin;
      const card = this.openSheetCard;
      const btn = this.openSheetBtn;

      picker.hidden = true;
      if (origin) origin.appendChild(picker);
      if (card) card.classList.remove('is-picking');
      if (btn && card && !card.classList.contains('is-added')) {
        btn.setAttribute('aria-expanded', 'false');
      }
      if (this.sheetHost) this.sheetHost.classList.remove('is-open');
      this.classList.remove('rw--picking');
      this.openSheetPicker = null;
      this.openSheetOrigin = null;
      this.openSheetCard = null;
      this.openSheetBtn = null;
    }

    markCardAdded(card) {
      card.classList.remove('is-loading', 'is-picking');
      card.classList.add('is-added');
      this.closePicker(card);
      const addBtn = card.querySelector('[data-rw-add]');
      if (addBtn) {
        addBtn.setAttribute('aria-label', addBtn.dataset.addedLabel || 'Added to bag');
        addBtn.removeAttribute('aria-expanded');
      }
      if (this.mobileMQ.matches && !this.reduced && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate(12);
        } catch {
          // Ignore
        }
      }
      const panel = card.closest('.rw__look-panel');
      if (panel) this.checkPanelComplete(panel);
    }

    checkPanelComplete(panel) {
      const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
      if (cards.length >= 2 && cards.every((c) => c.classList.contains('is-added'))) {
        panel.classList.add('is-complete');
        const msgEl = panel.querySelector('[data-rw-msg]');
        if (msgEl) {
          msgEl.textContent = '';
          msgEl.hidden = true;
        }
      }
    }

    setPanelMessage(panel, text) {
      const msgEl = panel && panel.querySelector('[data-rw-msg]');
      if (!msgEl) return;
      if (text) {
        msgEl.textContent = text;
        msgEl.hidden = false;
      } else {
        msgEl.textContent = '';
        msgEl.hidden = true;
      }
    }

    async confirmSingle(picker) {
      const card = picker._card;
      if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
      const panel = card.closest('.rw__look-panel');
      this.setPanelMessage(panel, '');
      card.dataset.touched = '1';
      const variantId = Number(card.dataset.selected);
      if (!variantId) {
        this.setPanelMessage(panel, this.msgError);
        return;
      }

      card.classList.add('is-loading');
      try {
        await Bag.add([{ id: variantId, quantity: 1 }]);
        this.markCardAdded(card);
      } catch (err) {
        card.classList.remove('is-loading');
        this.setPanelMessage(panel, (err && err.message) || this.msgError);
      }
    }

    async addFullLook(panel) {
      const cta = panel.querySelector('[data-rw-all]');
      if (!panel || panel.classList.contains('is-complete') || (cta && cta.classList.contains('is-loading'))) {
        return;
      }
      this.setPanelMessage(panel, '');

      const cards = Array.from(panel.querySelectorAll('[data-rw-card]')).filter(
        (c) => !c.classList.contains('is-added')
      );
      const ready = [];
      const pending = [];

      for (const c of cards) {
        const directId = c.dataset.variantId;
        if (directId) {
          ready.push({ card: c, id: Number(directId) });
        } else if (c.dataset.touched === '1' && c.dataset.selected) {
          ready.push({ card: c, id: Number(c.dataset.selected) });
        } else {
          pending.push(c);
        }
      }

      if (ready.length > 0) {
        if (cta) cta.classList.add('is-loading');
        ready.forEach((r) => r.card.classList.add('is-loading'));
        try {
          await Bag.add(ready.map((r) => ({ id: r.id, quantity: 1 })));
          ready.forEach((r) => this.markCardAdded(r.card));
        } catch (err) {
          ready.forEach((r) => r.card.classList.remove('is-loading'));
          this.setPanelMessage(panel, (err && err.message) || this.msgError);
        } finally {
          if (cta) cta.classList.remove('is-loading');
        }
      }

      if (pending.length > 0) {
        if (this.mobileMQ.matches) {
          this.openPicker(pending[0]);
        } else {
          pending.forEach((c) => this.openPicker(c));
        }
        this.revealCard(pending[0]);
        const titles = pending.map((c) => c.dataset.title || '').join(', ');
        this.setPanelMessage(panel, this.msgChoose.replace('[items]', titles));
      }
    }

    /* =====================================================================
       Custom Cursor
       ===================================================================== */
    initCursor() {
      this.cx = 0;
      this.cy = 0;
      this.tx = 0;
      this.ty = 0;
      this.cursorOn = false;
      this.cursorRaf = 0;

      const step = () => {
        this.cursorRaf = 0;
        const f = this.reduced ? 1 : 0.18;
        this.cx += (this.tx - this.cx) * f;
        this.cy += (this.ty - this.cy) * f;
        this.cursorEl.style.transform = `translate3d(${this.cx.toFixed(1)}px, ${this.cy.toFixed(1)}px, 0)`;
        if (Math.abs(this.tx - this.cx) > 0.2 || Math.abs(this.ty - this.cy) > 0.2) {
          this.cursorRaf = requestAnimationFrame(step);
        }
      };

      this._onCursorMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = this.stage.getBoundingClientRect();
        this.tx = e.clientX - rect.left;
        this.ty = e.clientY - rect.top;
        if (!this.cursorOn) {
          this.cursorOn = true;
          this.cx = this.tx;
          this.cy = this.ty;
          this.cursorEl.style.transform = `translate3d(${this.cx.toFixed(1)}px, ${this.cy.toFixed(1)}px, 0)`;
          this.cursorEl.classList.add('is-on');
        }
        const target = e.target;
        const isView = !this.drag && target.closest('[data-rw-zoom]');
        const isLink = !this.drag && (target.closest('[data-rw-pin]') || target.closest('[data-rw-go]'));
        this.cursorEl.classList.toggle('is-view', Boolean(isView));
        this.cursorEl.classList.toggle('is-link', Boolean(isLink));
        if (!this.cursorRaf) this.cursorRaf = requestAnimationFrame(step);
      };

      this._onCursorLeave = () => {
        this.cursorOn = false;
        this.cursorEl.classList.remove('is-on', 'is-link', 'is-view');
      };

      this.stage.addEventListener('pointermove', this._onCursorMove);
      this.stage.addEventListener('pointerleave', this._onCursorLeave);
    }

    /* =====================================================================
       Event Binding & Observers
       ===================================================================== */
    handleClick(e) {
      if (performance.now() < this.dragSuppressUntil) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const t = e.target;

      // 1. pick-close
      if (t.closest('[data-rw-pick-close]')) {
        const btn = this.openSheetBtn;
        const card = t.closest('[data-rw-card]') || this.openSheetCard;
        if (card) this.closePicker(card);
        else this.dockAllSheets();
        if (btn) btn.focus({ preventScroll: true });
        return;
      }

      // 2. popup close button
      if (t.closest('[data-rw-zoom-close]')) {
        this.closeLightbox();
        return;
      }

      // 3. click on popup backdrop or stage beside model
      if (this.zoomed && this.lbEl && this.lbEl.contains(t) && !t.closest('.rw__lb-model') && !t.closest('.rw__lb-top')) {
        this.closeLightbox();
        return;
      }

      // 4. [data-rw-zoom]
      if (t.closest('[data-rw-zoom]')) {
        this.openLightbox();
        return;
      }

      // 5. next
      if (t.closest('[data-rw-next]')) {
        this.next();
        return;
      }

      // 6. prev
      if (t.closest('[data-rw-prev]')) {
        this.prev();
        return;
      }

      // 7. tick
      const tickBtn = t.closest('[data-rw-tick]');
      if (tickBtn) {
        this.go(parseInt(tickBtn.dataset.rwTick || '0', 10));
        return;
      }

      // 8. autoplay toggle
      if (t.closest('[data-rw-auto]')) {
        if (!this.playing) this.engaged = false;
        this.play(!this.playing);
        return;
      }

      // 9. pin
      const pinBtn = t.closest('[data-rw-pin]');
      if (pinBtn) {
        this.engage();
        this.hot(pinBtn.dataset.rwPin, true);
        return;
      }

      // 10. queue body [data-rw-go]
      const goBtn = t.closest('[data-rw-go]');
      if (goBtn) {
        const bodyEl = goBtn.closest('[data-actor]');
        if (bodyEl) {
          const a = parseInt(bodyEl.dataset.actor || '0', 10);
          const refTarget = Math.round(this.target);
          let k = mod(a - refTarget, this.N);
          if (this.mode === 'ring' && k > this.N / 2) k -= this.N;
          if (k === 0) this.openLightbox();
          else if (Math.abs(k) < 6) this.moveTo(refTarget + k);
        }
        return;
      }

      // 11. size confirm
      const confirmBtn = t.closest('[data-rw-confirm]');
      if (confirmBtn) {
        const picker = confirmBtn.closest('[data-rw-picker]');
        if (picker) this.confirmSingle(picker);
        return;
      }

      // 12. plus button
      const addBtn = t.closest('[data-rw-add]');
      if (addBtn) {
        const card = addBtn.closest('[data-rw-card]');
        if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
        const isOpen = card.classList.contains('is-picking');
        if (isOpen) this.closePicker(card);
        else this.openPicker(card);
        return;
      }

      // 13. add full look
      const allBtn = t.closest('[data-rw-all]');
      if (allBtn) {
        const panel = allBtn.closest('.rw__look-panel');
        if (panel) this.addFullLook(panel);
      }
    }

    bindEvents() {
      const onClickCapture = (e) => {
        if (performance.now() < this.dragSuppressUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      };

      const onClick = (e) => this.handleClick(e);

      const onPointerDown = (e) => {
        if (this.zoomed) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (e.target.closest('button, a, input, select, label')) return;
        this.drag = {
          id: e.pointerId,
          sx: e.clientX,
          sy: e.clientY,
          t: this.target,
          active: false,
          samples: [{ x: e.clientX, time: performance.now() }],
        };
      };

      const onPointerMove = (e) => {
        if (!this.drag || e.pointerId !== this.drag.id) return;
        if (e.pointerType === 'mouse' && e.buttons === 0) {
          finishDrag(e);
          return;
        }
        const dx = e.clientX - this.drag.sx;
        const dy = e.clientY - this.drag.sy;

        if (!this.drag.active) {
          if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
            this.drag = null;
            return;
          }
          if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
            this.drag.active = true;
            this.classList.add('is-dragging');
            try {
              this.stage.setPointerCapture(e.pointerId);
            } catch {
              // Ignore
            }
          } else {
            return;
          }
        }

        const now = performance.now();
        this.drag.samples.push({ x: e.clientX, time: now });
        if (this.drag.samples.length > 6) this.drag.samples.shift();

        this.target = this.drag.t - dx / this.unit;
        this.setStill(false);
        this.kick();
      };

      const finishDrag = (e) => {
        if (!this.drag || (e && e.pointerId !== this.drag.id)) return;
        const d = this.drag;
        this.drag = null;
        this.classList.remove('is-dragging');

        if (!d.active) return;
        this.dragSuppressUntil = performance.now() + 60;

        const first = d.samples[0];
        const last = d.samples[d.samples.length - 1];
        const dt = Math.max(1, last.time - first.time);
        const vx = (last.x - first.x) / dt; // px/ms
        const dx = last.x - d.sx;
        const sign = -1;
        const from = Math.round(d.t);

        if (this.mobileMQ.matches) {
          if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
            this.moveTo(from + sign * (dx > 0 ? 1 : -1));
          } else {
            this.moveTo(from);
          }
        } else {
          let i = Math.round(this.target + (sign * vx * 160) / this.unit);
          if (i === from && Math.abs(vx) > 0.3) {
            i = from + sign * (vx > 0 ? 1 : -1);
          }
          i = clamp(i, from - 2, from + 2);
          this.moveTo(i);
        }
      };

      const onWheel = (e) => {
        if (this.zoomed) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          if (this.wheelLock) return;
          this.wheelAcc += e.deltaX;
          if (Math.abs(this.wheelAcc) > 45) {
            if (this.wheelAcc > 0) this.next();
            else this.prev();
            this.wheelAcc = 0;
            this.wheelLock = setTimeout(() => {
              this.wheelLock = 0;
            }, 520);
          }
        }
      };

      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          if (this.openSheetPicker) {
            const btn = this.openSheetBtn;
            this.dockAllSheets();
            if (btn) btn.focus({ preventScroll: true });
          } else if (this.zoomed) {
            this.closeLightbox();
          }
          return;
        }
        if (document.activeElement === this.stage) {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.next();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prev();
          }
        }
      };

      const onPanelClick = (e) => {
        if (e.target.closest('button, a, input, select, label')) {
          this.engage();
        }
      };

      const onPanelChange = (e) => {
        this.engage();
        const picker = e.target.closest('[data-rw-picker]');
        if (picker) this.syncPicker(picker, false);
      };

      const onPanelEnter = (e) => {
        if (e.pointerType === 'mouse') this.panelHover = true;
      };

      const onPanelLeave = (e) => {
        if (e.pointerType === 'mouse') {
          this.panelHover = false;
          this.restartAutoplay();
        }
      };

      const onPanelOver = (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('[data-rw-card]');
        if (card) this.hot(card.dataset.rwCard, false);
      };

      const onPanelOut = (e) => {
        const card = e.target.closest('[data-rw-card]');
        if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
          this.clearHot();
        }
      };

      const onResize = () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => this.measure(), 120);
      };

      const onVisibility = () => {
        if (!document.hidden) {
          this.kick();
          if (this.playing) this.restartAutoplay();
        }
      };

      this.addEventListener('click', onClickCapture, true);
      this.addEventListener('click', onClick);
      this.addEventListener('keydown', onKeyDown);

      this.stage.addEventListener('pointerdown', onPointerDown);
      this.stage.addEventListener('pointermove', onPointerMove);
      this.stage.addEventListener('pointerup', finishDrag);
      this.stage.addEventListener('pointercancel', finishDrag);
      this.stage.addEventListener('wheel', onWheel, { passive: false });

      if (this.panelEl) {
        this.panelEl.addEventListener('click', onPanelClick);
        this.panelEl.addEventListener('change', onPanelChange);
        this.panelEl.addEventListener('pointerenter', onPanelEnter);
        this.panelEl.addEventListener('pointerleave', onPanelLeave);
        this.panelEl.addEventListener('pointerover', onPanelOver);
        this.panelEl.addEventListener('pointerout', onPanelOut);
      }

      window.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);

      this._cleanupListeners = () => {
        this.removeEventListener('click', onClickCapture, true);
        this.removeEventListener('click', onClick);
        this.removeEventListener('keydown', onKeyDown);
        this.stage.removeEventListener('pointerdown', onPointerDown);
        this.stage.removeEventListener('pointermove', onPointerMove);
        this.stage.removeEventListener('pointerup', finishDrag);
        this.stage.removeEventListener('pointercancel', finishDrag);
        this.stage.removeEventListener('wheel', onWheel);
        if (this._onCursorMove) this.stage.removeEventListener('pointermove', this._onCursorMove);
        if (this._onCursorLeave) this.stage.removeEventListener('pointerleave', this._onCursorLeave);
        if (this.panelEl) {
          this.panelEl.removeEventListener('click', onPanelClick);
          this.panelEl.removeEventListener('change', onPanelChange);
          this.panelEl.removeEventListener('pointerenter', onPanelEnter);
          this.panelEl.removeEventListener('pointerleave', onPanelLeave);
          this.panelEl.removeEventListener('pointerover', onPanelOver);
          this.panelEl.removeEventListener('pointerout', onPanelOut);
        }
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
      };
    }

    setupObservers() {
      this.visObs = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((en) => en.isIntersecting);
          if (this.visible) this.kick();
        },
        { threshold: 0 }
      );
      this.visObs.observe(this);

      if (!this.reduced) {
        this.revObs = new IntersectionObserver(
          (entries) => {
            if (entries.some((en) => en.isIntersecting)) {
              this.revObs.disconnect();
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  this.classList.add('is-revealed');
                });
              });
            }
          },
          { threshold: 0, rootMargin: '0px 0px -22% 0px' }
        );
        this.revObs.observe(this);
      }

      if (typeof ResizeObserver === 'function') {
        this.resizeObs = new ResizeObserver(() => this.measure());
        this.resizeObs.observe(this.stage);
      }
    }
  }

  if (!customElements.get('runway-section')) {
    customElements.define('runway-section', RunwaySection);
  }
})();
