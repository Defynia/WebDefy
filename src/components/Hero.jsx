import { useEffect, useRef } from 'react';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { url } from '../scripts/url.js';
import Button from './Button.jsx';

// GPU por software (máquinas virtuales, escritorio remoto) o sin WebGL: se queda la imagen fija del escudo.
const softGPU = () => {
  if (/[?&]lite=1\b/.test(location.search)) return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|Basic Render/i.test(name);
  } catch {
    return true;
  }
};

// El mensaje se ve completo desde el primer cuadro. A un lado, el logo (escudo y «defynia») se arma solo al cargar;
// sin WebGL o con movimiento reducido se queda el logo fijo.
export default function Hero({ hero }) {
  const ref = useRef(null);
  const mobile = useMedia('(max-width: 833px)');
  const pointer = useMedia('(hover: hover) and (pointer: fine)');

  useEffect(() => {
    if (reducedMotion() || softGPU()) return;
    let off = null;
    let dead = false;
    import('../scripts/shield.js').then(({ mountShield }) => {
      if (!dead) off = mountShield(ref.current.querySelector('.hero__stage'), { mobile, pointer });
    });
    return () => { dead = true; off?.(); };
  }, [mobile, pointer]);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={ref}>
      <div className="hero__pin">
        <div className="hero__stage" aria-hidden="true">
          <div className="hero__fallback">
            <img className="hero__shield-fallback" fetchPriority="high" src={url('assets/logo-shield.svg')} alt="" width="390" height="386" />
            <span className="hero__word" translate="no">defynia</span>
          </div>
        </div>
        <div className="hero__copy">
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 className="hero__title" id="hero-title">{hero.title}</h1>
          <p className="hero__sub">{hero.sub}</p>
          <p className="hero__support">{hero.support}</p>
          <p className="hero__ctas">
            <Button size="lg" href="#contacto" data-tipo="diagnostico" data-interes="diagnostico">{hero.primary}</Button>
            <a className="link-more" href="#necesidades">{hero.secondary}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
