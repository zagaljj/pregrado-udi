import faqItems from '../data/faq.json';
import { esc } from '../utils/escape.js';

export function renderFaqSection() {
  return `
    <section id="preguntas-frecuentes" class="faq-section section-padding reveal-on-scroll">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Preguntas <span class="text-primary">Frecuentes</span></h2>
          <p class="section-subtitle">Resolvé tus dudas sobre el proceso de admisión antes de dar el siguiente paso.</p>
        </div>
        <div class="faq-accordion">
          ${faqItems
            .map(
              (item, index) => `
                <div class="faq-item" id="${esc(item.id)}">
                  <button
                    type="button"
                    class="faq-question"
                    aria-expanded="false"
                    aria-controls="faq-answer-${index}"
                  >
                    <span>${esc(item.question)}</span>
                    <span class="faq-icon" aria-hidden="true">+</span>
                  </button>
                  <div class="faq-answer" id="faq-answer-${index}" hidden>
                    <p>${esc(item.answer)}</p>
                  </div>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function bindFaqSection(root) {
  root.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const answer = button.nextElementSibling;

      button.setAttribute('aria-expanded', String(!expanded));
      button.parentElement.classList.toggle('faq-item--open', !expanded);

      if (expanded) {
        answer.setAttribute('hidden', '');
      } else {
        answer.removeAttribute('hidden');
      }
    });
  });
}
