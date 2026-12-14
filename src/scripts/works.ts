// Trabajos: entrada escalonada del mosaico y visor de fotos.
const section = document.querySelector<HTMLElement>('[data-works]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (section) {
  initReveal(section);
  initViewer(section);
}

function initReveal(root: HTMLElement) {
  const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
  root.classList.add('reveal-on');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        (en.target as HTMLElement).classList.add('is-in');
        io.unobserve(en.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  items.forEach((el) => io.observe(el));
}

function initViewer(root: HTMLElement) {
  const dialog = root.querySelector<HTMLDialogElement>('[data-viewer]');
  if (!dialog) return;
  const img = dialog.querySelector<HTMLImageElement>('[data-viewer-img]')!;
  const tag = dialog.querySelector<HTMLElement>('[data-viewer-tag]')!;
  const model = dialog.querySelector<HTMLElement>('[data-viewer-model]')!;
  const count = dialog.querySelector<HTMLElement>('[data-viewer-count]')!;
  const post = dialog.querySelector<HTMLAnchorElement>('[data-viewer-post]')!;
  // Solo las fotos visibles: en la galería, el filtro oculta algunas.
  const allOpeners = [...root.querySelectorAll<HTMLButtonElement>('[data-viewer-open]')];
  let openers = allOpeners;
  let index = 0;
  let returnTo: HTMLElement | null = null;

  const render = () => {
    const btn = openers[index];
    const thumb = btn.querySelector('img')!;
    const fig = btn.closest('figure')!;
    img.src = btn.dataset.full || thumb.currentSrc || thumb.src;
    img.alt = thumb.alt;
    tag.textContent = fig.querySelector('.w-tag')?.textContent ?? '';
    model.textContent = fig.querySelector('.w-model')?.textContent ?? '';
    count.textContent = `${index + 1} / ${openers.length}`;
    post.href = btn.dataset.post || '#';
  };
  const go = (step: number) => {
    index = (index + step + openers.length) % openers.length;
    render();
  };

  allOpeners.forEach((btn) =>
    btn.addEventListener('click', () => {
      openers = allOpeners.filter((b) => !b.closest('[hidden]'));
      index = openers.indexOf(btn);
      returnTo = btn;
      render();
      dialog.showModal(); // modal: el resto de la página queda inerte y el foco no sale del visor
    }),
  );
  dialog.addEventListener('close', () => returnTo?.focus());
  dialog.querySelector('[data-viewer-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelectorAll<HTMLButtonElement>('[data-viewer-step]').forEach((b) =>
    b.addEventListener('click', () => go(Number(b.dataset.viewerStep))),
  );
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });
  // Clic afuera de la foto cierra.
  dialog.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t === dialog || t.matches('[data-viewer-frame], .viewer-figure')) dialog.close();
  });

  // Swipe horizontal.
  let x0: number | null = null;
  img.addEventListener('pointerdown', (e) => {
    x0 = e.clientX;
    img.setPointerCapture(e.pointerId); // el swipe sigue aunque el dedo salga de la foto
  });
  // Si el gesto pasa a ser scroll o se interrumpe, no queda un swipe a medias.
  img.addEventListener('pointercancel', () => (x0 = null));
  img.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  });
}
