// Capas de software que se dibujan sobre el render (solo en las páginas técnicas) y los diagramas de Veeam y SentinelOne.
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

const label = (x, y) => ({ '--x': x, '--y': y });

function VeeamDiagram() {
  return (
    <div className="stage stage--diagram" aria-hidden="true" data-layer="veeam">
      <div className="diagram-area">
        <div className="diagram">
          <svg viewBox="0 0 640 440">
            <g className="dg-rails">
              <path d="M165 190C230 190 220 100 260 100" />
              <path d="M380 100H500" />
              <path d="M320 142V288" />
              <path d="M260 330C205 330 165 305 150 270" />
            </g>
            <g className="dg-flow">
              <path className="dg-path" d="M165 190C230 190 220 100 260 100" />
              <path className="dg-path" d="M380 100H500" />
              <path className="dg-path" d="M320 142V288" />
              <path className="dg-path dg-path--ok" d="M260 330C205 330 165 305 150 270" />
            </g>
            <g className="dg-node" data-node="prod">
              <rect x="45" y="150" width="120" height="120" rx="16" />
              <g className="dg-icon"><rect x="75" y="178" width="60" height="16" rx="4" /><rect x="75" y="202" width="60" height="16" rx="4" /><rect x="75" y="226" width="60" height="16" rx="4" /><circle className="dg-led" cx="125" cy="186" r="2.5" /><circle className="dg-led" cx="125" cy="210" r="2.5" /><circle className="dg-led" cx="125" cy="234" r="2.5" /></g>
            </g>
            <g className="dg-node" data-node="local">
              <rect x="260" y="58" width="120" height="84" rx="16" />
              <g className="dg-icon"><ellipse cx="320" cy="84" rx="26" ry="8" /><path d="M294 84V114C294 118 306 122 320 122S346 118 346 114V84" /><path d="M294 99C294 103 306 107 320 107S346 103 346 99" /></g>
            </g>
            <g className="dg-node" data-node="offsite">
              <rect x="500" y="58" width="120" height="84" rx="16" />
              <g className="dg-icon"><path d="M541 118H578C587 118 594 111 594 103C594 95 588 89 580 88C578 79 570 72 560 72C551 72 543 78 541 87C533 87 526 94 526 102C526 111 533 118 541 118Z" /></g>
            </g>
            <g className="dg-node" data-node="vault">
              <rect x="260" y="288" width="120" height="84" rx="16" />
              <g className="dg-icon dg-lock"><path className="dg-shackle" d="M309 322V312C309 306 314 301 320 301S331 306 331 312V322" /><rect x="302" y="322" width="36" height="28" rx="6" /></g>
            </g>
            <g className="dg-packets">
              <circle r="4" /><circle r="4" /><circle r="4" />
              <circle r="4" /><circle r="4" /><circle r="4" />
              <circle className="dg-ok" r="4" /><circle className="dg-ok" r="4" /><circle className="dg-ok" r="4" />
            </g>
            <g className="dg-check">
              <circle cx="160" cy="150" r="18" />
              <path d="M151 150L157.5 156.5L169 144" />
            </g>
          </svg>
          <span className="dg-label" style={label(105, 296)}>Sitio principal</span>
          <span className="dg-label" style={label(320, 38)}>Copia local</span>
          <span className="dg-label" style={label(560, 38)}>Copia externa</span>
          <span className="dg-label" style={label(320, 398)}>Copia inmutable</span>
          <span className="dg-label dg-label--ok" style={label(160, 112)} data-scramble="0.86">0 errores</span>
        </div>
      </div>
    </div>
  );
}

// SentinelOne: el agente en el equipo detiene un ataque, regresa el equipo a su estado anterior y bloquea una cuenta robada.
function SentinelDiagram() {
  return (
    <div className="stage stage--diagram" aria-hidden="true" data-layer="sentinelone">
      <div className="diagram-area">
        <div className="diagram">
          <svg viewBox="0 0 640 440">
            <g className="dg-rails">
              <path d="M165 102C215 102 215 190 250 190" />
              <path d="M380 210H500" />
              <path d="M165 342H250" />
            </g>
            <g className="dg-flow">
              <path className="dg-path dg-path--bad" d="M165 102C215 102 215 190 250 190" />
              <path className="dg-path dg-path--ok" d="M380 210H500" />
              <path className="dg-path dg-path--bad" d="M165 342H250" />
            </g>
            <rect className="dg-ring" x="250" y="140" width="140" height="140" rx="24" />
            <g className="dg-node" data-node="threat">
              <rect x="45" y="60" width="120" height="84" rx="16" />
              <g className="dg-icon dg-icon--bad"><path d="M92 74H112L122 84V130H92Z" /><path d="M107 92V110" /><circle cx="107" cy="119" r="1.5" /></g>
            </g>
            <g className="dg-node" data-node="device">
              <rect x="260" y="150" width="120" height="120" rx="16" />
              <g className="dg-icon"><rect x="285" y="178" width="70" height="46" rx="4" /><path d="M275 236H365" /></g>
              <path className="dg-shield" d="M320 186L332 190V198C332 206 326 211 320 213C314 211 308 206 308 198V190Z" />
            </g>
            <g className="dg-node" data-node="restore">
              <rect x="500" y="168" width="120" height="84" rx="16" />
              <g className="dg-icon"><path d="M545 214A16 16 0 1 0 549 200" /><path d="M541 194L549 200L542 207" /></g>
            </g>
            <g className="dg-node" data-node="login">
              <rect x="45" y="300" width="120" height="84" rx="16" />
              <g className="dg-icon dg-icon--bad"><circle cx="105" cy="330" r="9" /><path d="M87 364C87 352 95 345 105 345S123 352 123 364" /></g>
            </g>
            <g className="dg-node" data-node="account">
              <rect x="260" y="300" width="120" height="84" rx="16" />
              <g className="dg-icon dg-lock"><path className="dg-shackle" d="M309 342V332C309 326 314 321 320 321S331 326 331 332V342" /><rect x="302" y="342" width="36" height="28" rx="6" /></g>
            </g>
            <g className="dg-packets">
              <circle className="dg-bad" r="4" /><circle className="dg-bad" r="4" /><circle className="dg-bad" r="4" />
              <circle className="dg-ok" r="4" /><circle className="dg-ok" r="4" /><circle className="dg-ok" r="4" />
              <circle className="dg-bad" r="4" /><circle className="dg-bad" r="4" /><circle className="dg-bad" r="4" />
            </g>
            <g className="dg-x"><circle cx="238" cy="190" r="12" /><path d="M233 185L243 195M243 185L233 195" /></g>
            <g className="dg-x"><circle cx="238" cy="342" r="12" /><path d="M233 337L243 347M243 337L233 347" /></g>
            <g className="dg-check">
              <circle cx="612" cy="168" r="16" />
              <path d="M604 168L610 174L620 163" />
            </g>
          </svg>
          <span className="dg-label" style={label(105, 38)}>Ransomware</span>
          <span className="dg-label" style={label(320, 120)}>Computadora protegida</span>
          <span className="dg-label" style={label(560, 140)}>Estado anterior</span>
          <span className="dg-label" style={label(105, 404)}>Acceso a deshoras</span>
          <span className="dg-label dg-label--bad" style={label(320, 404)}>Cuenta bloqueada</span>
        </div>
      </div>
    </div>
  );
}

export const DIAGRAMS = { veeam: VeeamDiagram, sentinelone: SentinelDiagram };
