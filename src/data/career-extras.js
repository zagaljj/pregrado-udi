// Thin re-export shim: menciones/diferenciales now live merged into each
// career's JSON file under src/content/careers/, loaded by ./careers-loader.js.
// Keeps the `getExtras(careerId)` signature and empty-array fallback used by
// CareerDetail.js and src/prerender/pages/career.js so both stay unchanged.
import { careerList } from './careers-loader.js';

const EMPTY = Object.freeze({ menciones: [], diferenciales: [] });

export function getExtras(careerId) {
  const career = careerList.find((c) => c.id === careerId);
  return {
    menciones: Array.isArray(career?.menciones) ? career.menciones : EMPTY.menciones,
    diferenciales: Array.isArray(career?.diferenciales) ? career.diferenciales : EMPTY.diferenciales,
  };
}
