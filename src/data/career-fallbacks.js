// Safe-fallback defaults for developer-owned career fields. Applied once, at
// loader time, so every consumer (detail page, comparator, JSON-LD) sees a
// filled string and nothing can render "undefined"/"null" — see design §3.4.
//
// The 11 migrated careers have all fields set, so no fallback fires for them
// and their rendered HTML is unchanged.
const POR_CONFIRMAR = 'Por confirmar';

// Applies design §3.4 fallbacks to a raw (already-validated) career object
// and returns a new object safe to pass to any renderer.
export function withCareerDefaults(item) {
  return {
    ...item,
    duration: item.duration ?? POR_CONFIRMAR,
    degree: item.degree ?? POR_CONFIRMAR,
    modality: item.modality ?? POR_CONFIRMAR,
    order: typeof item.order === 'number' ? item.order : 9999,
    // profile/curriculum: leave absent as `undefined` on purpose — CareerDetail.js
    // already renders its own fallback text when these are falsy
    // (`career.profile ? ... : '<p>Información en proceso...</p>'`); forcing an
    // empty array here would silently swap that existing fallback for a blank
    // section instead. image absent keeps the existing convention-path
    // behaviour (public/careers/<id>.jpg, onerror hides) — no fallback needed
    // here since CareerDetail/CareersSection resolve the image path directly.
    menciones: Array.isArray(item.menciones) ? item.menciones : [],
    diferenciales: Array.isArray(item.diferenciales) ? item.diferenciales : [],
  };
}
