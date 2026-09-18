import { careers } from '../data/careers.js';
import { schoolFullName } from '../data/schools.js';

/**
 * Pure selector helpers over the existing careers.js data module.
 * No network, no state — everything here is derived synchronously
 * from the static careers array.
 */

export function getCareerById(id) {
  return careers.find((career) => career.id === id) || null;
}

export function getCareerOptions() {
  return careers.map((career) => ({ id: career.id, name: career.name }));
}

/**
 * Returns an ordered list of { label, value } pairs for a career,
 * used to render one row per attribute in the comparison table.
 */
export function getComparableFields(career) {
  if (!career) return [];

  return [
    { label: 'Escuela', value: schoolFullName(career.school) },
    { label: 'Duración', value: career.duration },
    { label: 'Título otorgado', value: career.degree },
    { label: 'Modalidad', value: career.modality },
    { label: 'Enfoque destacado', value: career.highlight },
    { label: 'Descripción', value: career.description }
  ];
}
