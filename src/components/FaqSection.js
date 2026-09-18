import faqItems from '../data/faq.json';

export function initFaqSection() {
  const app = document.querySelector('#app');
  if (!app) return;

  const section = document.createElement('section');
  section.id = 'preguntas-frecuentes';
  section.className = 'faq-section section-padding';

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Preguntas <span class="text-primary">Frecuentes</span></h2>
        <p class="section-subtitle">Resolvé tus dudas sobre el proceso de admisión antes de dar el siguiente paso.</p>
      </div>
      <div class="faq-accordion">
        ${faqItems
          .map(
            (item, index) => `
              <div class="faq-item" id="${item.id}">
                <button
                  type="button"
                  class="faq-question"
                  aria-expanded="false"
                  aria-controls="faq-answer-${index}"
                >
                  <span>${item.question}</span>
                  <span class="faq-icon" aria-hidden="true">+</span>
                </button>
                <div class="faq-answer" id="faq-answer-${index}" hidden>
                  <p>${item.answer}</p>
                </div>
              </div>
            `
          )
          .join('')}
      </div>
    </div>
  `;

  app.appendChild(section);

  const questions = section.querySelectorAll('.faq-question');
  questions.forEach((button) => {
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
