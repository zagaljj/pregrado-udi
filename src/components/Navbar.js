export function initNavbar() {
  const navbar = document.querySelector('#navbar');
  
  navbar.innerHTML = `
    <nav class="nav">
      <div class="container nav-container">
        <a href="/" class="nav-logo">
          <img src="/logo.png" alt="UDI Logo" style="height: 75px; width: auto; display: block; margin: 5px 0;">
        </a>
        <div class="nav-menu">
          <ul class="nav-list">
            <li><a href="#carreras" class="nav-link">Carreras</a></li>
            <li><a href="#actualidad" class="nav-link">Actualidad</a></li>
            <li class="nav-item has-dropdown">
              <a href="#" class="nav-link dropdown-toggle">
                Portal <span class="arrow-down">▼</span>
              </a>
              <ul class="dropdown-menu">
                <li><a href="https://www.udivirtual.com.bo/" target="_blank">AVA Virtual</a></li>
                <li><a href="https://udi.edu.bo/institucional/CalendarioAcademico" target="_blank">Calendario Académico</a></li>
                <li><a href="https://outlook.live.com/mail/0/" target="_blank">Correo UDI</a></li>
                <li><a href="https://teams.microsoft.com/v2/" target="_blank">Clases Teams</a></li>
                <li><a href="https://portal.azure.com/" target="_blank">Microsoft Azure</a></li>
                <li><a href="https://portal.udi.edu.bo/portaludi/" target="_blank">Portal Estudiantes</a></li>
                <li><a href="https://portal.udi.edu.bo/portaludi/" target="_blank">Portal Docentes</a></li>
                <li><a href="https://portal.udi.edu.bo/active/(S(4asv23tzq5t2zfs53yy13lto))/idxSWLoginVq.aspx" target="_blank">Portal Administrativo</a></li>
                <li><a href="https://forms.gle/huvSZEzNGxpbAs1e8" target="_blank">Postulación Docentes</a></li>
                <li><a href="https://forms.office.com/r/FcNf8X7pgB" target="_blank">Postulación Posgrado</a></li>
              </ul>
            </li>
            <li class="nav-item has-dropdown">
              <a href="#" class="nav-link dropdown-toggle">
                La UDI <span class="arrow-down">▼</span>
              </a>
              <ul class="dropdown-menu">
                <li><a href="#institucional">Información Institucional</a></li>
                <li><a href="#eventos">Eventos</a></li>
                <li><a href="https://posgrado-site.vercel.app" target="_blank" rel="noopener noreferrer">Posgrado</a></li>
              </ul>
            </li>
            <li><a href="#contacto" class="nav-link">Contacto</a></li>
          </ul>
          <a href="#" class="btn-primary nav-btn">Conviértete Prácticamente Indispensable Aquí</a>
        </div>
        <button class="nav-toggle" aria-label="Abrir menú">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `;

  // Scroll logic
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  
  // Mobile toggle logic
  const toggle = navbar.querySelector('.nav-toggle');
  const menu = navbar.querySelector('.nav-menu');
  
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('active');
  });

  // Mobile dropdown logic
  const dropdowns = navbar.querySelectorAll('.has-dropdown');
  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdown.classList.toggle('active');
      }
    });
  });
}
