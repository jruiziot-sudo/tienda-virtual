// ===== 1. TUS DATOS =====
const CONFIG = {
  tag: "",       // Tu ID de Amazon Afiliados, por ejemplo "minombre-20"
  telegram: "https://t.me/Ofertasymasall",
  tiktok: "https://www.tiktok.com/@ofertasymasall",
  instagram: ""  // Por ejemplo "https://www.instagram.com/miusuario/"
};

// ===== 2. TUS OFERTAS =====
// Cada enlace busca el modelo en Amazon. Para que abra directo el producto, cambia
// "enlace" por su dirección (https://www.amazon.com/dp/...).
// Para agregar otro, usa generador.html y copia aquí el bloque que te da.
// No escribas precios: cambian a cada rato y Amazon restringe mostrarlos a mano.
const OFERTAS = [
  { titulo: "Prensa para tortillas Victoria, 8 pulgadas", categoria: "Cocina", icono: "🫓", nota: "De hierro fundido, para tortillas de maíz parejas. Es pesada.", enlace: "https://www.amazon.com/s?k=Victoria+8+inch+cast+iron+tortilla+press" },
  { titulo: "Prensa para tortillas Vivicreate", categoria: "Cocina", icono: "🫓", nota: "Para hacer tortillas en casa. Revisa el tamaño y el material antes de comprar.", enlace: "https://www.amazon.com/dp/B0B5W463ZQ" },
  { titulo: "Olla eléctrica Instant Pot Duo 7 en 1, 6 cuartos", categoria: "Cocina", icono: "🍲", nota: "Para frijoles, caldos y carnes en menos tiempo.", enlace: "https://www.amazon.com/s?k=Instant+Pot+Duo+7-in-1+6+quart" },
  { titulo: "Caldero de aluminio IMUSA, 3.7 cuartos", categoria: "Cocina", icono: "🍚", nota: "Tamaño mediano para arroz y guisos. El aluminio se oscurece con el uso.", enlace: "https://www.amazon.com/s?k=IMUSA+cast+aluminum+caldero+3.7+quart" },
  { titulo: "Molcajete de granito IMUSA, 8 pulgadas", categoria: "Cocina", icono: "🥑", nota: "Para salsas y guacamole. Es de granito, no de piedra volcánica.", enlace: "https://www.amazon.com/s?k=IMUSA+granite+molcajete+8+inch" },
  { titulo: "Cafetera Bialetti Moka Express", categoria: "Café", icono: "☕", nota: "Café fuerte en la estufa. Elige el tamaño según las tazas; no es para inducción.", enlace: "https://www.amazon.com/s?k=Bialetti+Moka+Express" },
  { titulo: "Freidora de aire COSORI TurboBlaze", categoria: "Electrodomésticos", icono: "🍟", nota: "Revisa la capacidad según cuántos son en casa.", enlace: "https://www.amazon.com/s?k=COSORI+TurboBlaze+air+fryer" },
  { titulo: "Licuadora Chefman Obliterator", categoria: "Electrodomésticos", icono: "🥤", nota: "Opción económica para salsas y batidos. La cuchilla se quita para lavarla.", enlace: "https://www.amazon.com/s?k=Chefman+Obliterator+blender" },
  { titulo: "Recipientes Rubbermaid Brilliance", categoria: "Organización", icono: "🥡", nota: "Para guardar sobras y llevar el almuerzo. Hay varios juegos.", enlace: "https://www.amazon.com/s?k=Rubbermaid+Brilliance+food+storage+containers" },
  { titulo: "Envases herméticos Vtopmart, 24 piezas", categoria: "Organización", icono: "🫙", nota: "Para arroz, frijoles y harina. Mide tu despensa antes de comprar.", enlace: "https://www.amazon.com/s?k=Vtopmart+airtight+food+storage+containers+24+pack" }
];

// ===== 3. FUNCIONES (no hace falta tocar nada desde aquí) =====
function leerEnlaceAmazon(texto) {
  let url;
  try { url = new URL(texto.trim()); } catch { return null; }
  const esAmazon = /^(www\.|m\.)?amazon\.(com|es|ca|de|fr|it|nl|pl|se|in|ae|sa|sg|eg|co\.uk|co\.jp|com\.(mx|br|au|tr|be))$/.test(url.hostname);
  return esAmazon && url.protocol === "https:" ? url : null;
}

// Pone tu tag en el enlace y quita el de cualquier otra persona.
function enlaceAfiliado(texto, tag = CONFIG.tag) {
  const url = leerEnlaceAmazon(texto);
  if (!url) return null;
  const producto = url.pathname.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?:\/|$)/i);
  const limpio = new URL(url.origin);
  if (producto) {
    limpio.pathname = "/dp/" + producto[1].toUpperCase();
  } else {
    limpio.pathname = url.pathname;
    if (url.searchParams.has("k")) limpio.searchParams.set("k", url.searchParams.get("k"));
  }
  if (tag) limpio.searchParams.set("tag", tag);
  return limpio.href;
}
