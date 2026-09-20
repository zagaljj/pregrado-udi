import { esc } from '../utils/escape.js';

// Product gallery for /udistore. Display only: no prices, cart or checkout.
// A product without an image (or whose file is missing) shows a marked
// placeholder tile; the broken <img> hides itself and reveals the tile.
export function renderUdiStoreGallery(products, intro) {
  const body = products.length
    ? `<ul class="udistore-grid">
        ${products
          .map(
            (p) => `
          <li class="udistore-card" id="udistore-${esc(p.id)}">
            <div class="udistore-media">
              <div class="udistore-placeholder" aria-hidden="true">Imagen de referencia</div>
              ${
                p.image
                  ? `<img class="udistore-image" src="${esc(p.image.src)}" alt="${esc(p.image.alt)}" loading="lazy" onerror="this.hidden=true">`
                  : ''
              }
            </div>
            <div class="udistore-info">
              <h2 class="udistore-name">${esc(p.name)}</h2>
              <p class="udistore-text">${esc(p.description)}</p>
            </div>
          </li>`
          )
          .join('')}
      </ul>`
    : `<p class="udistore-empty">Estamos preparando el catálogo de UDIStore. ¡Volvé pronto!</p>`;

  return `
    <section class="udistore-section section-padding">
      <div class="container">
        <header class="section-header udistore-header">
          <h1 class="section-title">UDI<span class="text-primary">Store</span></h1>
          <p class="section-subtitle">${esc(intro)}</p>
        </header>
        ${body}
      </div>
    </section>
  `;
}
