const nav = document.querySelector<HTMLElement>('[data-nav]');
const links = [...(nav?.querySelectorAll<HTMLAnchorElement>('ul a') ?? [])];
const targets = links.map((a) => document.querySelector<HTMLElement>(a.hash));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let current: HTMLAnchorElement | null = null;
let queued = false;

function setCurrent(next: HTMLAnchorElement | null) {
  if (next === current) return;
  current?.removeAttribute('aria-current');
  next?.setAttribute('aria-current', 'true');
  current = next;
}

function update() {
  queued = false;
  if (!nav) return;
  const scrolled = window.scrollY > 8;
  nav.toggleAttribute('data-scrolled', scrolled);
  nav.classList.toggle('con-grano', scrolled);

  const line = window.innerHeight * 0.4;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let active: HTMLAnchorElement | null = null;
  targets.forEach((t, i) => {
    if (t && t.getBoundingClientRect().top <= line) active = links[i];
  });
  // En páginas sin esas secciones (la galería) no se marca ninguna.
  if (targets.some(Boolean)) setCurrent(atBottom ? links[links.length - 1] : active);
}

const schedule = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
};
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
update();

// Menú hamburguesa (celular): abre y cierra el panel.
const toggle = nav?.querySelector<HTMLButtonElement>('[data-nav-toggle]');
function setOpen(open: boolean) {
  if (!nav || !toggle) return;
  nav.toggleAttribute('data-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
nav?.querySelectorAll('.nav-panel a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.hasAttribute('data-open')) {
    setOpen(false);
    toggle?.focus();
  }
});
document.addEventListener('click', (e) => {
  // El velo es parte de la barra: tocarlo (o tocar fuera) cierra el menú.
  const t = e.target as Node;
  if (nav?.hasAttribute('data-open') && (t === nav || !nav.contains(t))) setOpen(false);
});
window.matchMedia('(min-width: 900px)').addEventListener('change', () => setOpen(false));
