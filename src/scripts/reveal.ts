// Entrada suave de títulos y bloques al llegar a la pantalla. Sin movimiento si el sistema lo pide.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const items = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (!reduceMotion.matches && 'IntersectionObserver' in window && items.length) {
  document.documentElement.classList.add('reveal-on');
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
