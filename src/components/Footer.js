export function renderFooter(ctx) {
  return `
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-info">
          <img src="/logo-white.png" alt="UDI Logo" style="height: 120px; width: auto; margin-bottom: 20px;">
          <p>© 2026 UDI. Todos los derechos reservados.</p>
        </div>
        <div class="footer-links">
          <ul>
            <li><a href="${ctx.contactHref}">Privacidad</a></li>
            <li><a href="${ctx.contactHref}">Términos</a></li>
            <li><a href="${ctx.contactHref}">Soporte</a></li>
          </ul>
        </div>
      </div>
    </footer>
  `;
}
