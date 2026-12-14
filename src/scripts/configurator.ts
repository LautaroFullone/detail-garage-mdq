import { copy, messages, waLink } from '../data/business';
import { choices, priceText, vehicles, type Vehicle } from '../data/services';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const STAGGER = 55;

let vehicle: Vehicle = 'auto';
let service: string | null = null;
let model = '';

// --- Precios con flip split-flap. El texto real vive en .sr-only; los flaps son solo visuales.

function renderPrice(el: HTMLElement, text: string, animate: boolean) {
  const prev = el.dataset.text;
  el.dataset.text = text;
  if (prev === text) return;

  const sr = `<span class="sr-only">${text}</span>`;
  const chars = [...text];
  const old = prev ? [...prev] : [];
  const offset = chars.length - old.length;
  const doFlip = animate && !reduceMotion.matches && prev !== undefined;

  let k = 0;
  const cells: string[] = [];
  let word = ''; // el texto que no es número ("desde ", "A cotizar") va junto, sin flaps
  const flush = () => {
    if (word) cells.push(`<span class="sep${word.trim() === 'desde' ? ' from' : ''}">${word}</span>`);
    word = '';
  };
  chars.forEach((c, i) => {
    if (!/\d/.test(c)) {
      word += c;
      return;
    }
    flush();
    const before = old[i - offset];
    if (doFlip && before !== undefined && before !== c && /\d/.test(before)) {
      const delay = k++ * STAGGER;
      cells.push(`<span class="cell flipping" style="--d:${delay}ms"><span class="face old">${before}</span><span class="face new">${c}</span></span>`);
    } else {
      cells.push(`<span class="cell"><span class="face">${c}</span></span>`);
    }
  });
  flush();
  el.innerHTML = `${sr}<span class="flaps" aria-hidden="true">${cells.join('')}</span>`;

  if (k > 0) {
    window.setTimeout(() => {
      if (el.dataset.text !== text) return;
      el.querySelectorAll('.cell.flipping').forEach((cell) => {
        const face = cell.querySelector('.face.new');
        cell.className = 'cell';
        cell.innerHTML = `<span class="face">${face?.textContent ?? ''}</span>`;
      });
    }, k * STAGGER + 520);
  }
}

// --- Datos derivados

const vehicleLabel = () => vehicles.find((v) => v.id === vehicle)!.label;
const current = () => choices.find((s) => s.id === service) ?? null;

// --- Render

const $$ = <T extends HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];

function update(animate: boolean) {
  // Precio "desde" de cada servicio según el vehículo. Vacío = a cotizar.
  $$('[data-price]').forEach((el) => {
    const raw = el.dataset[vehicle] ?? '';
    const value = raw === '' ? null : Number(raw);
    renderPrice(el, priceText(value), animate);
  });

  const s = current();
  const total = s ? priceText(s.price[vehicle]) : '—';
  $$('[data-total]').forEach((el) => renderPrice(el, total, animate));

  const serviceOut = document.querySelector<HTMLElement>('[data-summary-service]');
  if (serviceOut) {
    serviceOut.textContent = s ? s.name : copy.configurator.noService;
    serviceOut.toggleAttribute('data-empty', !s);
  }
  const vehicleOut = document.querySelector<HTMLElement>('[data-summary-vehicle]');
  if (vehicleOut) vehicleOut.textContent = vehicleLabel();

  const configHref = waLink(messages.consulta(s?.name ?? null, vehicleLabel(), model));
  $$<HTMLAnchorElement>('[data-wa="config"]').forEach((a) => (a.href = configHref));

  $$('[data-vehicle]').forEach((btn) => {
    const on = btn.dataset.vehicle === vehicle;
    btn.setAttribute('aria-checked', String(on));
    btn.tabIndex = on ? 0 : -1; // un solo vehículo en el orden de tabulación
  });

  const rows = $$('[data-service]');
  rows.forEach((btn, i) => {
    const on = btn.dataset.service === service;
    btn.setAttribute('aria-checked', String(on));
    // Sin elección, el primero entra al orden de tabulación.
    btn.tabIndex = on || (!service && i === 0) ? 0 : -1;
  });
}

// --- Eventos

function setVehicle(next: Vehicle) {
  if (next === vehicle) return;
  vehicle = next;
  update(true);
}

function setService(next: string) {
  if (next === service) return;
  service = next;
  update(true);
}

$$('[data-vehicle]').forEach((btn) => {
  btn.addEventListener('click', () => setVehicle(btn.dataset.vehicle as Vehicle));
});

// Flechas dentro de un radiogroup: mueven la elección y el foco.
function arrowNav<T extends string>(
  group: HTMLElement,
  ids: T[],
  get: () => T | null,
  set: (id: T) => void,
  attr: string,
) {
  group.addEventListener('keydown', (e) => {
    const ev = e as KeyboardEvent;
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
    if (!step) return;
    ev.preventDefault();
    const idx = ids.indexOf(get() as T);
    const next = ids[(idx + step + ids.length) % ids.length];
    set(next);
    group.querySelector<HTMLElement>(`[${attr}="${next}"]`)?.focus();
  });
}

$$('[data-vehicle-group]').forEach((group) =>
  arrowNav(group, vehicles.map((v) => v.id), () => vehicle, setVehicle, 'data-vehicle'),
);
$$('[data-service-group]').forEach((group) =>
  arrowNav(group, choices.map((s) => s.id), () => service, setService, 'data-service'),
);

$$('[data-service]').forEach((btn) => {
  btn.addEventListener('click', () => setService(btn.dataset.service!));
});

// Links del pie que llevan a un servicio: lo dejan elegido.
$$('[data-pick-service]').forEach((a) => {
  a.addEventListener('click', () => setService(a.dataset.pickService!));
});

document.querySelector<HTMLInputElement>('[data-model]')?.addEventListener('input', (e) => {
  model = (e.target as HTMLInputElement).value;
  update(false);
});

// Barra inferior en celular: visible mientras la lista de servicios está en pantalla y el resumen no.
const bar = document.querySelector<HTMLElement>('[data-bar]');
const list = document.querySelector<HTMLElement>('.cfg-grid');
const summary = document.querySelector<HTMLElement>('[data-summary]');
if (bar && list && summary) {
  let inList = false;
  let inSummary = false;
  const sync = () => bar.toggleAttribute('data-visible', inList && !inSummary);
  new IntersectionObserver((es) => {
    inList = es[0].isIntersecting;
    sync();
  }).observe(list);
  new IntersectionObserver((es) => {
    inSummary = es[0].isIntersecting;
    sync();
  }, { threshold: 0.15 }).observe(summary);
}

update(false);
document.documentElement.dataset.ready = '';
