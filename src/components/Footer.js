export function initFooter() {
  const footer = document.querySelector('#footer');
  
  footer.innerHTML = `
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-info">
          <img src="/logo-white.png" alt="UDI Logo" style="height: 120px; width: auto; margin-bottom: 20px;">
          <p>© 2026 UDI. Todos los derechos reservados.</p>
        </div>
        <div class="footer-links">
          <ul>
            <li><a href="#contacto">Privacidad</a></li>
            <li><a href="#contacto">Términos</a></li>
            <li><a href="#contacto">Soporte</a></li>
          </ul>
        </div>
      </div>
    </footer>
  `;
}
