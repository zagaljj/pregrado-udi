// Prerendered into <body> on every page. `raised` (career pages only) lifts it
// above the sticky CTA footer, baked into the static HTML so there is no shift.
export function renderWhatsAppButton({ raised = false } = {}) {
  return `<a href="https://wa.me/59173821000" target="_blank" rel="noopener noreferrer" aria-label="Chateá con la UDI por WhatsApp" class="whatsapp-btn${raised ? ' whatsapp-btn--raised' : ''}">
    <span class="wa-text">Chateá con la UDI</span>
    <span class="wa-icon" aria-hidden="true">💬</span>
  </a>`;
}
