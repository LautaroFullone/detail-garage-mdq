// Galería completa: filtro por servicio. El filtro queda en la URL (?servicio=ppf) para poder compartirlo.
const root = document.querySelector<HTMLElement>('[data-gallery]');
if (root) {
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cells = [...root.querySelectorAll<HTMLElement>('[data-servicio]')];
  const status = root.querySelector<HTMLElement>('[data-gallery-status]');
  const valid = new Set(chips.map((c) => c.dataset.filter!));

  const apply = (id: string, push: boolean) => {
    if (!valid.has(id)) id = 'todos';
    let shown = 0;
    cells.forEach((c) => {
      const on = id === 'todos' || c.dataset.servicio === id;
      c.hidden = !on;
      if (on) shown++;
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === id)));
    if (status) status.textContent = `${shown} fotos`;
    if (push) {
      const url = new URL(location.href);
      if (id === 'todos') url.searchParams.delete('servicio');
      else url.searchParams.set('servicio', id);
      history.replaceState(null, '', url);
    }
  };

  chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter!, true)));
  apply(new URLSearchParams(location.search).get('servicio') ?? 'todos', false);
}
