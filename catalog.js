// ============================================================================
// EGC Pythons — Interactive Coco-Chip Stage, GSAP Flip Catalog & Specimen Sheet
// ============================================================================

const specimens = [
  {
    code: 'EGC-001',
    morph: 'Mystic/Mojave Ultramel het Clown',
    sex: 'Hembra',
    ratio: '0.1',
    stage: 'Juvenil',
    status: 'Disponible',
    price: 8500,
    photo: '01',
    width: 883,
    height: 776,
    weightRef: '420 g',
    feedingRef: 'Rata destetada descongelada cada 7 días',
    geneTags: ['mystic', 'mojave', 'ultramel', 'clown'],
    genes: [
      { name: 'Mystic / Mojave', role: 'Co-dom (BEL)', inheritance: 'codom', detail: 'Complejo Blue Eyed Leucistic con contraste crema y dorsales definidos' },
      { name: 'Ultramel', role: 'Recesivo', inheritance: 'recesivo', detail: 'Sustituye melanina negra por tonos caramelo tostado, lavanda y oro cálido' },
      { name: 'het Clown', role: 'Portador 100%', inheritance: 'het', detail: 'Portadora genética verificada para proyectos Ultramel Clown' },
    ],
    posture: { shadowW: '62%', shadowH: '24%', shadowBottom: '8%', maxW: '78%', maxH: '88%', snakeY: '2%' },
  },
  {
    code: 'EGC-002',
    morph: 'Super Spotnose Clown het DG',
    sex: 'Macho',
    ratio: '1.0',
    stage: 'Cría',
    status: 'Disponible',
    price: 9400,
    photo: '02',
    width: 1031,
    height: 820,
    weightRef: '195 g',
    feedingRef: 'Rata fuzz descongelada cada 6 días',
    geneTags: ['spotnose', 'clown', 'dg'],
    genes: [
      { name: 'Super Spotnose', role: 'Súper Co-dom', inheritance: 'codom', detail: 'Forma homocigota (Power Ball) que transmite Spotnose al 100% de su descendencia' },
      { name: 'Clown', role: 'Recesivo', inheritance: 'recesivo', detail: 'Rediseña el patrón cefálico y concentra banda dorsal de alto contraste' },
      { name: 'het Desert Ghost', role: 'Portador 100%', inheritance: 'het', detail: 'Base clave para proyectos Desert Ghost Clown que conservan limpieza en edad adulta' },
    ],
    posture: { shadowW: '68%', shadowH: '25%', shadowBottom: '7%', maxW: '82%', maxH: '88%', snakeY: '2%' },
  },
  {
    code: 'EGC-003',
    morph: 'YB Hypo',
    sex: 'Hembra',
    ratio: '0.1',
    stage: 'Juvenil',
    status: 'Apartado',
    price: 5200,
    photo: '03',
    width: 1040,
    height: 303,
    weightRef: '380 g',
    feedingRef: 'Rata pequeña descongelada cada 7 días',
    geneTags: ['yb', 'hypo'],
    genes: [
      { name: 'Yellow Belly', role: 'Co-dom', inheritance: 'codom', detail: 'Intensifica las llamas laterales amarillas y limpia el vientre con borde ajedrezado' },
      { name: 'Hypo (Ghost)', role: 'Recesivo', inheritance: 'recesivo', detail: 'Suaviza los pigmentos oscuros hacia tonos oliva, mostaza y ámbar satinado' },
    ],
    posture: { shadowW: '86%', shadowH: '16%', shadowBottom: '18%', maxW: '92%', maxH: '68%', snakeY: '10%' },
  },
  {
    code: 'EGC-004',
    morph: 'Chocolate Mojave DH Clown Hypo',
    sex: 'Macho',
    ratio: '1.0',
    stage: 'Adulto',
    status: 'Vendido',
    price: 7200,
    photo: '04',
    width: 1040,
    height: 397,
    weightRef: '1,150 g',
    feedingRef: 'Rata mediana descongelada cada 12 días',
    geneTags: ['chocolate', 'mojave', 'clown', 'hypo'],
    genes: [
      { name: 'Chocolate', role: 'Co-dom', inheritance: 'codom', detail: 'Oscurece y satura el dorso con tonos cacao profundo y marcaje nítido' },
      { name: 'Mojave', role: 'Co-dom', inheritance: 'codom', detail: 'Abre medallones laterales claros que contrastan sobre la base Chocolate' },
      { name: 'DH Clown Hypo', role: 'Doble Het', inheritance: 'het', detail: 'Reproductor doble portador para líneas Clown Ghost oscuras' },
    ],
    posture: { shadowW: '82%', shadowH: '19%', shadowBottom: '15%', maxW: '90%', maxH: '74%', snakeY: '8%' },
  },
  {
    code: 'EGC-005',
    morph: 'Huffman Fire Hypo het Ultramel',
    sex: 'Hembra',
    ratio: '0.1',
    stage: 'Juvenil',
    status: 'Disponible',
    price: 7800,
    photo: '05',
    width: 1040,
    height: 736,
    weightRef: '460 g',
    feedingRef: 'Rata pequeña descongelada cada 7 días',
    geneTags: ['huffman', 'fire', 'hypo', 'ultramel'],
    genes: [
      { name: 'Huffman', role: 'Co-dom', inheritance: 'codom', detail: 'Reorganiza los anillos laterales con granulado fino y vientre despejado' },
      { name: 'Fire', role: 'Co-dom', inheritance: 'codom', detail: 'Eleva la luminosidad crema a medida que el ejemplar gana talla' },
      { name: 'Hypo', role: 'Recesivo', inheritance: 'recesivo', detail: 'Aporta acabado pastel aterciopelado sin perder definición de dibujo' },
      { name: 'het Ultramel', role: 'Portador 100%', inheritance: 'het', detail: 'Lista para proyectos dobles recesivos Hypo Ultramel' },
    ],
    posture: { shadowW: '74%', shadowH: '24%', shadowBottom: '7%', maxW: '84%', maxH: '86%', snakeY: '3%' },
  },
  {
    code: 'EGC-006',
    morph: 'Fire YB het Ultramel',
    sex: 'Macho',
    ratio: '1.0',
    stage: 'Cría',
    status: 'Disponible',
    price: 4900,
    photo: '06',
    width: 975,
    height: 820,
    weightRef: '210 g',
    feedingRef: 'Rata fuzz descongelada cada 6 días',
    geneTags: ['fire', 'yb', 'ultramel'],
    genes: [
      { name: 'Fire', role: 'Co-dom', inheritance: 'codom', detail: 'Limpia pigmento oscuro y realza los flancos dorados desde etapa juvenil' },
      { name: 'Yellow Belly', role: 'Co-dom', inheritance: 'codom', detail: 'Sinergia clásica FireFly/FireYB que enciende tonos ámbar en vientre y costados' },
      { name: 'het Ultramel', role: 'Portador 100%', inheritance: 'het', detail: 'Macho base accesible para incorporar Fire y Yellow Belly en línea Ultramel' },
    ],
    posture: { shadowW: '70%', shadowH: '24%', shadowBottom: '8%', maxW: '80%', maxH: '88%', snakeY: '2%' },
  },
];

const WHATSAPP_BASE = 'https://wa.me/529933953195';

const currencyFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

const formatPrice = (amount) => `${currencyFormatter.format(amount)} MXN`;

const cutoutPath = (specimen) => `/assets/specimens/${specimen.photo}-cut.webp`;

const locusLabel = (specimen) => `${specimen.genes.length} ${specimen.genes.length === 1 ? 'gen' : 'genes'}`;

const postureStyle = (specimen) => {
  const p = specimen.posture;
  return `--shadow-w:${p.shadowW};--shadow-h:${p.shadowH};--shadow-bottom:${p.shadowBottom};--snake-max-w:${p.maxW};--snake-max-h:${p.maxH};--snake-y:${p.snakeY}`;
};

function whatsappUrl(specimen) {
  if (!specimen) {
    return `${WHATSAPP_BASE}?text=${encodeURIComponent('Hola, EGC Pythons. Me gustaría resolver algunas dudas sobre sus nuevos nacimientos y proyectos en camino.')}`;
  }
  const message = specimen.status === 'Disponible'
    ? `Hola, EGC Pythons. Me interesa el ejemplar ${specimen.morph} (${specimen.code}) que vi en el catálogo y me gustaría confirmar disponibilidad.`
    : `Hola, EGC Pythons. Vi el ejemplar ${specimen.morph} (${specimen.code}) y me gustaría preguntar por nuevos nacimientos o proyectos similares en camino.`;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

function statusPillHtml(status, surface = 'light') {
  const slug = status.toLowerCase();
  return `<span class="status-pill status-${slug}-${surface}"><span class="status-dot" aria-hidden="true"></span><span>${status}</span></span>`;
}

// Register GSAP and plugins if present
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const Flip = window.Flip;
const Draggable = window.Draggable;
const Observer = window.Observer;

if (gsap) {
  const plugins = [ScrollTrigger, Flip, Draggable, Observer].filter(Boolean);
  if (plugins.length) gsap.registerPlugin(...plugins);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)');

// ============================================================================
// 1. Global WhatsApp Links, Adaptive Header Theme & Mobile Popover Menu
// ============================================================================

const headerWhatsapp = document.querySelector('#header-whatsapp');
if (headerWhatsapp) headerWhatsapp.href = whatsappUrl();

const contactWhatsapp = document.querySelector('#contact-whatsapp');
if (contactWhatsapp) contactWhatsapp.href = whatsappUrl();

const siteHeader = document.querySelector('#site-header');
const surfaceSections = document.querySelectorAll('[data-header-surface]');

if (siteHeader && surfaceSections.length > 0) {
  const updateHeaderTheme = () => {
    const probeY = 68;
    let matchedTheme = 'dark';
    for (const sec of surfaceSections) {
      if (sec.hidden) continue;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        matchedTheme = sec.getAttribute('data-header-surface') || 'dark';
        break;
      }
    }
    if (siteHeader.getAttribute('data-theme') !== matchedTheme) {
      siteHeader.setAttribute('data-theme', matchedTheme);
    }
  };

  window.addEventListener('scroll', updateHeaderTheme, { passive: true });
  window.addEventListener('resize', updateHeaderTheme, { passive: true });
  updateHeaderTheme();
}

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
// 2. Quick-View Specimen Sheet (<dialog> with Velocity Swipe Dismissal)
// ============================================================================

const dialog = document.querySelector('#specimen-dialog');
const dialogBody = document.querySelector('#dialog-body');
const dialogCode = document.querySelector('#dialog-code');
const dialogStatusWrap = document.querySelector('#dialog-status-wrap');
const dialogCloseBtn = document.querySelector('#dialog-close');
let lastFocusedTrigger = null;

function openQuickView(specimen, triggerEl = null) {
  if (!dialog || !dialogBody) return;
  lastFocusedTrigger = triggerEl || document.activeElement;

  dialogCode.textContent = specimen.code;
  dialogStatusWrap.innerHTML = statusPillHtml(specimen.status, 'light');

  const ctaLabel = specimen.status === 'Disponible' ? 'Apartar o comprar por WhatsApp' : 'Preguntar por proyectos similares';

  dialogBody.innerHTML = `
    <div class="dialog-stage" id="dialog-stage" data-light="basking" style="${postureStyle(specimen)}">
      <img class="plinth-bg" src="/assets/coco-chip-stage.webp" alt="" width="1376" height="768">
      <div class="coco-bed-vignette" aria-hidden="true"></div>
      <div class="basking-cone" aria-hidden="true"></div>
      <div class="terrarium-hud">
        <div class="hud-readings tabular">
          <span class="hud-item"><span class="hud-dot-warm" aria-hidden="true"></span><span>Python regius</span></span>
          <span class="hud-item"><span>${locusLabel(specimen)}</span></span>
        </div>
        <div class="hud-controls-top">
          <button type="button" class="light-toggle-btn" id="dialog-light-btn" aria-pressed="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path stroke-linecap="round" d="M12 3v2m0 14v2M3 12h2m14 0h2m-2.9-6.1-1.4 1.4M7.3 16.7l-1.4 1.4m0-12.2 1.4 1.4m9.4 9.4 1.4 1.4"/>
            </svg>
            <span id="dialog-light-text">Luz 2900K</span>
          </button>
        </div>
      </div>
      <div class="plinth-shadow" aria-hidden="true"></div>
      <img class="plinth-cutout" src="${cutoutPath(specimen)}" alt="Pitón bola ${specimen.morph}" width="${specimen.width}" height="${specimen.height}">
    </div>

    <div>
      <h2 class="section-title" id="dialog-morph-title" style="font-size: 1.65rem; margin-bottom: 6px">${specimen.morph}</h2>
      <p class="section-desc" style="font-size: 0.9375rem">Python regius · Reproducción selectiva EGC Pythons</p>
    </div>

    <dl class="dialog-specs-table" style="margin: 0">
      <div class="spec-cell">
        <dt>Sexo y notación</dt>
        <dd class="tabular">${specimen.ratio} ${specimen.sex}</dd>
      </div>
      <div class="spec-cell">
        <dt>Etapa y peso ref.</dt>
        <dd class="tabular">${specimen.stage} · ${specimen.weightRef}</dd>
      </div>
      <div class="spec-cell">
        <dt>Alimentación habitual</dt>
        <dd>${specimen.feedingRef}</dd>
      </div>
      <div class="spec-cell">
        <dt>Valor demostrativo</dt>
        <dd class="tabular" style="font-family: var(--font-mono); color: var(--husk-accent)">${formatPrice(specimen.price)}</dd>
      </div>
    </dl>

    <div>
      <h3 style="margin: 0 0 10px; font-family: var(--font-display); font-size: 1.05rem; font-weight: 600">Composición genética</h3>
      <div class="gene-breakdown-list">
        ${specimen.genes.map((g) => `
          <div class="gene-breakdown-item">
            <div>
              <div class="gene-breakdown-name">${g.name}</div>
              <div style="font-size: 0.8125rem; color: var(--light-ink-secondary); margin-top: 2px">${g.detail}</div>
            </div>
            <span class="gene-breakdown-type">${g.role}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 10px; padding-top: 8px; border-top: 1px solid var(--light-line)">
      <a class="btn btn-primary-light" style="flex: 1" href="${whatsappUrl(specimen)}" target="_blank" rel="noopener noreferrer">${ctaLabel}</a>
      <a class="btn btn-secondary-light" href="/ejemplares/?codigo=${specimen.code}">Ficha completa</a>
    </div>
  `;

  const dlgLightBtn = dialogBody.querySelector('#dialog-light-btn');
  const dlgStage = dialogBody.querySelector('#dialog-stage');
  const dlgLightText = dialogBody.querySelector('#dialog-light-text');
  if (dlgLightBtn && dlgStage) {
    dlgLightBtn.addEventListener('click', () => {
      const isStudio = dlgStage.getAttribute('data-light') === 'studio';
      const nextMode = isStudio ? 'basking' : 'studio';
      dlgStage.setAttribute('data-light', nextMode);
      dlgLightBtn.setAttribute('aria-pressed', String(!isStudio));
      dlgLightText.textContent = nextMode === 'studio' ? 'Estudio 5200K' : 'Luz 2900K';
    });
  }

  if (!dialog.open) {
    dialog.showModal();
  }
}

function closeQuickView() {
  if (!dialog || !dialog.open) return;
  dialog.close();
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
    lastFocusedTrigger.focus();
  }
}

if (dialog) {
  dialogCloseBtn?.addEventListener('click', closeQuickView);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeQuickView();
  });

  dialog.addEventListener('close', () => {
    dialog.style.transform = '';
  });

  // Touch drag-to-dismiss with Emil Kowalski velocity threshold (velocity > 0.11)
  let dragStart = null;
  dialog.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || !e.isPrimary) return;
    const shell = document.querySelector('#dialog-shell');
    if (shell && shell.scrollTop > 4) return;
    dragStart = { x: e.clientX, y: e.clientY, t: performance.now() };
  });

  dialog.addEventListener('pointerup', (e) => {
    if (!dragStart || !e.isPrimary) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    const dt = Math.max(1, performance.now() - dragStart.t);
    dragStart = null;
    const isMobileSheet = window.innerWidth <= 680;
    const dist = isMobileSheet ? dy : dx;
    const velocity = dist / dt;
    if (dist > 72 || (dist > 20 && velocity > 0.11)) {
      closeQuickView();
    }
  });
}

// ============================================================================
// 3. Interactive Coco-Chip Hero Carousel (GSAP + Parallax + Observer Drag)
// ============================================================================

const carouselRoot = document.querySelector('#coco-carousel');

if (carouselRoot) {
  const viewport = document.querySelector('#terrarium-viewport');
  const stageSlidesWrap = document.querySelector('#stage-slides');
  const cocoBedLayer = document.querySelector('#coco-bed-layer');
  const fgChips = document.querySelector('#coco-fg-chips');
  const baskingCone = document.querySelector('#basking-cone');
  const dock = document.querySelector('#coco-dock');

  const activeCode = document.querySelector('#active-code');
  const activeSexStage = document.querySelector('#active-sex-stage');
  const activeStatus = document.querySelector('#active-status');
  const activeMorph = document.querySelector('#active-morph');
  const activeGenes = document.querySelector('#active-genes');
  const activePrice = document.querySelector('#active-price');
  const activeQuickviewBtn = document.querySelector('#active-quickview');
  const activeWhatsappLink = document.querySelector('#active-whatsapp');

  const hudLoci = document.querySelector('#hud-loci');
  const hudCounter = document.querySelector('#hud-counter');
  const lightToggleBtn = document.querySelector('#stage-light-toggle');
  const lightToggleLabel = document.querySelector('#stage-light-label');

  // Append slides 1..5 so all 6 cutouts remain mounted & pre-decoded (no src swap flicker)
  specimens.slice(1).forEach((spec, idx) => {
    const realIndex = idx + 1;
    const fig = document.createElement('figure');
    fig.className = 'stage-slide';
    fig.dataset.index = String(realIndex);
    fig.setAttribute('style', postureStyle(spec));
    fig.innerHTML = `
      <div class="specimen-ground-shadow" aria-hidden="true"></div>
      <img src="${cutoutPath(spec)}" alt="Pitón bola ${spec.morph}" width="${spec.width}" height="${spec.height}" decoding="async">
    `;
    stageSlidesWrap.appendChild(fig);
  });

  const slideEls = Array.from(stageSlidesWrap.querySelectorAll('.stage-slide'));

  // Build 6-slot Coco-Chip Dock
  const dockButtons = specimens.map((spec, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-item';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.setAttribute('aria-label', `${spec.code}: ${spec.morph}`);
    btn.innerHTML = `
      <span class="dock-thumb">
        <img src="${cutoutPath(spec)}" alt="" width="80" height="56" loading="lazy">
      </span>
      <span class="dock-code">${spec.code.replace('EGC-', '')}</span>
    `;
    btn.addEventListener('click', (e) => {
      const source = e.detail === 0 ? 'keyboard' : 'pointer';
      goToSlide(idx, source);
    });
    return btn;
  });
  dock.append(...dockButtons);

  let currentIndex = 0;

  function renderActiveReadout(specimen, animate = false) {
    activeCode.textContent = specimen.code;
    activeSexStage.textContent = `${specimen.ratio} ${specimen.sex} · ${specimen.stage}`;
    activeStatus.className = `status-pill status-${specimen.status.toLowerCase()}-dark`;
    activeStatus.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${specimen.status}</span>`;
    activeMorph.textContent = specimen.morph;
    activePrice.textContent = formatPrice(specimen.price);
    activeWhatsappLink.href = whatsappUrl(specimen);
    activeWhatsappLink.textContent = specimen.status === 'Disponible' ? 'Consultar ejemplar' : 'Proyectos similares';

    activeGenes.innerHTML = specimen.genes.map((g) => `
      <span class="gene-chip" data-inheritance="${g.inheritance}">
        <span>${g.name}</span>
        <span class="gene-role">${g.role}</span>
      </span>
    `).join('');

    if (hudLoci) hudLoci.textContent = locusLabel(specimen);
    hudCounter.textContent = `${currentIndex + 1} / ${specimens.length}`;

    if (animate && gsap && !prefersReducedMotion.matches) {
      const chips = activeGenes.querySelectorAll('.gene-chip');
      gsap.fromTo(
        [activeMorph, activePrice],
        { y: 6, autoAlpha: 0.35 },
        { y: 0, autoAlpha: 1, duration: 0.24, ease: 'power2.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        chips,
        { y: 5, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.22,
          ease: 'power2.out',
          stagger: (i) => i * 0.032,
          overwrite: 'auto',
        }
      );
    }
  }

  function substratePanPercent(index) {
    const progress = index / Math.max(1, specimens.length - 1);
    return 7 - progress * 14;
  }

  function goToSlide(targetIndex, source = 'pointer', explicitDir = 0) {
    const nextIndex = (targetIndex + specimens.length) % specimens.length;
    if (nextIndex === currentIndex) {
      if (gsap && !prefersReducedMotion.matches) {
        gsap.to(slideEls[currentIndex], { x: 0, duration: 0.22, ease: 'power2.out' });
      }
      return;
    }

    const prevIndex = currentIndex;
    const dir = explicitDir !== 0 ? explicitDir : (nextIndex > prevIndex ? 1 : -1);
    currentIndex = nextIndex;

    const outgoing = slideEls[prevIndex];
    const incoming = slideEls[currentIndex];
    const bedX = substratePanPercent(currentIndex);

    dockButtons.forEach((btn, i) => {
      btn.setAttribute('aria-selected', String(i === currentIndex));
    });

    // Emil Kowalski rule: never animate keyboard-triggered actions or reduced-motion users
    const instant = source === 'keyboard' || prefersReducedMotion.matches || !gsap;

    if (instant) {
      slideEls.forEach((el, idx) => {
        if (gsap) gsap.killTweensOf(el);
        el.style.opacity = idx === currentIndex ? '1' : '0';
        el.style.visibility = idx === currentIndex ? 'visible' : 'hidden';
        el.style.transform = 'none';
        el.style.filter = '';
      });
      if (cocoBedLayer) cocoBedLayer.style.transform = `translateX(${bedX}%)`;
      renderActiveReadout(specimens[currentIndex], false);
      return;
    }

    // Parallel Cross-Choreography
    gsap.killTweensOf([outgoing, incoming]);

    gsap.to(outgoing, {
      xPercent: -13 * dir,
      x: 0,
      scale: 0.95,
      autoAlpha: 0,
      duration: 0.24,
      ease: 'power2.out',
      overwrite: true,
    });

    gsap.fromTo(
      incoming,
      {
        xPercent: 15 * dir,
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

    if (cocoBedLayer) {
      gsap.to(cocoBedLayer, {
        xPercent: bedX,
        duration: 0.48,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (fgChips) {
      gsap.to(fgChips, {
        xPercent: bedX * 1.45,
        duration: 0.52,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    renderActiveReadout(specimens[currentIndex], true);
  }

  renderActiveReadout(specimens[0], false);
  if (gsap && cocoBedLayer && !prefersReducedMotion.matches) {
    gsap.set(cocoBedLayer, { xPercent: substratePanPercent(0) });
  }

  document.querySelector('#carousel-prev')?.addEventListener('click', (e) => {
    goToSlide(currentIndex - 1, e.detail === 0 ? 'keyboard' : 'pointer', -1);
  });

  document.querySelector('#carousel-next')?.addEventListener('click', (e) => {
    goToSlide(currentIndex + 1, e.detail === 0 ? 'keyboard' : 'pointer', 1);
  });

  activeQuickviewBtn?.addEventListener('click', (e) => {
    openQuickView(specimens[currentIndex], e.currentTarget);
  });

  lightToggleBtn?.addEventListener('click', () => {
    const isStudio = viewport.getAttribute('data-light') === 'studio';
    const next = isStudio ? 'basking' : 'studio';
    viewport.setAttribute('data-light', next);
    lightToggleBtn.setAttribute('aria-pressed', String(!isStudio));
    lightToggleLabel.textContent = next === 'studio' ? 'Estudio 5200K' : 'Luz 2900K';
  });

  carouselRoot.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(currentIndex - 1, 'keyboard', -1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(currentIndex + 1, 'keyboard', 1);
    }
  });

  if (gsap && Observer && viewport) {
    let dragDeltaX = 0;
    let dragStartTime = 0;

    Observer.create({
      target: viewport,
      type: 'pointer,touch',
      axis: 'x',
      lockAxis: true,
      dragMinimum: 6,
      onPress: (self) => {
        if (self.event.target.closest('button')) return;
        dragDeltaX = 0;
        dragStartTime = performance.now();
      },
      onDrag: (self) => {
        if (self.event.target.closest('button')) return;
        dragDeltaX += self.deltaX;
        if (prefersReducedMotion.matches) return;
        const damped = Math.max(-90, Math.min(90, dragDeltaX * 0.42));
        gsap.set(slideEls[currentIndex], { x: damped });
      },
      onRelease: () => {
        if (Math.abs(dragDeltaX) < 4) return;
        const elapsed = Math.max(1, performance.now() - dragStartTime);
        const velocity = Math.abs(dragDeltaX) / elapsed;
        if (Math.abs(dragDeltaX) > 46 || velocity > 0.12) {
          const dir = dragDeltaX < 0 ? 1 : -1;
          goToSlide(currentIndex + dir, 'pointer', dir);
        } else if (!prefersReducedMotion.matches) {
          gsap.to(slideEls[currentIndex], { x: 0, duration: 0.22, ease: 'power2.out' });
        }
        dragDeltaX = 0;
      },
    });
  }

  if (gsap && baskingCone && viewport && canHoverFine.matches && !prefersReducedMotion.matches) {
    const xTo = gsap.quickTo(baskingCone, 'x', { duration: 0.55, ease: 'power2.out' });
    const yTo = gsap.quickTo(baskingCone, 'y', { duration: 0.55, ease: 'power2.out' });

    viewport.addEventListener('pointermove', (e) => {
      const rect = viewport.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.65;
      const ny = (e.clientY - rect.top) / rect.height - 0.35;
      xTo(nx * 72);
      yTo(ny * 54);
    });

    viewport.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  }
}

// ============================================================================
// 4. Editorial Catalog with GSAP Flip Layout Choreography
// ============================================================================

const specimenGrid = document.querySelector('#specimen-grid');

if (specimenGrid) {
  const searchInput = document.querySelector('#filter-search');
  const searchClear = document.querySelector('#search-clear');
  const catalogCount = document.querySelector('#catalog-count');
  const resetFiltersBtn = document.querySelector('#reset-filters');
  const emptyCatalog = document.querySelector('#empty-catalog');
  const emptyResetBtn = document.querySelector('#empty-reset-btn');
  const sexGroup = document.querySelector('[data-filter-group="sex"]');
  const statusGroup = document.querySelector('[data-filter-group="status"]');
  const genePillsWrap = document.querySelector('#gene-filter-pills');

  const filterState = {
    query: '',
    sex: '',
    status: '',
    gene: '',
  };

  specimenGrid.innerHTML = specimens.map((spec) => `
    <article class="specimen-card" data-code="${spec.code}">
      <a class="card-plinth" href="/ejemplares/?codigo=${spec.code}" style="${postureStyle(spec)}" aria-label="Abrir ficha de ${spec.morph}">
        <img class="plinth-bg" src="/assets/coco-chip-carpet.webp" alt="" width="960" height="717" loading="lazy">
        <div class="plinth-scrim" aria-hidden="true"></div>
        <div class="plinth-badges">
          ${statusPillHtml(spec.status, 'dark')}
          <span class="sex-chip tabular">${spec.ratio} ${spec.sex}</span>
        </div>
        <div class="plinth-shadow" aria-hidden="true"></div>
        <img class="plinth-cutout" src="${cutoutPath(spec)}" alt="Pitón bola ${spec.morph}" width="${spec.width}" height="${spec.height}" loading="lazy">
      </a>

      <div class="card-content">
        <div class="card-meta-line">
          <span class="card-code tabular">${spec.code}</span>
          <span class="tabular">${spec.stage} · ${spec.weightRef}</span>
        </div>

        <h3 class="card-title">
          <a href="/ejemplares/?codigo=${spec.code}">${spec.morph}</a>
        </h3>

        <div class="card-genes">
          ${spec.genes.map((g) => `<span class="card-gene-tag" data-inheritance="${g.inheritance}">${g.name}</span>`).join('')}
        </div>

        <div class="card-footer">
          <strong class="card-price tabular">${formatPrice(spec.price)}</strong>
          <div class="card-actions">
            <button type="button" class="card-btn js-quickview" data-code="${spec.code}">Vista rápida</button>
            <a class="card-btn card-btn-fill" href="/ejemplares/?codigo=${spec.code}">Ficha</a>
          </div>
        </div>
      </div>
    </article>
  `).join('');

  const cardMap = new Map();
  specimenGrid.querySelectorAll('.specimen-card').forEach((el) => {
    cardMap.set(el.dataset.code, el);
  });

  specimenGrid.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('.js-quickview');
    if (!qvBtn) return;
    const spec = specimens.find((s) => s.code === qvBtn.dataset.code);
    if (spec) openQuickView(spec, qvBtn);
  });

  function applyFilters(withFlip = true) {
    const q = filterState.query.trim().toLocaleLowerCase('es-MX');
    const hasActiveFilter = Boolean(q || filterState.sex || filterState.status || filterState.gene);

    if (searchClear) searchClear.hidden = !q;
    if (resetFiltersBtn) resetFiltersBtn.hidden = !hasActiveFilter;

    const allCards = Array.from(cardMap.values());
    const canFlip = Boolean(withFlip && gsap && Flip && !prefersReducedMotion.matches);
    const flipState = canFlip ? Flip.getState(allCards) : null;

    let visibleCount = 0;

    specimens.forEach((spec) => {
      const cardEl = cardMap.get(spec.code);
      if (!cardEl) return;

      const haystack = `${spec.morph} ${spec.code} ${spec.genes.map((g) => g.name).join(' ')}`.toLocaleLowerCase('es-MX');
      const matchesQuery = !q || haystack.includes(q);
      const matchesSex = !filterState.sex || spec.sex === filterState.sex;
      const matchesStatus = !filterState.status || spec.status === filterState.status;
      const matchesGene = !filterState.gene || spec.geneTags.includes(filterState.gene);

      const isVisible = matchesQuery && matchesSex && matchesStatus && matchesGene;
      cardEl.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    catalogCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'ejemplar' : 'ejemplares'}`;
    emptyCatalog.hidden = visibleCount > 0;
    specimenGrid.hidden = visibleCount === 0;

    if (flipState && visibleCount > 0) {
      Flip.from(flipState, {
        duration: 0.36,
        ease: 'power3.out',
        scale: true,
        absoluteOnLeave: true,
        onEnter: (elements) => gsap.fromTo(
          elements,
          { autoAlpha: 0, scale: 0.95 },
          { autoAlpha: 1, scale: 1, duration: 0.26, ease: 'power2.out' }
        ),
        onLeave: (elements) => gsap.to(elements, {
          autoAlpha: 0,
          scale: 0.95,
          duration: 0.18,
          ease: 'power2.out',
        }),
      });
    }

    if (ScrollTrigger) ScrollTrigger.refresh();
  }

  searchInput?.addEventListener('input', () => {
    filterState.query = searchInput.value;
    applyFilters(false);
  });

  searchClear?.addEventListener('click', () => {
    searchInput.value = '';
    filterState.query = '';
    applyFilters(true);
    searchInput.focus();
  });

  function bindSegmentedGroup(container, key) {
    if (!container) return;
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      filterState[key] = btn.dataset.value || '';
      container.querySelectorAll('.seg-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      applyFilters(true);
    });
  }

  bindSegmentedGroup(sexGroup, 'sex');
  bindSegmentedGroup(statusGroup, 'status');

  genePillsWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('.gene-filter-btn');
    if (!btn) return;
    const clickedGene = btn.dataset.gene || '';
    filterState.gene = filterState.gene === clickedGene && clickedGene !== '' ? '' : clickedGene;
    genePillsWrap.querySelectorAll('.gene-filter-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String((b.dataset.gene || '') === filterState.gene));
    });
    applyFilters(true);
  });

  function resetAllFilters() {
    filterState.query = '';
    filterState.sex = '';
    filterState.status = '';
    filterState.gene = '';
    if (searchInput) searchInput.value = '';

    sexGroup?.querySelectorAll('.seg-btn').forEach((b, idx) => b.setAttribute('aria-pressed', String(idx === 0)));
    statusGroup?.querySelectorAll('.seg-btn').forEach((b, idx) => b.setAttribute('aria-pressed', String(idx === 0)));
    genePillsWrap?.querySelectorAll('.gene-filter-btn').forEach((b, idx) => b.setAttribute('aria-pressed', String(idx === 0)));

    applyFilters(true);
  }

  resetFiltersBtn?.addEventListener('click', resetAllFilters);
  emptyResetBtn?.addEventListener('click', resetAllFilters);
}

// ============================================================================
// 5. Individual Shareable Specimen Page (/ejemplares/?codigo=EGC-00X)
// ============================================================================

const fichaHeroContent = document.querySelector('#ficha-hero-content');
const fichaDetailsSection = document.querySelector('#ficha-details-section');
const fichaDetailsContent = document.querySelector('#ficha-details-content');

if (fichaHeroContent) {
  const codeParam = new URLSearchParams(window.location.search).get('codigo');
  const index = specimens.findIndex((s) => s.code.toUpperCase() === (codeParam || '').toUpperCase());
  const specimen = index >= 0 ? specimens[index] : null;

  if (!specimen) {
    fichaHeroContent.innerHTML = `
      <div style="max-width: 52ch; padding-block: 32px">
        <h1 class="ficha-title" style="margin-bottom: 12px">Ejemplar no localizado</h1>
        <p class="hero-lead" style="margin-bottom: 24px">El código solicitado no coincide con ninguno de los seis ejemplares de esta colección demostrativa.</p>
        <a class="btn btn-primary-dark" href="/#catalogo">Explorar colección completa</a>
      </div>
    `;
  } else {
    document.title = `${specimen.morph} (${specimen.code}) | EGC Pythons`;

    const prevSpec = specimens[(index - 1 + specimens.length) % specimens.length];
    const nextSpec = specimens[(index + 1) % specimens.length];
    const ctaText = specimen.status === 'Disponible' ? 'Apartar o comprar por WhatsApp' : 'Preguntar por proyectos en camino';

    fichaHeroContent.innerHTML = `
      <div class="ficha-grid">
        <div class="ficha-stage" id="ficha-stage" data-light="basking" style="${postureStyle(specimen)}">
          <img class="plinth-bg" src="/assets/coco-chip-stage.webp" alt="" width="1376" height="768" fetchpriority="high">
          <div class="coco-bed-vignette" aria-hidden="true"></div>
          <div class="basking-cone" aria-hidden="true"></div>
          <div class="terrarium-hud">
            <div class="hud-readings tabular">
              <span class="hud-item"><span class="hud-dot-warm" aria-hidden="true"></span><span>Python regius</span></span>
              <span class="hud-item"><span>${locusLabel(specimen)}</span></span>
            </div>
            <div class="hud-controls-top">
              <button type="button" class="light-toggle-btn" id="ficha-light-btn" aria-pressed="false">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <circle cx="12" cy="12" r="4"/>
                  <path stroke-linecap="round" d="M12 3v2m0 14v2M3 12h2m14 0h2m-2.9-6.1-1.4 1.4M7.3 16.7l-1.4 1.4m0-12.2 1.4 1.4m9.4 9.4 1.4 1.4"/>
                </svg>
                <span id="ficha-light-label">Luz 2900K</span>
              </button>
            </div>
          </div>
          <div class="plinth-shadow" aria-hidden="true"></div>
          <img class="plinth-cutout" src="${cutoutPath(specimen)}" alt="Pitón bola ${specimen.morph}" width="${specimen.width}" height="${specimen.height}" fetchpriority="high">
        </div>

        <div class="ficha-summary">
          <div class="specimen-meta-top">
            <div class="specimen-code-group">
              <span class="code-badge tabular">${specimen.code}</span>
              <span class="meta-divider" aria-hidden="true"></span>
              <span>${specimen.ratio} ${specimen.sex} · ${specimen.stage}</span>
            </div>
            ${statusPillHtml(specimen.status, 'dark')}
          </div>

          <h1 class="ficha-title">${specimen.morph}</h1>
          <p class="hero-lead" style="font-size: 1rem">Ejemplar de Python regius producido mediante reproducción selectiva. Estado, datos de referencia y valor configurados con fines demostrativos para EGC Pythons.</p>

          <div class="genetics-row">
            ${specimen.genes.map((g) => `
              <span class="gene-chip" data-inheritance="${g.inheritance}">
                <span>${g.name}</span>
                <span class="gene-role">${g.role}</span>
              </span>
            `).join('')}
          </div>

          <div class="ficha-price-row">
            <div>
              <span class="price-label" style="display: block">Valor demostrativo</span>
              <strong class="ficha-price">${formatPrice(specimen.price)}</strong>
            </div>
            <span class="price-label tabular">Peso ref. ${specimen.weightRef}</span>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 12px">
            <a class="btn btn-primary-dark" href="${whatsappUrl(specimen)}" target="_blank" rel="noopener noreferrer">${ctaText}</a>
            <a class="btn btn-secondary-dark" href="/#catalogo">Explorar otros ejemplares</a>
          </div>
        </div>
      </div>
    `;

    const fichaStage = document.querySelector('#ficha-stage');
    const fichaLightBtn = document.querySelector('#ficha-light-btn');
    const fichaLightLabel = document.querySelector('#ficha-light-label');
    fichaLightBtn?.addEventListener('click', () => {
      const isStudio = fichaStage.getAttribute('data-light') === 'studio';
      const next = isStudio ? 'basking' : 'studio';
      fichaStage.setAttribute('data-light', next);
      fichaLightBtn.setAttribute('aria-pressed', String(!isStudio));
      fichaLightLabel.textContent = next === 'studio' ? 'Estudio 5200K' : 'Luz 2900K';
    });

    if (fichaDetailsSection && fichaDetailsContent) {
      fichaDetailsSection.hidden = false;
      fichaDetailsContent.innerHTML = `
        <div class="ficha-details-grid">
          <div class="ficha-panel">
            <h2>Desglose de herencia genética</h2>
            <div class="gene-breakdown-list">
              ${specimen.genes.map((g) => `
                <div class="gene-breakdown-item">
                  <div>
                    <div class="gene-breakdown-name">${g.name}</div>
                    <div style="font-size: 0.8125rem; color: var(--light-ink-secondary); margin-top: 2px">${g.detail}</div>
                  </div>
                  <span class="gene-breakdown-type">${g.role}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="ficha-panel">
            <h2>Ficha demostrativa del ejemplar</h2>
            <dl class="dialog-specs-table" style="margin: 0">
              <div class="spec-cell">
                <dt>Especie</dt>
                <dd>Python regius</dd>
              </div>
              <div class="spec-cell">
                <dt>Sexo y notación</dt>
                <dd class="tabular">${specimen.ratio} ${specimen.sex}</dd>
              </div>
              <div class="spec-cell">
                <dt>Alimentación habitual</dt>
                <dd>${specimen.feedingRef}</dd>
              </div>
              <div class="spec-cell">
                <dt>Código de colección</dt>
                <dd class="tabular" style="font-family: var(--font-mono)">${specimen.code}</dd>
              </div>
            </dl>
          </div>
        </div>

        <nav class="ficha-Adjacent-nav" aria-label="Navegar entre ejemplares">
          <a class="btn btn-secondary-light" href="/ejemplares/?codigo=${prevSpec.code}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m15 6-6 6 6 6"/></svg>
            <span>${prevSpec.code}: ${prevSpec.morph}</span>
          </a>
          <a class="btn btn-secondary-light" href="/ejemplares/?codigo=${nextSpec.code}">
            <span>${nextSpec.code}: ${nextSpec.morph}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6"/></svg>
          </a>
        </nav>
      `;
    }
  }
}
