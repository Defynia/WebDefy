// Eventos personalizados de Microsoft Clarity. Si Clarity no se cargó (sin ID o sin consentimiento), no hace nada.
export const clarityEvent = (name) => { try { window.clarity?.('event', name); } catch {} };
