// ============================================================================
// EGC Pythons — NocoDB-Ready Catalog & Moshe-Style 3-Slot Coco-Chip Carousel
// ============================================================================

/**
 * Cuando conectes NocoDB en producción, completa `endpoint` y `token`.
 * Mientras `endpoint` esté vacío, el sitio utiliza los 6 ejemplares locales.
 * Columnas esperadas en NocoDB:
 *   codigo, morfo, sexo, etapa, estado, precio, imagen
 */
const NOCODB_CONFIG = {
  endpoint: '',
  token: '',
};

const DEMO_SPECIMENS = [
  {
    codigo: 'EGC-001',
    morfo: 'Mystic/Mojave Ultramel het Clown',
    sexo: 'Hembra',
    etapa: 'Juvenil',
    estado: 'Disponible',
    precio: 8500,
    imagen: '/assets/specimens/01-cut.webp',
    width: 883,
    height: 776,
    posture: { shadowW: '62%', shadowH: '24%', shadowBottom: '6%', maxW: '84%', maxH: '88%', snakeY: '2%' },
  },
  {
    codigo: 'EGC-002',
    morfo: 'Super Spotnose Clown het DG',
    sexo: 'Macho',
    etapa: 'Cría',
    estado: 'Disponible',
    precio: 9400,
    imagen: '/assets/specimens/02-cut.webp',
    width: 1031,
    height: 820,
    posture: { shadowW: '68%', shadowH: '25%', shadowBottom: '6%', maxW: '86%', maxH: '88%', snakeY: '2%' },
  },
  {
    codigo: 'EGC-003',
    morfo: 'YB Hypo',
    sexo: 'Hembra',
    etapa: 'Juvenil',
    estado: 'Apartado',
    precio: 5200,
    imagen: '/assets/specimens/03-cut.webp',
    width: 1040,
    height: 303,
    posture: { shadowW: '86%', shadowH: '16%', shadowBottom: '18%', maxW: '94%', maxH: '68%', snakeY: '10%' },
  },
  {
    codigo: 'EGC-004',
    morfo: 'Chocolate Mojave DH Clown Hypo',
    sexo: 'Macho',
    etapa: 'Adulto',
    estado: 'Vendido',
    precio: 7200,
    imagen: '/assets/specimens/04-cut.webp',
    width: 1040,
    height: 397,
    posture: { shadowW: '82%', shadowH: '19%', shadowBottom: '14%', maxW: '92%', maxH: '74%', snakeY: '8%' },
  },
  {
    codigo: 'EGC-005',
    morfo: 'Huffman Fire Hypo het Ultramel',
    sexo: 'Hembra',
    etapa: 'Juvenil',
    estado: 'Disponible',
    precio: 7800,
    imagen: '/assets/specimens/05-cut.webp',
    width: 1040,
    height: 736,
    posture: { shadowW: '74%', shadowH: '24%', shadowBottom: '6%', maxW: '86%', maxH: '86%', snakeY: '3%' },
  },
  {
    codigo: 'EGC-006',
    morfo: 'Fire YB het Ultramel',
    sexo: 'Macho',
    etapa: 'Cría',
    estado: 'Disponible',
    precio: 4900,
    imagen: '/assets/specimens/06-cut.webp',
    width: 975,
    height: 820,
    posture: { shadowW: '70%', shadowH: '24%', shadowBottom: '6%', maxW: '84%', maxH: '88%', snakeY: '2%' },
  },
];

const DEFAULT_POSTURE = {
  shadowW: '68%',
  shadowH: '24%',
  shadowBottom: '8%',
  maxW: '84%',
  maxH: '84%',
  snakeY: '2%',
};

function normalizeSpecimen(row, idx) {
  const rawImg = Array.isArray(row.imagen) ? (row.imagen[0]?.signedUrl || row.imagen[0]?.url || '') : (row.imagen || '');
  const sex = row.sexo || row.sex || 'Hembra';
  return {
    order: idx,
    code: String(row.codigo || row.code || `EGC-${String(idx + 1).padStart(3, '0')}`),
    morph: String(row.morfo || row.morph || 'Python regius'),
    sex,
    ratio: sex === 'Hembra' ? '0.1' : '1.0',
    stage: String(row.etapa || row.stage || 'Juvenil'),
    status: String(row.estado || row.status || 'Disponible'),
    price: Number(row.precio ?? row.price ?? 0),
    image: rawImg,
    width: row.width || 1000,
    height: row.height || 800,
    posture: row.posture || DEFAULT_POSTURE,
  };
}

async function loadSpecimens() {
  if (NOCODB_CONFIG.endpoint) {
    try {
      const headers = NOCODB_CONFIG.token ? { 'xc-token': NOCODB_CONFIG.token } : {};
      const res = await fetch(NOCODB_CONFIG.endpoint, { headers });
      if (res.ok) {
        const payload = await res.json();
        const rows = Array.isArray(payload) ? payload : (payload.list || []);
        if (rows.length > 0) return rows.map(normalizeSpecimen);
      }
    } catch {
      // Fallback silencioso a datos locales de demostración
    }
  }
  return DEMO_SPECIMENS.map(normalizeSpecimen);
}

const WHATSAPP_BASE = 'https://wa.me/529933953195';

const currencyFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

const formatPrice = (amount) => `${currencyFormatter.format(amount)} MXN`;

const postureStyle = (specimen) => {
  const p = specimen.posture;
  return `--shadow-w:${p.shadowW};--shadow-h:${p.shadowH};--shadow-bottom:${p.shadowBottom};--snake-max-w:${p.maxW};--snake-max-h:${p.maxH};--snake-y:${p.snakeY}`;
};

function whatsappUrl(specimen) {
  if (!specimen) {
    return `${WHATSAPP_BASE}?text=${encodeURIComponent('Hola, EGC Pythons. Tengo dudas sobre sus nuevos nacimientos y proyectos en camino.')}`;
  }
  const text = specimen.status === 'Disponible'
    ? `Hola, EGC Pythons. Me interesa el ejemplar ${specimen.morph} (${specimen.code}) que vi en el catálogo. ¿Me puedes confirmar disponibilidad?`
    : `Hola, EGC Pythons. Vi el ejemplar ${specimen.morph} (${specimen.code}) y me gustaría preguntar por nuevos nacimientos o proyectos similares en camino.`;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
}

function statusPillHtml(status) {
  const slug = status.toLowerCase();
  return `<span class="status-pill status-${slug}"><span class="status-dot" aria-hidden="true"></span><span>${status}</span></span>`;
}

// GSAP Setup
const gsap = window.gsap;
const Flip = window.Flip;
const Observer = window.Observer;

if (gsap) {
  const plugins = [Flip, Observer].filter(Boolean);
  if (plugins.length) gsap.registerPlugin(...plugins);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)');

// ============================================================================
// 1. Global Links & Mobile Popover Menu
// ============================================================================

['#header-whatsapp', '#projects-whatsapp', '#footer-whatsapp'].forEach((selector) => {
  const el = document.querySelector(selector);
  if (el) el.href = whatsappUrl();
});

const siteHeader = document.querySelector('#site-header');
const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (siteHeader && menuToggle && mainNav) {
  const closeMenu = () => {
    siteHeader.removeAttribute('data-menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = siteHeader.getAttribute('data-menu-open') === 'true';
    if (isOpen) {
      closeMenu();
    } else {
      siteHeader.setAttribute('data-menu-open', 'true');
      menuToggle.setAttribute('aria-expanded', 'true');
    }
  });

  mainNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMenu();
  });

  document.addEventListener('click', (e) => {
    if (siteHeader.getAttribute('data-menu-open') === 'true' && !siteHeader.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteHeader.getAttribute('data-menu-open') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
}

// ============================================================================
// 2. Boot App with Loaded Specimens (NocoDB or Demo Fallback)
// ============================================================================

const specimens = await loadSpecimens();

// ============================================================================
// 3. Moshe-Style Full-Viewport 3-Slot Hero Carousel over Coco Chip
// ============================================================================

const heroStage = document.querySelector('#inicio');

if (heroStage && specimens.length > 0) {
  const centerStageBox = document.querySelector('#center-stage-box');
  const centerShowcase = document.querySelector('#hero-center-showcase');
  const cocoPan = document.querySelector('#hero-coco-pan');
  const spotlight = document.querySelector('#hero-spotlight');
  const watermarkText = document.querySelector('#hero-watermark-text');

  const heroCode = document.querySelector('#hero-code');
  const heroStatus = document.querySelector('#hero-status');
  const heroMorph = document.querySelector('#hero-morph');
  const heroMeta = document.querySelector('#hero-meta');
  const heroPrice = document.querySelector('#hero-price');
  const heroFichaLink = document.querySelector('#hero-ficha-link');
  const heroWaLink = document.querySelector('#hero-wa-link');

  const prevPreviewBtn = document.querySelector('#hero-prev-preview');
  const prevPreviewImg = document.querySelector('#prev-preview-img');
  const prevPreviewCode = document.querySelector('#prev-preview-code');
  const nextPreviewBtn = document.querySelector('#hero-next-preview');
  const nextPreviewImg = document.querySelector('#next-preview-img');
  const nextPreviewCode = document.querySelector('#next-preview-code');

  const stepperNumbers = document.querySelector('#hero-stepper-numbers');
  const lightToggleBtn = document.querySelector('#hero-light-toggle');
  const lightLabel = document.querySelector('#hero-light-label');

  // Mount slides 1..N-1 in place (zero src-swap flash)
  specimens.slice(1).forEach((spec, idx) => {
    const realIndex = idx + 1;
    const fig = document.createElement('figure');
    fig.className = 'center-slide';
    fig.dataset.index = String(realIndex);
    fig.setAttribute('style', postureStyle(spec));
    fig.innerHTML = `
      <div class="contact-shadow" aria-hidden="true"></div>
      <img src="${spec.image}" alt="Pitón bola ${spec.morph}" width="${spec.width}" height="${spec.height}" decoding="async">
    `;
    centerStageBox.appendChild(fig);
  });

  const slideEls = Array.from(centerStageBox.querySelectorAll('.center-slide'));

  // Build numbered stepper (01..06)
  const stepBtns = specimens.map((spec, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'step-num';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.setAttribute('aria-label', `Ver ${spec.code}: ${spec.morph}`);
    btn.textContent = String(idx + 1).padStart(2, '0');
    btn.addEventListener('click', (e) => {
      goTo(idx, e.detail === 0 ? 'keyboard' : 'pointer');
    });
    return btn;
  });
  stepperNumbers.append(...stepBtns);

  let activeIndex = 0;

  function updateSidePreviews(index) {
    const prevIdx = (index - 1 + specimens.length) % specimens.length;
    const nextIdx = (index + 1) % specimens.length;
    const prevSpec = specimens[prevIdx];
    const nextSpec = specimens[nextIdx];

    if (prevPreviewImg && prevPreviewCode && prevPreviewBtn) {
      prevPreviewImg.src = prevSpec.image;
      prevPreviewCode.textContent = prevSpec.code;
      prevPreviewBtn.setAttribute('aria-label', `Anterior: ${prevSpec.morph}`);
    }
    if (nextPreviewImg && nextPreviewCode && nextPreviewBtn) {
      nextPreviewImg.src = nextSpec.image;
      nextPreviewCode.textContent = nextSpec.code;
      nextPreviewBtn.setAttribute('aria-label', `Siguiente: ${nextSpec.morph}`);
    }
  }

  function updateReadout(spec, animate = false) {
    heroCode.textContent = spec.code;
    heroStatus.className = `status-pill status-${spec.status.toLowerCase()}`;
    heroStatus.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${spec.status}</span>`;
    heroMorph.textContent = spec.morph;
    heroMeta.textContent = `Pitón bola (Python regius) · ${spec.ratio} ${spec.sex} · ${spec.stage}`;
    heroPrice.textContent = formatPrice(spec.price);
    heroFichaLink.href = `/ejemplares/?codigo=${encodeURIComponent(spec.code)}`;
    heroWaLink.href = whatsappUrl(spec);
    heroWaLink.textContent = spec.status === 'Disponible' ? 'Comprar' : 'Consultar';
    watermarkText.textContent = spec.morph;

    updateSidePreviews(activeIndex);

    stepBtns.forEach((btn, i) => {
      btn.setAttribute('aria-selected', String(i === activeIndex));
    });

    if (animate && gsap && !prefersReducedMotion.matches) {
      gsap.fromTo(
        [heroMorph, heroPrice],
        { y: 6, autoAlpha: 0.35 },
        { y: 0, autoAlpha: 1, duration: 0.24, ease: 'power2.out', overwrite: 'auto' }
      );
    }
  }

  function bedPanFor(index) {
    const ratio = index / Math.max(1, specimens.length - 1);
    return 5 - ratio * 10;
  }

  function goTo(targetIndex, source = 'pointer', explicitDir = 0) {
    const nextIdx = (targetIndex + specimens.length) % specimens.length;
    if (nextIdx === activeIndex) {
      if (gsap && !prefersReducedMotion.matches) {
        gsap.to(slideEls[activeIndex], { x: 0, duration: 0.2, ease: 'power2.out' });
      }
      return;
    }

    const prevIdx = activeIndex;
    const dir = explicitDir !== 0 ? explicitDir : (nextIdx > prevIdx ? 1 : -1);
    activeIndex = nextIdx;

    const outgoing = slideEls[prevIdx];
    const incoming = slideEls[activeIndex];
    const panX = bedPanFor(activeIndex);

    const instant = source === 'keyboard' || prefersReducedMotion.matches || !gsap;

    if (instant) {
      slideEls.forEach((el, i) => {
        if (gsap) gsap.killTweensOf(el);
        el.style.opacity = i === activeIndex ? '1' : '0';
        el.style.visibility = i === activeIndex ? 'visible' : 'hidden';
        el.style.transform = 'none';
      });
      if (cocoPan) cocoPan.style.transform = `translateX(${panX}%)`;
      updateReadout(specimens[activeIndex], false);
      return;
    }

    gsap.killTweensOf([outgoing, incoming]);

    gsap.to(outgoing, {
      xPercent: -14 * dir,
      x: 0,
      scale: 0.94,
      autoAlpha: 0,
      duration: 0.24,
      ease: 'power2.out',
      overwrite: true,
    });

    gsap.fromTo(
      incoming,
      {
        xPercent: 16 * dir,
        x: 0,
        scale: 0.95,
        autoAlpha: 0,
      },
      {
        xPercent: 0,
        x: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.36,
        ease: 'power4.out',
        overwrite: true,
      }
    );

    if (cocoPan) {
      gsap.to(cocoPan, {
        xPercent: panX,
        duration: 0.48,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    updateReadout(specimens[activeIndex], true);
  }

  updateReadout(specimens[0], false);
  if (gsap && cocoPan && !prefersReducedMotion.matches) {
    gsap.set(cocoPan, { xPercent: bedPanFor(0) });
  }

  document.querySelector('#hero-prev-btn')?.addEventListener('click', (e) => {
    goTo(activeIndex - 1, e.detail === 0 ? 'keyboard' : 'pointer', -1);
  });

  document.querySelector('#hero-next-btn')?.addEventListener('click', (e) => {
    goTo(activeIndex + 1, e.detail === 0 ? 'keyboard' : 'pointer', 1);
  });

  prevPreviewBtn?.addEventListener('click', (e) => {
    goTo(activeIndex - 1, e.detail === 0 ? 'keyboard' : 'pointer', -1);
  });

  nextPreviewBtn?.addEventListener('click', (e) => {
    goTo(activeIndex + 1, e.detail === 0 ? 'keyboard' : 'pointer', 1);
  });

  lightToggleBtn?.addEventListener('click', () => {
    const isStudio = heroStage.getAttribute('data-light') === 'studio';
    const next = isStudio ? 'basking' : 'studio';
    heroStage.setAttribute('data-light', next);
    lightToggleBtn.setAttribute('aria-pressed', String(!isStudio));
    lightLabel.textContent = next === 'studio' ? '5200K' : '2900K';
  });

  heroStage.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1, 'keyboard', -1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1, 'keyboard', 1);
    }
  });

  // Pointer & touch drag on the center showcase
  if (gsap && Observer && centerShowcase) {
    let dragX = 0;
    let dragT0 = 0;

    Observer.create({
      target: centerShowcase,
      type: 'pointer,touch',
      axis: 'x',
      lockAxis: true,
      dragMinimum: 6,
      onPress: () => {
        dragX = 0;
        dragT0 = performance.now();
      },
      onDrag: (self) => {
        dragX += self.deltaX;
        if (prefersReducedMotion.matches) return;
        const clamped = Math.max(-96, Math.min(96, dragX * 0.44));
        gsap.set(slideEls[activeIndex], { x: clamped });
      },
      onRelease: () => {
        if (Math.abs(dragX) < 4) return;
        const dt = Math.max(1, performance.now() - dragT0);
        const velocity = Math.abs(dragX) / dt;
        if (Math.abs(dragX) > 46 || velocity > 0.12) {
          const dir = dragX < 0 ? 1 : -1;
          goTo(activeIndex + dir, 'pointer', dir);
        } else if (!prefersReducedMotion.matches) {
          gsap.to(slideEls[activeIndex], { x: 0, duration: 0.22, ease: 'power2.out' });
        }
        dragX = 0;
      },
    });
  }

  // Subtle overhead basking light tracking on desktop
  if (gsap && spotlight && canHoverFine.matches && !prefersReducedMotion.matches) {
    const xTo = gsap.quickTo(spotlight, 'x', { duration: 0.6, ease: 'power2.out' });
    heroStage.addEventListener('pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      xTo(nx * 110);
    });
    heroStage.addEventListener('pointerleave', () => xTo(0));
  }
}

// ============================================================================
// 4. Simple NocoDB-Ready Catalog Grid with GSAP Flip
// ============================================================================

const grid = document.querySelector('#specimen-grid');

if (grid) {
  const searchInput = document.querySelector('#search-input');
  const searchClear = document.querySelector('#search-clear');
  const sexGroup = document.querySelector('[data-filter="sex"]');
  const stageGroup = document.querySelector('[data-filter="stage"]');
  const sortSelect = document.querySelector('#sort-select');
  const onlyAvailToggle = document.querySelector('#only-available');
  const shownCount = document.querySelector('#shown-count');
  const resetBtn = document.querySelector('#reset-filters');
  const emptyState = document.querySelector('#empty-state');
  const emptyReset = document.querySelector('#empty-reset');
  const availTotalEl = document.querySelector('#avail-total');
  const allTotalEl = document.querySelector('#all-total');

  const availableCount = specimens.filter((s) => s.status === 'Disponible').length;
  if (availTotalEl) availTotalEl.textContent = `${availableCount} ${availableCount === 1 ? 'disponible' : 'disponibles'}`;
  if (allTotalEl) allTotalEl.textContent = `${specimens.length} en registro`;

  const state = {
    query: '',
    sex: '',
    stage: '',
    sort: 'recent',
    onlyAvailable: false,
  };

  // Mount cards once so GSAP Flip can animate layout & sorting smoothly
  const cardByCode = new Map();
  specimens.forEach((spec) => {
    const article = document.createElement('article');
    article.className = 'specimen-card';
    article.dataset.code = spec.code;
    const waLabel = spec.status === 'Disponible' ? 'Comprar por WhatsApp' : 'Consultar por WhatsApp';
    article.innerHTML = `
      <a class="card-studio-box" href="/ejemplares/?codigo=${encodeURIComponent(spec.code)}" style="${postureStyle(spec)}" aria-label="Ver ficha de ${spec.morph}">
        <img class="card-studio-bg" src="/assets/coco-chip-carpet.webp" alt="" width="960" height="717" loading="lazy">
        <div class="card-studio-scrim" aria-hidden="true"></div>
        <div class="light-particles card-particles" data-particle-field="card" aria-hidden="true"></div>
        <div class="card-top-overlay">
          <span class="card-id-tag tabular">${spec.code}</span>
          ${statusPillHtml(spec.status)}
        </div>
        <div class="contact-shadow" aria-hidden="true"></div>
        <img class="card-cutout" src="${spec.image}" alt="Pitón bola ${spec.morph}" width="${spec.width}" height="${spec.height}" loading="lazy">
        <span class="card-logo-seal" aria-hidden="true">
          <img src="/assets/egc-logo.webp" alt="" width="40" height="40" loading="lazy">
        </span>
      </a>

      <div class="card-title-row">
        <h2 class="card-morph"><a href="/ejemplares/?codigo=${encodeURIComponent(spec.code)}">${spec.morph}</a></h2>
        <strong class="card-price tabular">${formatPrice(spec.price)}</strong>
      </div>

      <p class="card-meta-line">Python regius · ${spec.ratio} ${spec.sex} · ${spec.stage}</p>

      <div class="card-actions">
        <a class="btn btn-sm btn-outline" href="/ejemplares/?codigo=${encodeURIComponent(spec.code)}">Ver ficha</a>
        <a class="btn btn-sm btn-primary" href="${whatsappUrl(spec)}" target="_blank" rel="noopener noreferrer">${waLabel}</a>
      </div>
    `;
    cardByCode.set(spec.code, article);
    grid.appendChild(article);
  });

  function applyCatalog(withFlip = true) {
    const q = state.query.trim().toLocaleLowerCase('es-MX');
    const hasFilters = Boolean(q || state.sex || state.stage || state.onlyAvailable || state.sort !== 'recent');

    if (searchClear) searchClear.hidden = !q;
    if (resetBtn) resetBtn.hidden = !hasFilters;

    const allCards = Array.from(cardByCode.values());
    const canFlip = Boolean(withFlip && gsap && Flip && !prefersReducedMotion.matches);
    const flipState = canFlip ? Flip.getState(allCards) : null;

    const sorted = [...specimens].sort((a, b) => {
      if (state.sort === 'price-asc') return a.price - b.price;
      if (state.sort === 'price-desc') return b.price - a.price;
      return a.order - b.order;
    });

    let visibleCount = 0;

    sorted.forEach((spec) => {
      const el = cardByCode.get(spec.code);
      if (!el) return;
      grid.appendChild(el);

      const matchesQ = !q || `${spec.morph} ${spec.code}`.toLocaleLowerCase('es-MX').includes(q);
      const matchesSex = !state.sex || spec.sex === state.sex;
      const matchesStage = !state.stage || spec.stage === state.stage;
      const matchesAvail = !state.onlyAvailable || spec.status === 'Disponible';

      const visible = matchesQ && matchesSex && matchesStage && matchesAvail;
      el.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    shownCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'ejemplar mostrado' : 'ejemplares mostrados'}`;
    emptyState.hidden = visibleCount > 0;
    grid.hidden = visibleCount === 0;

    if (flipState && visibleCount > 0) {
      Flip.from(flipState, {
        duration: 0.34,
        ease: 'power3.out',
        scale: true,
        absoluteOnLeave: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.24, ease: 'power2.out' }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.96, duration: 0.16, ease: 'power2.out' }),
      });
    }
  }

  searchInput?.addEventListener('input', () => {
    state.query = searchInput.value;
    applyCatalog(false);
  });

  searchClear?.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    applyCatalog(true);
    searchInput.focus();
  });

  function bindSeg(groupEl, key) {
    groupEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state[key] = btn.dataset.val || '';
      groupEl.querySelectorAll('.seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applyCatalog(true);
    });
  }

  bindSeg(sexGroup, 'sex');
  bindSeg(stageGroup, 'stage');

  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    applyCatalog(true);
  });

  onlyAvailToggle?.addEventListener('change', () => {
    state.onlyAvailable = onlyAvailToggle.checked;
    applyCatalog(true);
  });

  function resetAll() {
    state.query = '';
    state.sex = '';
    state.stage = '';
    state.sort = 'recent';
    state.onlyAvailable = false;
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'recent';
    if (onlyAvailToggle) onlyAvailToggle.checked = false;
    sexGroup?.querySelectorAll('.seg-btn').forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0)));
    stageGroup?.querySelectorAll('.seg-btn').forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0)));
    applyCatalog(true);
  }

  resetBtn?.addEventListener('click', resetAll);
  emptyReset?.addEventListener('click', resetAll);
}

// ============================================================================
// 5. Individual Specimen Page (/ejemplares/?codigo=EGC-00X)
// ============================================================================

const fichaRoot = document.querySelector('#ficha-root');

if (fichaRoot) {
  const codeParam = new URLSearchParams(window.location.search).get('codigo');
  const idx = specimens.findIndex((s) => s.code.toUpperCase() === (codeParam || '').toUpperCase());
  const spec = idx >= 0 ? specimens[idx] : null;

  if (!spec) {
    fichaRoot.innerHTML = `
      <div class="empty-state">
        <h1 style="margin:0; font-family: var(--font-display)">Ejemplar no encontrado</h1>
        <p>Consulta el catálogo para elegir uno de los ejemplares registrados.</p>
        <a class="btn btn-sm btn-primary" href="/#catalogo">Volver al catálogo</a>
      </div>
    `;
  } else {
    document.title = `${spec.morph} (${spec.code}) | EGC Pythons`;
    const prevSpec = specimens[(idx - 1 + specimens.length) % specimens.length];
    const nextSpec = specimens[(idx + 1) % specimens.length];
    const ctaText = spec.status === 'Disponible' ? 'Comprar por WhatsApp' : 'Preguntar por proyectos similares';

    fichaRoot.innerHTML = `
      <div class="ficha-grid">
        <div class="ficha-stage" style="${postureStyle(spec)}">
          <img class="card-studio-bg" src="/assets/coco-chip-stage.webp" alt="" width="1376" height="768" fetchpriority="high">
          <div class="card-studio-scrim" aria-hidden="true"></div>
          <div class="light-particles card-particles" data-particle-field="card" aria-hidden="true"></div>
          <div class="card-top-overlay">
            <span class="card-id-tag tabular">${spec.code}</span>
            ${statusPillHtml(spec.status)}
          </div>
          <div class="contact-shadow" aria-hidden="true"></div>
          <img class="card-cutout" src="${spec.image}" alt="Pitón bola ${spec.morph}" width="${spec.width}" height="${spec.height}" fetchpriority="high">
          <span class="card-logo-seal" aria-hidden="true">
            <img src="/assets/egc-logo.webp" alt="" width="44" height="44">
          </span>
        </div>

        <div class="ficha-info">
          <div class="ficha-top-meta">
            <span class="ficha-code tabular">${spec.code} · Python regius</span>
            ${statusPillHtml(spec.status)}
          </div>

          <h1 class="ficha-title">${spec.morph}</h1>

          <dl class="ficha-specs">
            <div class="ficha-spec-item">
              <dt>Sexo</dt>
              <dd class="tabular">${spec.ratio} ${spec.sex}</dd>
            </div>
            <div class="ficha-spec-item">
              <dt>Etapa</dt>
              <dd>${spec.stage}</dd>
            </div>
            <div class="ficha-spec-item">
              <dt>Disponibilidad</dt>
              <dd>${spec.status}</dd>
            </div>
          </dl>

          <div class="ficha-price-block">
            <strong class="ficha-price tabular">${formatPrice(spec.price)}</strong>
            <span class="ficha-note">Valor demostrativo</span>
          </div>

          <div class="ficha-actions">
            <a class="btn btn-primary" href="${whatsappUrl(spec)}" target="_blank" rel="noopener noreferrer">${ctaText}</a>
            <a class="btn btn-outline" href="/#catalogo">Ver más ejemplares</a>
          </div>

          <p class="ficha-note">Fotografía real de colección de EGC Pythons. Precio y disponibilidad simulados para demostración.</p>
        </div>
      </div>

      <nav class="ficha-adjacent" aria-label="Otros ejemplares">
        <a class="btn btn-sm btn-outline" href="/ejemplares/?codigo=${encodeURIComponent(prevSpec.code)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m15 6-6 6 6 6"/></svg>
          <span>${prevSpec.code}: ${prevSpec.morph}</span>
        </a>
        <a class="btn btn-sm btn-outline" href="/ejemplares/?codigo=${encodeURIComponent(nextSpec.code)}">
          <span>${nextSpec.code}: ${nextSpec.morph}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6"/></svg>
        </a>
      </nav>
    `;
  }
}

// ============================================================================
// 6. Compositor-Driven Warm Illumination Particles (2900K Basking Dust Motes)
// ============================================================================

function mountLightParticles() {
  const fields = document.querySelectorAll('[data-particle-field]');
  if (!fields.length) return;

  // Deterministic PRNG (Mulberry32) so particle placement is balanced & reproducible
  let seed = 0x9e3779b9;
  const rand = () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const PATHS = ['mote-drift-a', 'mote-drift-b', 'mote-drift-c'];

  const CONFIG = {
    hero: { count: 48, minSize: 2.6, maxSize: 13.5, coneBias: true },
    catalog: { count: 32, minSize: 2.6, maxSize: 12.0, coneBias: false },
    projects: { count: 16, minSize: 2.5, maxSize: 10.5, coneBias: false },
    card: { count: 8, minSize: 2.4, maxSize: 7.2, coneBias: true },
  };

  fields.forEach((container) => {
    const kind = container.getAttribute('data-particle-field') || 'catalog';
    const cfg = CONFIG[kind] || CONFIG.catalog;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < cfg.count; i += 1) {
      const mote = document.createElement('span');
      const rTier = rand();
      let tier = 'mote-spark';
      let size = cfg.minSize + rand() * 2.2;

      if (rTier > 0.84) {
        tier = 'mote-bokeh';
        size = Math.max(8.5, cfg.maxSize * (0.72 + rand() * 0.28));
      } else if (rTier > 0.46) {
        tier = 'mote-glow';
        size = 4.8 + rand() * Math.min(4.4, cfg.maxSize * 0.4);
      }

      // Bias ~58% of hero/card particles toward the warm overhead basking cone
      let x;
      let y;
      if (cfg.coneBias && i % 5 !== 0) {
        const spread = 0.22 + rand() * 0.56; // 22%..78% (visible on mobile & desktop center)
        x = spread * 100;
        y = (0.06 + Math.pow(rand(), 1.18) * 0.82) * 100;
      } else {
        x = (0.04 + rand() * 0.92) * 100;
        y = (0.05 + rand() * 0.88) * 100;
      }

      const duration = (7.2 + rand() * 6.4).toFixed(2);
      const delay = (-rand() * 13.5).toFixed(2);
      const pathName = PATHS[i % PATHS.length];

      mote.className = `light-mote ${tier}`;
      mote.style.cssText = `left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;animation-name:${pathName};animation-duration:${duration}s;animation-delay:${delay}s;`;
      frag.appendChild(mote);
    }

    container.appendChild(frag);
  });
}

mountLightParticles();

