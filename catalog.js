const specimens = [
  { code: 'EGC-001', morph: 'Mystic/Mojave Ultramel het Clown', sex: 'Hembra', stage: 'Juvenil', status: 'Disponible', price: 8500, photo: '01' },
  { code: 'EGC-002', morph: 'Super Spotnose Clown het DG', sex: 'Macho', stage: 'Cría', status: 'Disponible', price: 9400, photo: '02' },
  { code: 'EGC-003', morph: 'YB Hypo', sex: 'Hembra', stage: 'Juvenil', status: 'Apartado', price: 5200, photo: '03' },
  { code: 'EGC-004', morph: 'Chocolate Mojave DH Clown Hypo', sex: 'Macho', stage: 'Adulto', status: 'Vendido', price: 7200, photo: '04' },
  { code: 'EGC-005', morph: 'Huffman Fire Hypo het Ultramel', sex: 'Hembra', stage: 'Juvenil', status: 'Disponible', price: 7800, photo: '05' },
  { code: 'EGC-006', morph: 'Fire YB het Ultramel', sex: 'Macho', stage: 'Cría', status: 'Disponible', price: 4900, photo: '06' },
];

const currency = new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', maximumFractionDigits: 0,
});
const price = specimen => currency.format(specimen.price) + ' MXN';
const state = specimen => `<span class="state ${specimen.status.toLowerCase()}">${specimen.status}</span>`;
const photoPath = (specimen, cutout = false) =>
  `/assets/specimens/${specimen.photo}${cutout ? '-cut' : ''}.webp`;
const picture = (specimen, cutout = false) =>
  `<img class="${cutout ? 'cutout' : ''}" src="${photoPath(specimen, cutout)}" alt="Pitón bola ${specimen.morph}" width="1080" height="1080" loading="lazy">`;

// Mexico's current international format is +52 followed by the 10-digit number.
const whatsapp = 'https://wa.me/529933953195';
const messageIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.6-.8L4 20l.9-4.1A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.5 11.5h7M8.5 14h4"/></svg>';
function whatsappAction(specimen) {
  const label = specimen?.status === 'Disponible' ? 'Comprar por WhatsApp' : 'Consultar por WhatsApp';
  const text = specimen
    ? `Hola, EGC Pythons. Me interesa el ejemplar ${specimen.morph} (${specimen.code}) que vi en el catálogo. ¿Me pueden confirmar disponibilidad y precio?`
    : 'Hola, EGC Pythons. Vi su catálogo y me gustaría conocer los ejemplares disponibles.';
  return `<a class="whatsapp-button" href="${whatsapp}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener noreferrer">${messageIcon}${label}</a>`;
}

const contact = document.querySelector('#whatsapp-contact');
if (contact) contact.innerHTML = whatsappAction();

const cards = document.querySelector('#cards');
if (cards) {
  const search = document.querySelector('#search');
  const sex = document.querySelector('#sex');
  const status = document.querySelector('#status');
  const count = document.querySelector('#count');
  const reset = document.querySelector('#reset-filters');

  function render() {
    const query = search.value.trim().toLocaleLowerCase('es-MX');
    const matches = specimens.filter(specimen =>
      `${specimen.morph} ${specimen.code}`.toLocaleLowerCase('es-MX').includes(query) &&
      (!sex.value || specimen.sex === sex.value) &&
      (!status.value || specimen.status === status.value)
    );
    reset.hidden = !(query || sex.value || status.value);
    count.textContent = `${matches.length} ${matches.length === 1 ? 'ejemplar' : 'ejemplares'}`;
    cards.innerHTML = matches.map(specimen => `
      <article class="card">
        <a class="card-link card-photo" href="/ejemplares/?codigo=${specimen.code}" aria-label="Ver ficha de ${specimen.morph}">${picture(specimen, true)}${state(specimen)}</a>
        <div class="card-body">
            <p class="code">${specimen.code}</p>
            <h3>${specimen.morph}</h3>
            <p class="muted">${specimen.sex} · ${specimen.stage}</p>
          <div class="card-bottom"><strong>${price(specimen)}</strong><a href="/ejemplares/?codigo=${specimen.code}">Ver ficha</a></div>
          ${whatsappAction(specimen)}
        </div>
      </article>`).join('') || '<p class="muted">No hay ejemplares que coincidan con los filtros.</p>';
  }

  search.addEventListener('input', render);
  sex.addEventListener('change', render);
  status.addEventListener('change', render);
  reset.addEventListener('click', () => {
    search.value = sex.value = status.value = '';
    render();
    search.focus();
  });
  render();
}

const detail = document.querySelector('#detail');
if (detail) {
  const code = new URLSearchParams(location.search).get('codigo');
  const specimen = specimens.find(item => item.code === code);
  if (specimen) {
    document.title = `${specimen.morph} | EGC Pythons`;
    detail.innerHTML = `
      <div class="detail-photo">${picture(specimen)}</div>
      <div>
        <p class="eyebrow"><span></span> FICHA DEMOSTRATIVA · ${specimen.code}</p>
        <h1>${specimen.morph}</h1>
        <p class="muted">Pitón bola · <i>Python regius</i></p>
        <dl><div><dt>Sexo</dt><dd>${specimen.sex}</dd></div>
        <div><dt>Etapa</dt><dd>${specimen.stage}</dd></div>
        <div><dt>Estado simulado</dt><dd>${state(specimen)}</dd></div></dl>
        <p class="detail-price">${price(specimen)}</p>
        ${whatsappAction(specimen)}
        <p class="muted">Fotografía de referencia. Sexo, etapa, estado y precio simulados para el demo.</p>
      </div>`;
  } else {
    detail.classList.add('missing');
    detail.innerHTML = '<h1>Ejemplar no encontrado</h1><p>Consulta el catálogo para elegir una ficha.</p>';
  }
}

const gallery = document.querySelector('#gallery');
if (gallery) {
  const image = document.querySelector('#featured-img');
  const link = document.querySelector('#featured-link');
  const counter = document.querySelector('#feature-count');
  const featuredAction = document.querySelector('#featured-action');
  const thumbnails = document.querySelector('#feature-thumbnails');
  const stage = image.parentElement;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let selected = -1;
  let transition;
  let touchStart;

  const buttons = specimens.map((specimen, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'thumbnail';
    button.setAttribute('aria-label', specimen.morph);
    button.innerHTML = `<img src="${photoPath(specimen, true)}" alt="" width="64" height="48">`;
    button.addEventListener('click', event => show(index, event.detail > 0));
    return button;
  });
  thumbnails.append(...buttons);

  function show(index, animate = false) {
    const next = (index + specimens.length) % specimens.length;
    if (next === selected) return;
    const offset = index < selected ? -12 : 12;
    selected = next;
    transition?.cancel();
    if (animate && motion.matches) {
      transition = image.animate(
        [{ opacity: .55, transform: `translateX(${offset}px) scale(.985)` }, { opacity: 1, transform: 'none' }],
        { duration: 225, easing: 'cubic-bezier(.215,.61,.355,1)' }
      );
    }
    const specimen = specimens[selected];
    image.src = photoPath(specimen, true);
    image.alt = `Pitón bola ${specimen.morph}`;
    link.textContent = specimen.morph;
    link.href = `/ejemplares/?codigo=${specimen.code}`;
    featuredAction.innerHTML = whatsappAction(specimen);
    counter.textContent = `${selected + 1} de ${specimens.length}`;
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === selected));
    });
  }

  document.querySelector('#feature-prev').addEventListener('click', event => show(selected - 1, event.detail > 0));
  document.querySelector('#feature-next').addEventListener('click', event => show(selected + 1, event.detail > 0));
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' && event.isPrimary) touchStart = [event.clientX, event.clientY];
  });
  stage.addEventListener('pointerup', event => {
    if (!touchStart || !event.isPrimary) return;
    const dx = event.clientX - touchStart[0];
    const dy = event.clientY - touchStart[1];
    touchStart = undefined;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) show(selected + (dx < 0 ? 1 : -1), true);
  });
  stage.addEventListener('pointercancel', () => { touchStart = undefined; });
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(selected + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  show(0);
}
