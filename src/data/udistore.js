// UDIStore product gallery data (/udistore). Products now live one-per-file
// under src/content/products/, with the intro text in
// src/content/settings/udistore.json (see src/prerender/products.js for the
// loader/validator). This module is a thin re-export so
// src/prerender/pages/udistore.js needs no change.
export { udiStoreIntro as UDISTORE_INTRO, productList as UDISTORE_PRODUCTS } from '../prerender/products.js';
