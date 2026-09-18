export function initWhatsAppButton() {
  const btn = document.createElement('a');
  btn.href = 'https://wa.me/59173821000';
  btn.target = '_blank';
  btn.className = 'whatsapp-btn';
  btn.innerHTML = `
    <span class="wa-text">Chateá con la UDI</span>
    <span class="wa-icon">💬</span>
  `;
  
  document.body.appendChild(btn);
}
