// Aparición al recorrer la página (estilos en motion.css): los títulos de sección suben palabra por palabra y su última
// palabra va en degradado; los textos de apoyo y las piezas de cada [data-reveal-group] aparecen escalonados; las cifras
// con [data-count] cuentan desde cero. Lo que ya está en pantalla al cargar no se esconde (no parpadea).
const ease = (t) => 1 - (1 - t) ** 3;

// «+10 años» cuenta de 0 a 10; «24/7» u otros con dos números se dejan como están.
function count(el) {
  const text = el.textContent;
  const m = text.match(/^(\D*)(\d+)(\D*)$/);
  if (!m) return;
  const [, pre, n, post] = m;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / 1400);
    el.textContent = pre + Math.round(ease(p) * n) + post;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function reveal() {
  if (!document.documentElement.classList.contains('js-anim')) return;
  const io = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    io.unobserve(target);
    target.classList.add('is-in');
    target.querySelectorAll('[data-count]').forEach(count);
  }), { rootMargin: '0px 0px -8% 0px' });
  const below = (el) => el.getBoundingClientRect().top > innerHeight * 0.92;
  const queue = []; // se mide todo junto al final: medir entre cambio y cambio obliga a recalcular la página cada vez
  const watch = (el, kind = '') => queue.push([el, kind]);

  // Títulos de texto plano (sin enlaces ni componentes de React dentro).
  document.querySelectorAll('main h2.type-title').forEach((h) => {
    if (h.children.length || h.hasAttribute('data-plain') || h.closest('astro-island, .hero')) return;
    const words = h.textContent.trim().split(/\s+/);
    h.replaceChildren(...words.flatMap((w, i) => {
      const clip = document.createElement('span');
      clip.className = 'rv-clip';
      const span = document.createElement('span');
      span.className = i === words.length - 1 && words.length > 1 ? 'rv-word text-gradient' : 'rv-word';
      span.style.setProperty('--i', i);
      span.textContent = w;
      clip.append(span);
      return i ? [' ', clip] : [clip];
    }));
    watch(h, 'words');
  });
  document.querySelectorAll('main .type-lead').forEach((p) => { if (!p.closest('astro-island, .hero')) watch(p); });
  document.querySelectorAll('[data-reveal-group]').forEach((g) => [...g.children].forEach((c, i) => {
    c.style.setProperty('--rd', `${i * 90}ms`);
    watch(c);
  }));
  // Dibujos de las tarjetas (Live.jsx): solo se mueven mientras se ven.
  // Los adornos que no paran (degradados, bordes, insignias) descansan fuera de pantalla: motion.css los pausa con data-off.
  const rest = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => target.toggleAttribute('data-off', !isIntersecting)));
  document.querySelectorAll('main :is(.text-gradient, .marquee, .glow, .form-card)').forEach((el) => rest.observe(el.closest('.rv-clip') ?? el)); // la palabra espera recortada: se mira su hueco
  let mod; // anime.js se descarga al acercarse a la primera
  const live = new IntersectionObserver((entries) => {
    if (!mod && !entries.some((e) => e.isIntersecting)) return;
    (mod ??= import('./live.js')).then(({ play }) => entries.forEach((e) => play(e.target, e.isIntersecting)));
  }, { rootMargin: '120px' });
  document.querySelectorAll('.live').forEach((el) => live.observe(el));
  const marked = [...document.querySelectorAll('[data-reveal]:not(.is-in)')].map((el) => [el, below(el)]);
  const late = queue.filter(([el]) => below(el));
  for (const [el, kind] of late) { el.dataset.reveal = kind; io.observe(el); }
  for (const [el, far] of marked) { if (far) io.observe(el); else el.classList.add('is-in'); }
}
