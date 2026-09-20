import { esc } from '../utils/escape.js';
import { getCareerOptions, getCareerById, getComparableFields } from '../utils/comparison.js';

function buildOptions(selectedId) {
  return getCareerOptions()
    .map(
      (career) =>
        `<option value="${esc(career.id)}" ${career.id === selectedId ? 'selected' : ''}>${esc(career.name)}</option>`
    )
    .join('');
}

function renderTable(careerAId, careerBId) {
  const careerA = getCareerById(careerAId);
  const careerB = getCareerById(careerBId);

  if (!careerA || !careerB) {
    return '<p class="comparison-hint">Elegí dos carreras para ver la comparación.</p>';
  }

  const fieldsA = getComparableFields(careerA);
  const fieldsB = getComparableFields(careerB);

  const rows = fieldsA
    .map(
      (field, index) => `
        <tr>
          <th scope="row">${esc(field.label)}</th>
          <td>${esc(field.value)}</td>
          <td>${esc(fieldsB[index].value)}</td>
        </tr>
      `
    )
    .join('');

  return `
    <table class="comparison-table">
      <thead>
        <tr>
          <th scope="col">Atributo</th>
          <th scope="col">${esc(careerA.name)}</th>
          <th scope="col">${esc(careerB.name)}</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;
}

export function renderComparisonSection() {
  const options = getCareerOptions();
  if (options.length < 2) return '';

  const defaultA = options[0].id;
  const defaultB = options[1].id;

  return `
    <section id="comparador" class="comparison-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Comparador de <span class="text-primary">Carreras</span></h2>
          <p class="section-subtitle">Elegí dos carreras y compará sus datos clave lado a lado para tomar la mejor decisión.</p>
        </div>
        <div class="comparison-selectors">
          <div class="comparison-selector">
            <label for="comparison-select-a">Carrera 1</label>
            <select id="comparison-select-a" class="comparison-select">
              ${buildOptions(defaultA)}
            </select>
          </div>
          <div class="comparison-selector">
            <label for="comparison-select-b">Carrera 2</label>
            <select id="comparison-select-b" class="comparison-select">
              ${buildOptions(defaultB)}
            </select>
          </div>
        </div>
        <div class="comparison-result" id="comparison-result">
          ${renderTable(defaultA, defaultB)}
        </div>
      </div>
    </section>
  `;
}

export function bindComparisonSection(root) {
  const section = root.querySelector('#comparador');
  if (!section) return;

  const selectA = section.querySelector('#comparison-select-a');
  const selectB = section.querySelector('#comparison-select-b');
  const result = section.querySelector('#comparison-result');

  function update() {
    result.innerHTML = renderTable(selectA.value, selectB.value);
  }

  function nextDifferentOptionId(select, excludedId) {
    const values = Array.from(select.options).map((option) => option.value);
    const currentIndex = values.indexOf(select.value);
    for (let offset = 1; offset <= values.length; offset += 1) {
      const candidate = values[(currentIndex + offset) % values.length];
      if (candidate !== excludedId) return candidate;
    }
    return select.value;
  }

  function handleChange(changedSelect, otherSelect) {
    if (changedSelect.value === otherSelect.value) {
      otherSelect.value = nextDifferentOptionId(otherSelect, changedSelect.value);
    }
    update();
  }

  selectA.addEventListener('change', () => handleChange(selectA, selectB));
  selectB.addEventListener('change', () => handleChange(selectB, selectA));

  // The browser may restore select values (Back/Forward) after the prerendered
  // table was painted: re-sync the table now and on every pageshow (bfcache).
  update();
  window.addEventListener('pageshow', update);
}
