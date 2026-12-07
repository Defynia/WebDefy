import { useEffect, useRef } from 'react';
import { heroTimeline } from '../scripts/hero.js';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { url } from '../scripts/url.js';

// GPU por software (máquinas virtuales, escritorio remoto): se queda el SVG en vez del 3D.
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

export default function Hero({ hero, brands }) {
  const ref = useRef(null);
  const mobile = useMedia('(max-width: 833px)');
  const pointer = useMedia('(hover: hover) and (pointer: fine)');

  useEffect(() => {
    if (reducedMotion()) return;
    const root = ref.current;
    const offs = [heroTimeline(root)];
    let dead = false;
    if (!softGPU()) {
      import('../scripts/shield.js').then(({ mountShield }) => {
        if (!dead) offs.push(mountShield(root.querySelector('.hero__stage'), { mobile, pointer }));
      });
    }
    return () => { dead = true; offs.forEach((off) => off()); };
  }, [mobile, pointer]);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={ref}>
      <span className="hero__anchor hero__anchor--what" id="que-hacemos" aria-hidden="true" />
      <span className="hero__anchor hero__anchor--sectors" id="sectores" aria-hidden="true" />
      <div className="hero__pin">
        <div className="hero__stage" aria-hidden="true">
          <img className="hero__shield-fallback" fetchPriority="high" src={url('assets/logo-shield.svg')} alt="" width="390" height="386" />
        </div>

        <h1 className="hero__brand" id="hero-title">
          <span className="hero__word" translate="no">defynia</span>
          <span className="sr-only">: {hero.what}</span>
        </h1>
        <p className="hero__tagline">{hero.tagline}</p>
        <a className="scroll-cue" href="#que-hacemos" aria-label="Ir al contenido: qué hace defynia">
          <span className="scroll-cue__text"><span className="only-touch">Desliza</span><span className="only-fine">Haz scroll</span> para descubrir</span>
          <span className="scroll-cue__line" aria-hidden="true"><span /></span>
        </a>

        <p className="hero__what" aria-hidden="true">{hero.what}</p>

        <div className="sectors">
          <h2 className="sr-only">Sectores</h2>
          {hero.sectors.map(([title, text]) => (
            <article className="sector" key={title}>
              <h3 className="sector__title">{title}</h3>
              <p className="sector__text">{text}</p>
            </article>
          ))}
        </div>

        <div className="hero__products">
          <p className="hero__products-lead">{hero.productsLead}</p>
          <ul className="hero__brands" translate="no">
            {brands.map(({ slug, label }) => <li key={slug}><a href={`#${slug}`}>{label}</a></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
