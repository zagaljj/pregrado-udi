// Navbar. `ctx.contactHref` is page-aware: '#contacto' on pages that own a
// contact form (home, career), '/#contacto' everywhere else.
export function renderNavbar(ctx) {
  return `
    <nav class="nav" aria-label="Principal">
      <div class="container nav-container">
        <a href="/" class="nav-logo">
          <img src="/logo.png" alt="UDI Logo" style="height: 75px; width: auto; display: block; margin: 5px 0;">
        </a>
        <div class="nav-menu">
          <ul class="nav-list">
            <li><a href="/#carreras" class="nav-link">Carreras</a></li>
            <li><a href="/#actualidad" class="nav-link">Actualidad</a></li>
            <li class="nav-item has-dropdown">
              <button type="button" class="nav-link dropdown-toggle" aria-expanded="false">
                Portal <span class="arrow-down" aria-hidden="true">▼</span>
              </button>
              <ul class="dropdown-menu">
                <li><a href="https://www.udivirtual.com.bo/" target="_blank" rel="noopener noreferrer">AVA Virtual</a></li>
                <li><a href="https://udi.edu.bo/institucional/CalendarioAcademico" target="_blank" rel="noopener noreferrer">Calendario Académico</a></li>
                <li><a href="https://outlook.live.com/mail/0/" target="_blank" rel="noopener noreferrer">Correo UDI</a></li>
                <li><a href="https://teams.microsoft.com/v2/" target="_blank" rel="noopener noreferrer">Clases Teams</a></li>
                <li><a href="https://portal.azure.com/" target="_blank" rel="noopener noreferrer">Microsoft Azure</a></li>
                <li><a href="https://portal.udi.edu.bo/portaludi/" target="_blank" rel="noopener noreferrer">Portal Estudiantes</a></li>
                <li><a href="https://portal.udi.edu.bo/portaludi/" target="_blank" rel="noopener noreferrer">Portal Docentes</a></li>
                <li><a href="https://portal.udi.edu.bo/active/(S(4asv23tzq5t2zfs53yy13lto))/idxSWLoginVq.aspx" target="_blank" rel="noopener noreferrer">Portal Administrativo</a></li>
                <li><a href="https://forms.gle/huvSZEzNGxpbAs1e8" target="_blank" rel="noopener noreferrer">Postulación Docentes</a></li>
                <li><a href="https://forms.office.com/r/FcNf8X7pgB" target="_blank" rel="noopener noreferrer">Postulación Posgrado</a></li>
              </ul>
            </li>
            <li class="nav-item has-dropdown">
              <button type="button" class="nav-link dropdown-toggle" aria-expanded="false">
                La UDI <span class="arrow-down" aria-hidden="true">▼</span>
              </button>
              <ul class="dropdown-menu">
                <li><a href="/#institucional">Información Institucional</a></li>
                <li><a href="/#eventos">Eventos</a></li>
                <li><a href="https://posgrado-site.vercel.app" target="_blank" rel="noopener noreferrer">Posgrado</a></li>
              </ul>
            </li>
            <li><a href="${ctx.contactHref}" class="nav-link">Contacto</a></li>
          </ul>
          <a href="${ctx.contactHref}" class="btn-primary nav-btn">Conviértete Prácticamente Indispensable Aquí</a>
        </div>
        <button type="button" class="nav-toggle" aria-label="Abrir menú">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `;
}

// The dropdown toggles switch to tap-to-toggle at this width (matches navbar.css).
// NOTE: spec R3 says 768px; the existing behaviour (960px) is retained.
const MOBILE_BREAKPOINT = 960;

export function bindNavbar(navbar) {
  if (!navbar) return;

  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const toggle = navbar.querySelector('.nav-toggle');
  const menu = navbar.querySelector('.nav-menu');

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('active');
  });

  // Same-page anchors and page links inside the open mobile menu close it.
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      menu.classList.remove('active');
      toggle.classList.remove('active');
    }
  });

  navbar.querySelectorAll('.has-dropdown').forEach((dropdown) => {
    const button = dropdown.querySelector('.dropdown-toggle');
    const setExpanded = (open) => button.setAttribute('aria-expanded', String(open));

    // Tap-toggle on small screens. On desktop the button never navigates or
    // scrolls; the menu opens on hover / keyboard focus (CSS) and aria-expanded
    // mirrors that state.
    button.addEventListener('click', () => {
      if (window.innerWidth <= MOBILE_BREAKPOINT) {
        setExpanded(dropdown.classList.toggle('active'));
      }
    });
    dropdown.addEventListener('mouseenter', () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setExpanded(true);
    });
    dropdown.addEventListener('mouseleave', () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setExpanded(false);
    });
    dropdown.addEventListener('focusin', () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setExpanded(true);
    });
    dropdown.addEventListener('focusout', (e) => {
      if (window.innerWidth > MOBILE_BREAKPOINT && !dropdown.contains(e.relatedTarget)) setExpanded(false);
    });
  });
}
