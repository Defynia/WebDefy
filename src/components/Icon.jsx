// Íconos de Lucide (lucide-react) por nombre, para los que vienen como texto desde site.js ('monitor', 'search'…).
// En un componente con el ícono fijo, impórtalo directo de 'lucide-react'. Siempre decorativos: aria-hidden.
import { ArrowRight, Check, ChevronDown, CircleHelp, ClipboardList, Cloud, Database, Headset, Laptop, Layers, Lock, Monitor, Search, Server, ShieldCheck, User, Wifi, Wrench, X, Zap } from 'lucide-react';

const ICONS = {
  'arrow-right': ArrowRight, check: Check, 'chevron-down': ChevronDown, 'circle-help': CircleHelp, 'clipboard-list': ClipboardList, cloud: Cloud,
  database: Database, headset: Headset, laptop: Laptop, layers: Layers, lock: Lock, monitor: Monitor, search: Search,
  server: Server, 'shield-check': ShieldCheck, user: User, wifi: Wifi, wrench: Wrench, x: X, zap: Zap,
};

export default function Icon({ name, className = '', ...rest }) {
  const Lucide = ICONS[name];
  return <Lucide className={`icon ${className}`} aria-hidden="true" focusable="false" {...rest} />;
}
