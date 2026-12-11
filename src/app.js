import { products, colorHex } from './catalog.js';
import { parseBag, addItem, updateQuantity, removeItem, bagTotals, itemKey } from './bag.js';

const app = document.querySelector('#app');
const announcer = document.querySelector('#announcer');
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main')?.focus();
});
const copy = {
  en: {
    notice: 'FICTIONAL STOREFRONT · NO REAL PURCHASES', home: 'Home', shop: 'Shop', collection: 'The collection', about: 'About', bag: 'Bag', menu: 'Menu', close: 'Close', skip: 'Skip to content',
    permanent: 'Permanent collection', heroText: 'Six pieces. One collection.', shopCore: 'Shop CORE 001', explore: 'Explore the collection', allPieces: 'The collection', viewAll: 'Shop collection',
    everyday: 'Permanent collection', collectionCopy: 'A permanent collection of six essentials. Clean silhouettes and a shared palette.',
    steelStitch: 'The Steel Stitch', steelStitchCopy: 'The signature design detail of CORE 001: one 12 mm steel-blue stitch per piece. Small details may not be visible in AI-generated images.', attribution: 'A portfolio project by Norvak Web.',
    collectionTitle: 'The collection.', editorialCopy: 'From the box tee to the shell jacket. Explore the shapes that make up CORE 001.', viewCollection: 'Discover CORE 001',
    disclosure: 'Norvak Apparel is a fictional brand and this is a demo store. Product and campaign imagery is AI-generated. Prices are fictional. No products are sold or shipped, no payments are processed, and no personal information is requested.',
    ai: 'AI-generated campaign image', aiProduct: 'AI-generated product image', demo: 'Demo store', fictional: 'Fictional price · USD', colors: 'colors',
    shopIntro: 'Six essentials. A shared palette. Explore CORE 001.', search: 'Search the collection', searchPlaceholder: 'Find a piece…', category: 'Category', all: 'All pieces', tops: 'Tops & outerwear', bottoms: 'Bottoms', accessories: 'Accessories', color: 'Color', allColors: 'All colors', sort: 'Sort by', featured: 'Collection order', low: 'Price: low to high', high: 'Price: high to low', results: 'pieces', reset: 'Reset filters', noResults: 'No pieces found.', tryAgain: 'Try a different search or reset your filters.',
    size: 'Size', selectSize: 'Select a size', sizeGuide: 'Size information', sizeInfo: 'Unisex sizes XS–XXL. This fictional collection has no verified garment measurements; no fit recommendation is provided.', capInfo: 'One adjustable size: 55–61 cm.', oneSize: 'One size', add: 'Add to bag', added: 'Added to your bag.', viewBag: 'View bag', details: 'Product details', demoDetails: 'About this demo', noShipping: 'Demo only. This piece will not be shipped.', photoMissing: 'No image available for', reference: 'View Obsidian image', shown: 'Shown in Obsidian', noRecolor: 'Color options are fictional. Available product images are AI-generated.',
    yourBag: 'Your bag', emptyBag: 'Your bag is empty.', emptyCopy: 'Explore the six pieces of CORE 001 and build your demo bag.', continue: 'Continue exploring', summary: 'Bag summary', subtotal: 'Subtotal', total: 'Demo total', quantity: 'Quantity', decrease: 'Decrease quantity', increase: 'Increase quantity', remove: 'Remove', shipping: 'Shipping', notApplicable: 'Not applicable', checkout: 'Review demo order', priceDisclaimer: 'Fictional USD prices. No charge and no shipment.',
    checkoutTitle: 'Demo checkout', safeCheckoutTitle: 'An order preview, with no personal details.', safeCheckout: 'This demonstration uses no customer, shipping or payment fields. Review your pieces and complete the simulation. Nothing is purchased or sent.', orderSummary: 'Your demo order', complete: 'Complete simulation', confirmation: 'Simulation complete.', confirmationCopy: 'Your demo journey is complete. No payment was taken and no order was placed. Nothing will be shipped.', orderTotal: 'Simulated total', backShop: 'Back to the collection', noReceipt: 'There is no active simulation.',
    aboutTitle: 'Norvak Apparel', aboutIntro: 'A fictional apparel brand. A working storefront.', aboutBody: 'CORE 001 brings six minimalist pieces together in one collection. This concept explores a complete shopping experience, from discovery and product selection to a simulated checkout.', transparency: 'A clear demo, at every step.', privacy: 'Your bag and language preference are stored only in this browser. No account, tracking service, contact form or payment service is connected.', storageWarning: 'Browser storage is unavailable. Your bag works for this visit, but may not be saved.', otherPieces: 'More from CORE 001', notFound: 'This piece could not be found.', returnShop: 'Return to shop', invalidAdd: 'Choose a valid color and size.', limit: 'Maximum 10 of each variant.',
  },
  es: {
    notice: 'TIENDA FICTICIA · SIN COMPRAS REALES', home: 'Inicio', shop: 'Tienda', collection: 'La colección', about: 'Acerca de', bag: 'Bolsa', menu: 'Menú', close: 'Cerrar', skip: 'Saltar al contenido',
    permanent: 'Colección permanente', heroText: 'Seis piezas. Una colección.', shopCore: 'Ver CORE 001', explore: 'Explora la colección', allPieces: 'La colección', viewAll: 'Ver colección',
    everyday: 'Colección permanente', collectionCopy: 'Una colección permanente de seis esenciales. Siluetas sencillas y una paleta compartida.',
    steelStitch: 'The Steel Stitch', steelStitchCopy: 'El detalle distintivo del diseño de CORE 001: una costura azul acero de 12 mm por pieza. Los detalles pequeños pueden no apreciarse en las imágenes generadas con IA.', attribution: 'Un proyecto de portafolio de Norvak Web.',
    collectionTitle: 'La colección.', editorialCopy: 'De la camiseta boxy a la chaqueta shell. Explora las siluetas de CORE 001.', viewCollection: 'Descubre CORE 001',
    disclosure: 'Norvak Apparel es una marca ficticia y esta es una tienda de demostración. Las imágenes de productos y campaña se generaron con IA. Los precios son ficticios. No se venden ni envían productos, no se procesan pagos y no se solicitan datos personales.',
    ai: 'Imagen de campaña generada con IA', aiProduct: 'Imagen de producto generada con IA', demo: 'Tienda demo', fictional: 'Precio ficticio · USD', colors: 'colores',
    shopIntro: 'Seis esenciales. Una paleta compartida. Explora CORE 001.', search: 'Buscar en la colección', searchPlaceholder: 'Encuentra una pieza…', category: 'Categoría', all: 'Todas las piezas', tops: 'Tops y chaquetas', bottoms: 'Pantalones y shorts', accessories: 'Accesorios', color: 'Color', allColors: 'Todos los colores', sort: 'Ordenar por', featured: 'Orden de colección', low: 'Precio: menor a mayor', high: 'Precio: mayor a menor', results: 'piezas', reset: 'Restablecer filtros', noResults: 'No encontramos piezas.', tryAgain: 'Prueba otra búsqueda o restablece los filtros.',
    size: 'Talla', selectSize: 'Selecciona una talla', sizeGuide: 'Información de tallas', sizeInfo: 'Tallas unisex XS–XXL. Esta colección ficticia no tiene medidas verificadas; no se ofrece una recomendación de ajuste.', capInfo: 'Talla única ajustable: 55–61 cm.', oneSize: 'Talla única', add: 'Añadir a la bolsa', added: 'Añadido a tu bolsa.', viewBag: 'Ver bolsa', details: 'Detalles del producto', demoDetails: 'Sobre esta demo', noShipping: 'Solo demostración. Esta pieza no se enviará.', photoMissing: 'Imagen no disponible en', reference: 'Ver imagen en Obsidian', shown: 'Se muestra en Obsidian', noRecolor: 'Las opciones de color son ficticias. Las imágenes disponibles se generan con IA.',
    yourBag: 'Tu bolsa', emptyBag: 'Tu bolsa está vacía.', emptyCopy: 'Explora las seis piezas de CORE 001 y crea tu bolsa de demostración.', continue: 'Seguir explorando', summary: 'Resumen de la bolsa', subtotal: 'Subtotal', total: 'Total de la demo', quantity: 'Cantidad', decrease: 'Reducir cantidad', increase: 'Aumentar cantidad', remove: 'Eliminar', shipping: 'Envío', notApplicable: 'No aplica', checkout: 'Revisar pedido demo', priceDisclaimer: 'Precios ficticios en USD. Sin cobros ni envíos.',
    checkoutTitle: 'Checkout demo', safeCheckoutTitle: 'Una vista previa sin datos personales.', safeCheckout: 'Esta demostración no incluye campos de cliente, envío o pago. Revisa tus piezas y completa la simulación. No se compra ni se envía nada.', orderSummary: 'Tu pedido de demostración', complete: 'Completar simulación', confirmation: 'Simulación completada.', confirmationCopy: 'Terminaste el recorrido de demostración. No se realizó ningún pago ni pedido. No se enviará nada.', orderTotal: 'Total simulado', backShop: 'Volver a la colección', noReceipt: 'No hay una simulación activa.',
    aboutTitle: 'Norvak Apparel', aboutIntro: 'Una marca de ropa ficticia. Una tienda funcional.', aboutBody: 'CORE 001 reúne seis piezas minimalistas en una colección. Este concepto presenta una experiencia de compra completa, desde descubrir y seleccionar productos hasta un checkout simulado.', transparency: 'Una demo clara, en cada paso.', privacy: 'Tu bolsa y preferencia de idioma se guardan solo en este navegador. No hay cuentas, servicios de rastreo, formularios de contacto ni servicios de pago conectados.', storageWarning: 'El almacenamiento del navegador no está disponible. La bolsa funciona durante esta visita, pero podría no guardarse.', otherPieces: 'Más de CORE 001', notFound: 'No encontramos esta pieza.', returnShop: 'Volver a la tienda', invalidAdd: 'Elige un color y una talla válidos.', limit: 'Máximo 10 de cada variante.',
  },
};

let storageAvailable = true;
const readStorage = key => { try { return localStorage.getItem(key); } catch { storageAvailable = false; return null; } };
const saveStorage = (key, value) => { try { localStorage.setItem(key, value); } catch { storageAvailable = false; } };
const requestedLanguage = new URLSearchParams(location.search).get('lang');
let lang = ['en','es'].includes(requestedLanguage) ? requestedLanguage : (readStorage('norvak-language') === 'es' ? 'es' : 'en');
let bag = parseBag(readStorage('norvak-bag-v1'));
let receipt = null;
let menuOpen = false;
let selectedColor = 'Obsidian';
let selectedSize = '';
const t = key => copy[lang][key];
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const money = amount => new Intl.NumberFormat(lang === 'es' ? 'es-US' : 'en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(amount);
const name = p => p.name[lang];
const sizeLabel = size => size === 'One size' ? t('oneSize') : size;
const productLink = p => `#/product/${p.slug}`;
const announce = message => { announcer.textContent = ''; requestAnimationFrame(() => { announcer.textContent = message; }); };
const persist = () => {
  saveStorage('norvak-bag-v1', JSON.stringify(bag));
  updateBagCount();
  if (!storageAvailable && !app.querySelector('.storage-note')) {
    const note = document.createElement('div');
    note.className = 'storage-note';
    note.setAttribute('role','status');
    note.textContent = t('storageWarning');
    app.querySelector('header').after(note);
  }
};
const getRoute = () => { const [path, query = ''] = (location.hash.slice(1) || '/').split('?'); return {path,params:new URLSearchParams(query)}; };
const brand = () => '<span class="brand">NORVAK<small>APPAREL</small></span>';

function shell(content, active = '') {
  document.documentElement.lang = lang;
  document.querySelector('.skip').textContent = t('skip');
  const quantity = bagTotals(bag).quantity;
  app.innerHTML = `<div class="notice">${t('notice')}</div>
    <header class="header">
      <a href="#/" aria-label="Norvak Apparel — ${t('home')}">${brand()}</a>
      <nav id="primary-nav" class="nav ${menuOpen ? 'is-open' : ''}" aria-label="${lang === 'es' ? 'Navegación principal' : 'Main navigation'}">
        <a href="#/shop" ${active === 'shop' ? 'aria-current="page"' : ''}>${t('shop')}</a>
        <a href="#/about" ${active === 'about' ? 'aria-current="page"' : ''}>${t('about')}</a>
      </nav>
      <div class="actions">
        <div class="lang" role="group" aria-label="${lang === 'es' ? 'Idioma' : 'Language'}"><button data-lang="en" aria-label="English" aria-pressed="${lang === 'en'}">EN</button><span class="lang-divider" aria-hidden="true">/</span><button data-lang="es" aria-label="Español" aria-pressed="${lang === 'es'}">ES</button></div>
        <a class="bag-link" href="#/bag" aria-label="${t('bag')} (${quantity})"><svg viewBox="0 0 20 22" aria-hidden="true"><path d="M2 7h16l1 14H1L2 7Z M6 8V5a4 4 0 0 1 8 0v3"/></svg><span class="bag-word">${t('bag')}</span><span data-bag-count>(${quantity})</span></a>
        <button class="menu-toggle" aria-label="${t(menuOpen ? 'close' : 'menu')}" aria-controls="primary-nav" aria-expanded="${menuOpen}"><svg viewBox="0 0 18 15" fill="none" aria-hidden="true"><path d="M1 3h16M1 11h16"/></svg><span>${t(menuOpen ? 'close' : 'menu')}</span></button>
      </div>
    </header>
    ${!storageAvailable ? `<div class="storage-note" role="status">${t('storageWarning')}</div>` : ''}
    <main id="main" tabindex="-1">${content}</main>
    <footer class="footer"><div class="footer-top"><a href="#/" aria-label="Norvak Apparel — ${t('home')}">${brand()}</a><nav class="footer-nav" aria-label="${lang === 'es' ? 'Enlaces del pie' : 'Footer links'}"><a href="#/shop">${t('shopCore')}</a><a href="#/about">${t('about')}</a><a href="#/bag">${t('bag')}</a></nav></div><p class="footer-disclosure">${t('disclosure')}</p><div class="footer-bottom"><span>© 2026 NORVAK APPAREL</span><span>CORE 001 · ${t('demo')}</span></div></footer>`;
  app.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => changeLanguage(button.dataset.lang)));
  app.querySelector('.menu-toggle').addEventListener('click', () => {
    menuOpen = !menuOpen;
    const button = app.querySelector('.menu-toggle');
    button.setAttribute('aria-expanded', String(menuOpen));
    button.setAttribute('aria-label', t(menuOpen ? 'close' : 'menu'));
    button.querySelector('span').textContent = t(menuOpen ? 'close' : 'menu');
    app.querySelector('#primary-nav').classList.toggle('is-open', menuOpen);
  });
  app.querySelectorAll('#primary-nav a').forEach(link => link.addEventListener('click', () => {
    if (menuOpen) app.querySelector('.menu-toggle').click();
  }));
}

function updateBagCount() {
  const count = bagTotals(bag).quantity;
  app.querySelectorAll('[data-bag-count]').forEach(el => { el.textContent = `(${count})`; });
  app.querySelector('.bag-link')?.setAttribute('aria-label', `${t('bag')} (${count})`);
}

function changeLanguage(next) {
  if (lang === next) return;
  lang = next;
  saveStorage('norvak-language', lang);
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  render(false);
  app.querySelector(`[data-lang="${lang}"]`)?.focus();
}

function imageStem(p, color) { return color === 'Obsidian' ? p.image : p.variantImages?.[color]; }
function photoCaption(p, color) { return imageStem(p, color) ? `${t('shown').replace('Obsidian', color)} · ${t('aiProduct')}` : `${t('photoMissing')} ${color}`; }

function picture(p, color = 'Obsidian', eager = false) {
  const stem = imageStem(p, color);
  if (!stem) return `<div class="placeholder"><span class="swatch-block" style="--swatch:${colorHex[color]}"></span><p>${t('photoMissing')} ${esc(color)}</p><small>CORE 001 / ${p.id}</small></div>`;
  return `<img src="./assets/${stem}.webp" width="1227" height="1536" alt="${esc(name(p))} — ${esc(color)}. ${t('aiProduct')}." loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}

function card(p) {
  return `<article class="product-card"><a href="${productLink(p)}"><div class="product-image">${picture(p)}<span class="card-id">${p.id}</span></div><div class="card-info"><h3>${esc(name(p))}</h3><span class="card-price">${money(p.price)}</span></div><div class="card-colors" aria-label="${p.colors.join(', ')}">${p.colors.map(c => `<span class="dot" style="--swatch:${colorHex[c]}" aria-hidden="true"></span>`).join('')}<span class="color-count">${p.colors.length} ${t('colors')}</span></div><p class="small-note">${t('shown')}</p></a></article>`;
}

function home() {
  shell(`<section class="hero" aria-labelledby="hero-title"><img src="./assets/hero.webp" width="1536" height="864" alt="${lang === 'es' ? 'Dos modelos con prendas negras CORE 001 frente a arquitectura de concreto. Imagen generada con IA.' : 'Two models in black CORE 001 pieces against concrete architecture. AI-generated image.'}" fetchpriority="high"><div class="hero-content"><span class="eyebrow">${t('permanent')}</span><h1 id="hero-title">CORE 001</h1><p>${t('heroText')}</p><a class="button" href="#/shop">${t('shopCore')}</a></div><div class="hero-foot"><span>NORVAK APPAREL / 001–006</span><span>${t('ai')}</span></div></section>
    <section class="section" aria-labelledby="collection-heading"><div class="section-head"><div><span class="eyebrow">CORE 001</span><h2 id="collection-heading">${t('allPieces')}</h2></div><a class="text-link" href="#/shop">${t('viewAll')}</a></div><div class="grid">${products.map(card).join('')}</div></section>
    <section class="editorial" aria-labelledby="editorial-title"><div class="editorial-photo"><img src="./assets/editorial-core001.webp" width="1152" height="864" alt="${lang === 'es' ? 'Modelo caminando con ropa negra frente a arquitectura de concreto. Imagen generada con IA.' : 'Model walking in black apparel against concrete architecture. AI-generated image.'}" loading="lazy"></div><div class="editorial-copy"><span class="eyebrow">NORVAK APPAREL</span><h2 id="editorial-title">${t('collectionTitle').replace('\n','<br>')}</h2><p>${t('editorialCopy')}</p><a class="button light" href="#/shop">${t('viewCollection')}</a></div></section>
    <section class="section"><div class="collection-note"><div><span class="steel-stitch" aria-hidden="true"></span><h2>${t('steelStitch')}</h2></div><div><p>${t('collectionCopy')}</p><p>${t('steelStitchCopy')}</p></div></div></section>`);
  document.title = 'CORE 001 — Norvak Apparel';
}

const option = (value, label, current) => `<option value="${esc(value)}" ${current === value ? 'selected' : ''}>${esc(label)}</option>`;
const normalized = value => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();

function shop(params) {
  const search = params.get('q') || '';
  const category = params.get('category') || '';
  const color = params.get('color') || '';
  const sort = params.get('sort') || '';
  shell(`<div class="page-heading"><span class="eyebrow">${t('permanent')}</span><h1>CORE 001</h1><p>${t('shopIntro')}</p></div>
    <section class="shop-toolbar" aria-label="${lang === 'es' ? 'Filtros de productos' : 'Product filters'}"><div class="filters">
      <div class="filter"><label for="search">${t('search')}</label><input id="search" type="search" placeholder="${t('searchPlaceholder')}" value="${esc(search)}" autocomplete="off"></div>
      <div class="filter"><label for="category">${t('category')}</label><select id="category">${option('',t('all'),category)}${option('top',t('tops'),category)}${option('bottom',t('bottoms'),category)}${option('accessory',t('accessories'),category)}</select></div>
      <div class="filter"><label for="color">${t('color')}</label><select id="color">${option('',t('allColors'),color)}${Object.keys(colorHex).map(c => option(c,c,color)).join('')}</select></div>
      <div class="filter"><label for="sort">${t('sort')}</label><select id="sort">${option('',t('featured'),sort)}${option('price-asc',t('low'),sort)}${option('price-desc',t('high'),sort)}</select></div>
    </div><div class="shop-meta"><span id="result-count" role="status" aria-live="polite"></span><button id="reset-filters" class="text-link">${t('reset')}</button></div></section><section class="shop-grid" aria-label="CORE 001"><div id="results" class="grid"></div></section>`, 'shop');
  const update = () => {
    const q = document.querySelector('#search').value.trim();
    const category = document.querySelector('#category').value;
    const color = document.querySelector('#color').value;
    const sort = document.querySelector('#sort').value;
    const next = new URLSearchParams();
    if (q) next.set('q',q);
    if (category) next.set('category',category);
    if (color) next.set('color',color);
    if (sort) next.set('sort',sort);
    history.replaceState(null,'',`${location.pathname}${location.search}#/shop${next.size ? `?${next}` : ''}`);
    const filtered = products.filter(p => (!category || p.category === category) && (!color || p.colors.includes(color)) && normalized(`${p.id} ${p.name.en} ${p.name.es}`).includes(normalized(q)));
    if (sort) filtered.sort((a,b) => sort === 'price-asc' ? a.price - b.price : b.price - a.price);
    document.querySelector('#result-count').textContent = `${filtered.length} ${filtered.length === 1 ? (lang === 'es' ? 'pieza' : 'piece') : t('results')}`;
    document.querySelector('#results').innerHTML = filtered.length ? filtered.map(card).join('') : `<div class="empty"><h2>${t('noResults')}</h2><p>${t('tryAgain')}</p></div>`;
  };
  document.querySelector('#search').addEventListener('input',update);
  for (const id of ['category','color','sort']) document.querySelector(`#${id}`).addEventListener('change',update);
  document.querySelector('#reset-filters').addEventListener('click',() => {
    for (const id of ['search','category','color','sort']) document.querySelector(`#${id}`).value = '';
    update();
    document.querySelector('#search').focus();
  });
  update();
  document.title = `${t('shop')} CORE 001 — Norvak Apparel`;
}

function productPage(p) {
  if (!p) return notFound();
  if (!p.colors.includes(selectedColor)) selectedColor = 'Obsidian';
  shell(`<div class="pdp"><nav class="breadcrumbs" aria-label="${lang === 'es' ? 'Ruta de navegación' : 'Breadcrumb'}"><a href="#/shop">CORE 001</a><span aria-hidden="true">/</span><span>${p.id}</span></nav><div class="pdp-grid"><div class="pdp-media"><div class="pdp-photo" id="product-photo">${picture(p,selectedColor,true)}</div><p class="photo-caption" id="photo-caption">${photoCaption(p, selectedColor)}</p><button id="reference-photo" class="text-link" ${imageStem(p, selectedColor) ? 'hidden' : ''}>${t('reference')}</button></div>
      <div class="pdp-info"><span class="eyebrow">CORE 001 / ${p.id}</span><h1>${esc(name(p))}</h1>${lang === 'es' ? `<p class="original-name" lang="en">${esc(p.name.en)}</p>` : ''}<p class="price">${money(p.price)}</p><p class="price-note">${t('fictional')}</p><p class="description">${esc(p.description[lang])}</p>
      <form id="add-to-bag"><fieldset class="variant-group" id="color-selector"><legend>${t('color')}: <span id="color-name">${selectedColor}</span></legend><div class="swatches">${p.colors.map(c => `<label class="variant"><input type="radio" name="color" form="add-to-bag" value="${c}" ${c === selectedColor ? 'checked' : ''} required><span><i class="dot" style="--swatch:${colorHex[c]}" aria-hidden="true"></i>${c}</span></label>`).join('')}</div><p class="small-note">${t('noRecolor')}</p></fieldset>
      <fieldset class="variant-group"><legend>${t('size')} · ${p.id === '006' ? t('oneSize') : 'Unisex'}</legend><div class="sizes">${p.sizes.map(s => `<label class="variant"><input type="radio" name="size" value="${s}" ${(s === selectedSize || p.sizes.length === 1) ? 'checked' : ''} required><span>${sizeLabel(s)}</span></label>`).join('')}</div></fieldset><button type="submit" class="button full">${t('add')} · ${money(p.price)}</button><div class="status-message" id="add-status" role="status"></div><p class="small-note">${t('noShipping')}</p></form>
      <details open><summary>${t('details')}</summary><ul>${p.details[lang].map(d=>`<li>${esc(d)}</li>`).join('')}<li>${t('steelStitch')}: ${t('steelStitchCopy')}</li></ul></details><details><summary>${t('sizeGuide')}</summary><p>${p.id === '006' ? t('capInfo') : t('sizeInfo')}</p></details><details><summary>${t('demoDetails')}</summary><p>${t('disclosure')}</p></details></div></div></div>
      <section class="section related"><div class="section-head"><h2>${t('otherPieces')}</h2></div><div class="grid">${products.filter(other=>other.id !== p.id).slice(0,3).map(card).join('')}</div></section>`, 'shop');
  positionColorSelector();
  const setColor = color => {
    selectedColor = color;
    document.querySelector('#product-photo').innerHTML = picture(p,color,true);
    document.querySelector('#color-name').textContent = color;
    document.querySelector('#photo-caption').textContent = photoCaption(p, color);
    document.querySelector('#reference-photo').hidden = Boolean(imageStem(p, color));
    document.querySelector('#add-status').textContent = '';
  };
  document.querySelectorAll('[name=color]').forEach(input => input.addEventListener('change',()=>setColor(input.value)));
  document.querySelectorAll('[name=size]').forEach(input => input.addEventListener('change',()=>{ selectedSize = input.value; document.querySelector('#add-status').textContent=''; }));
  document.querySelector('#reference-photo').addEventListener('click',()=>{
    document.querySelector('[name=color][value=Obsidian]').checked = true;
    setColor('Obsidian');
    document.querySelector('[name=color][value=Obsidian]').focus();
  });
  document.querySelector('#add-to-bag').addEventListener('submit',event=>{
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      const item = {productId:p.id,color:data.get('color'),size:data.get('size'),quantity:1};
      const previous = bag.find(line => itemKey(line) === itemKey(item));
      bag = addItem(bag,item);
      persist();
      document.querySelector('#add-status').innerHTML = `${previous?.quantity === 10 ? t('limit') : t('added')} <a class="text-link" href="#/bag">${t('viewBag')}</a>`;
    } catch { document.querySelector('#add-status').textContent = t('invalidAdd'); }
  });
  document.title = `${p.id} ${name(p)} — Norvak Apparel`;
}

function positionColorSelector() {
  const group = document.querySelector("#color-selector");
  const media = document.querySelector(".pdp-media");
  const form = document.querySelector("#add-to-bag");
  if (!group || !media || !form) return;
  if (matchMedia("(max-width: 650px)").matches) {
    if (group.parentElement !== media) media.append(group);
  } else if (group.parentElement !== form) {
    form.prepend(group);
  }
}
matchMedia("(max-width: 650px)").addEventListener("change", positionColorSelector);

function emptyBag() { return `<div class="empty"><h2>${t('emptyBag')}</h2><p>${t('emptyCopy')}</p><a class="button" href="#/shop">${t('shopCore')}</a></div>`; }
function summary(total, action, href = null) {
  return `<aside class="summary-box"><h2>${t('summary')}</h2><div class="total-row"><span>${t('subtotal')}</span><span>${money(total)}</span></div><div class="total-row"><span>${t('shipping')}</span><span>${t('notApplicable')}</span></div><div class="total-row total"><strong>${t('total')}</strong><strong>${money(total)}</strong></div>${href ? `<a class="button full" href="${href}">${action}</a>` : `<button class="button full" id="complete-demo">${action}</button>`}<p class="small-note">${t('priceDisclaimer')}</p></aside>`;
}

function bagPage() {
  const totals = bagTotals(bag);
  shell(`<section class="bag-page"><h1>${t('yourBag')} <span class="eyebrow">(${totals.quantity})</span></h1>${bag.length ? `<div class="bag-layout"><div>${bag.map(item=>{
    const p = products.find(p=>p.id === item.productId);
    const key = itemKey(item);
    return `<article class="bag-item"><a class="bag-thumb" href="${productLink(p)}" aria-label="${esc(name(p))}">${picture(p,item.color)}</a><div><h2><a href="${productLink(p)}">${p.id} ${esc(name(p))}</a></h2><p>${item.color} / ${sizeLabel(item.size)}</p><div class="quantity" aria-label="${t('quantity')} — ${esc(name(p))}"><button data-adjust="-1" data-key="${esc(key)}" aria-label="${t('decrease')} — ${esc(name(p))}" ${item.quantity === 1 ? 'disabled' : ''}>−</button><output aria-label="${t('quantity')}">${item.quantity}</output><button data-adjust="1" data-key="${esc(key)}" aria-label="${t('increase')} — ${esc(name(p))}" ${item.quantity === 10 ? 'disabled' : ''}>+</button></div><button class="remove" data-remove="${esc(key)}" aria-label="${t('remove')} — ${esc(name(p))} ${item.color} ${sizeLabel(item.size)}">${t('remove')}</button></div><span class="line-price">${money(p.price*item.quantity)}</span></article>`;
  }).join('')}<a class="text-link" href="#/shop">${t('continue')}</a></div>${summary(totals.subtotal,t('checkout'),'#/checkout')}</div>` : emptyBag()}</section>`);
  document.querySelectorAll('[data-adjust]').forEach(button=>button.addEventListener('click',()=>{
    const item = bag.find(line=>itemKey(line) === button.dataset.key);
    bag = updateQuantity(bag,button.dataset.key,item.quantity + Number(button.dataset.adjust));
    persist();
    bagPage();
    const controls = [...document.querySelectorAll('[data-adjust]')].filter(el=>el.dataset.key === button.dataset.key);
    (controls.find(el=>el.dataset.adjust === button.dataset.adjust && !el.disabled) || controls.find(el=>!el.disabled))?.focus();
    announce(`${t('quantity')}: ${bagTotals(bag).quantity}. ${t('subtotal')}: ${money(bagTotals(bag).subtotal)}`);
  }));
  document.querySelectorAll('[data-remove]').forEach(button=>button.addEventListener('click',()=>{
    bag = removeItem(bag,button.dataset.remove);
    persist();
    bagPage();
    document.querySelector('#main').focus();
    announce(`${t('bag')}: ${bagTotals(bag).quantity}`);
  }));
  document.title = `${t('yourBag')} — Norvak Apparel`;
}

function checkoutPage() {
  shell(`<section class="bag-page"><nav class="breadcrumbs"><a href="#/bag">${t('bag')}</a><span aria-hidden="true">/</span><span>${t('checkoutTitle')}</span></nav><h1>${t('checkoutTitle')}</h1>${bag.length ? `<div class="bag-layout"><div><div class="checkout-info"><h2>${t('safeCheckoutTitle')}</h2><p>${t('safeCheckout')}</p></div><h2 style="font-size:1.4rem">${t('orderSummary')}</h2>${bag.map(item=>{const p=products.find(p=>p.id===item.productId);return `<div class="review-item"><div>${item.quantity} × ${esc(name(p))}<small>${item.color} / ${sizeLabel(item.size)}</small></div><span>${money(p.price*item.quantity)}</span></div>`;}).join('')}</div>${summary(bagTotals(bag).subtotal,t('complete'))}</div>` : emptyBag()}</section>`);
  document.querySelector('#complete-demo')?.addEventListener('click',()=>{
    receipt = bagTotals(bag);
    bag = [];
    persist();
    location.hash = '/confirmation';
  });
  document.title = `${t('checkoutTitle')} — Norvak Apparel`;
}

function confirmationPage() {
  shell(`<section class="confirmation">${receipt ? `<span class="success-mark" aria-hidden="true">✓</span><span class="eyebrow">CORE 001 / ${t('demo')}</span><h1>${t('confirmation')}</h1><p>${t('confirmationCopy')}</p><p>${t('orderTotal')}: <strong>${money(receipt.subtotal)}</strong> · ${receipt.quantity} ${t('results')}</p>` : `<h1>${t('noReceipt')}</h1>`}<a class="button" href="#/shop">${t('backShop')}</a></section>`);
  document.title = `${t('confirmation')} — Norvak Apparel`;
}

function aboutPage() {
  shell(`<article class="content-page"><span class="eyebrow">CORE 001 / ${t('permanent')}</span><h1>${t('aboutTitle')}</h1><h2>${t('aboutIntro')}</h2><p>${t('aboutBody')}</p><h2>${t('steelStitch')}</h2><p>${t('steelStitchCopy')}</p><p>${t('attribution')}</p><h2>${t('transparency')}</h2><p>${t('disclosure')}</p><p>${t('privacy')}</p><a href="#/shop" class="button">${t('shopCore')}</a></article>`, 'about');
  document.title = `${t('about')} — Norvak Apparel`;
}

function notFound() { shell(`<section class="content-page"><h1>${t('notFound')}</h1><a class="button" href="#/shop">${t('returnShop')}</a></section>`); document.title = `${t('notFound')} — Norvak Apparel`; }

function render(focus = true) {
  const {path,params} = getRoute();
  if (path === '/') home();
  else if (path === '/shop') shop(params);
  else if (path.startsWith('/product/')) productPage(products.find(p=>p.slug === path.slice(9)));
  else if (path === '/bag') bagPage();
  else if (path === '/checkout') checkoutPage();
  else if (path === '/confirmation') confirmationPage();
  else if (path === '/about') aboutPage();
  else notFound();
  if (focus) { document.querySelector('#main').focus({preventScroll:true}); window.scrollTo(0,0); }
}

window.addEventListener('hashchange',()=>{
  if (location.hash === '#main') { document.querySelector('#main')?.focus(); return; }
  menuOpen = false;
  selectedColor = 'Obsidian';
  selectedSize = '';
  render();
});
document.addEventListener('keydown',event=>{
  if (event.key === 'Escape' && menuOpen) {
    app.querySelector('.menu-toggle').click();
    app.querySelector('.menu-toggle').focus();
  }
});
window.addEventListener('storage',event=>{
  if (event.key === 'norvak-bag-v1' || event.key === null) { bag = parseBag(readStorage('norvak-bag-v1')); render(false); }
});
render(false);
