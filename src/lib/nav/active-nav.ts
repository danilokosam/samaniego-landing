/**
 * Estado activo de la navegación en cliente.
 * Al hacer clic (o al cambiar el hash) mueve `data-active` / `aria-current` al ítem correspondiente;
 * la transición visual la hace CSS (NavItem).
 */
const ITEM_SELECTOR = '[data-nav-item]';

function setActive(links: HTMLAnchorElement[], active: HTMLAnchorElement | undefined): void {
  if (!active) return;
  for (const link of links) {
    const isActive = link === active;
    link.toggleAttribute('data-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

export function initActiveNav(root: ParentNode = document): void {
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>(ITEM_SELECTOR));
  if (links.length === 0) return;

  const byHash = (hash: string) => links.find((link) => link.hash === hash);

  for (const link of links) {
    link.addEventListener('click', () => setActive(links, link));
  }

  window.addEventListener('hashchange', () => setActive(links, byHash(location.hash)));
  if (location.hash) setActive(links, byHash(location.hash));
}
