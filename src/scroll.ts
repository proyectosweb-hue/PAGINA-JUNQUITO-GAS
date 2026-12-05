// Lleva una sección justo debajo del menú fijo y corrige la posición cuando
// termina de cargar la página (imágenes o tipografías pueden mover el contenido).
export function scrollToId(id: string, smooth = true) {
  const go = (behavior: ScrollBehavior) => {
    const el = document.getElementById(id);
    if (!el) return;
    const nav = document.getElementById('site-header') || document.querySelector('nav');
    const navH = nav ? nav.getBoundingClientRect().height : 0;
    const top = el.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top: Math.max(0, top), behavior });
  };
  go(smooth ? 'smooth' : 'auto');
  // correcciones por si algo cambió de tamaño mientras se desplazaba
  window.setTimeout(() => go('auto'), smooth ? 900 : 150);
  window.setTimeout(() => go('auto'), 1600);
}
