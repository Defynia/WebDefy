// Capas de software que se dibujan sobre el render (solo en las páginas técnicas).
// Las anima src/scripts/layers.js según data-layer.

const Line = () => (
  <svg className="cp-line" viewBox="0 0 100 8" preserveAspectRatio="none"><path d="M2 4H98" vectorEffect="non-scaling-stroke" /></svg>
);

function ClearPass() {
  return (
    <div className="layer" aria-hidden="true" data-layer="clearpass">
      <p className="layer__title" translate="no">ClearPass</p>
      <ul className="layer__rows">
        <li className="cp-row"><span className="cp-dev"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 19H22" /></svg>Laptop<small>Empleado</small></span><Line /><span className="chip chip--ok">Permitido</span></li>
        <li className="cp-row"><span className="cp-dev"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18H13" /></svg>Celular<small>Visitante</small></span><Line /><span className="chip">Invitado</span></li>
        <li className="cp-row"><span className="cp-dev"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="13" height="9" rx="2" /><path d="M16 10L21 8V15L16 13" /><path d="M8 16V20H12" /></svg>Cámara IoT<small>Sin perfil</small></span><Line /><span className="chip chip--bad">Cuarentena</span></li>
      </ul>
      <p className="layer__foot">Cada dispositivo recibe su política al conectarse.</p>
    </div>
  );
}

function Central() {
  return (
    <div className="layer" aria-hidden="true" data-layer="central">
      <p className="layer__title" translate="no">Aruba Central</p>
      <svg className="ct-chart" viewBox="0 0 300 90" preserveAspectRatio="none"><path className="ct-base" d="M0 89H300" vectorEffect="non-scaling-stroke" /><path className="ct-line" d="M0 60L25 56L50 62L75 54L100 58L125 52L150 57L175 24L200 50L225 55L250 51L275 54L300 50" vectorEffect="non-scaling-stroke" /></svg>
      <div className="ct-alert"><span className="ct-dot" /><p><b>Interferencia en 5&nbsp;GHz</b>Sugerencia: cambiar de canal en el AP de la sala 2.</p></div>
      <p className="layer__foot">Ejemplo ilustrativo.</p>
    </div>
  );
}

function Prism() {
  return (
    <div className="layer" aria-hidden="true" data-layer="prism">
      <p className="layer__title" translate="no">Prism</p>
      <div className="pr-nodes"><span>Nodo 1</span><span>Nodo 2</span><span>Nodo 3</span><span>Nodo 4</span></div>
      <div className="pr-store"><i /><i /><i /><i /></div>
      <p className="pr-cap"><b data-scramble="0.8">1 clúster</b> · almacenamiento compartido entre los nodos</p>
    </div>
  );
}

export const LAYERS = { clearpass: ClearPass, central: Central, prism: Prism };
