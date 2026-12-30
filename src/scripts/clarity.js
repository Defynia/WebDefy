// Microsoft Clarity: eventos personalizados y aviso de cookies.
// El script se carga en <head> (Base.astro) solo si hay PUBLIC_CLARITY_ID y la persona aceptó.
const KEY = 'defy-cookies';

// Sin Clarity cargado (sin ID o sin consentimiento) no hace nada.
export const clarityEvent = (name) => { try { window.clarity?.('event', name); } catch {} };

// Clics que se miden: enlaces con data-evento y todo botón de diagnóstico.
export function trackClicks() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-evento], a[data-tipo="diagnostico"]');
    if (!a) return;
    clarityEvent(a.dataset.evento ?? 'clic_diagnostico');
  });
}

export function cookieBanner() {
  const box = document.getElementById('cookies');
  if (!box) return;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  const show = (on) => { box.hidden = !on; document.documentElement.toggleAttribute('data-aviso', on); }; // data-aviso: la portada le hace lugar (hero.css)
  const choose = (granted) => {
    try { localStorage.setItem(KEY, granted ? 'granted' : 'denied'); } catch {}
    if (granted) window.__defyClarity?.();
    else if (window.__defyClarityOn) window.clarity?.('consent', false); // retira el consentimiento y borra las cookies de Clarity
    show(false);
  };
  box.querySelector('[data-cookies="accept"]').addEventListener('click', () => choose(true));
  box.querySelector('[data-cookies="reject"]').addEventListener('click', () => choose(false));
  document.querySelectorAll('[data-cookies="open"]').forEach((b) => b.addEventListener('click', () => {
    show(true);
    box.querySelector('button').focus();
  }));
  show(saved !== 'granted' && saved !== 'denied');
}
