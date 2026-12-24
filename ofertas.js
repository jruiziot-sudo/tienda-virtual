// ===== 1. TUS DATOS =====
const CONFIG = {
  tag: "ofertasymasal-20", // Tu ID de Amazon Afiliados
  telegram: "https://t.me/Ofertasymasall",
  tiktok: "https://www.tiktok.com/@ofertasymasall",
  instagram: "https://www.instagram.com/ofertasymasall/"
};

// ===== 2. TUS OFERTAS =====
// Cada enlace busca el modelo en Amazon. Para que abra directo el producto, cambia
// "enlace" por su dirección (https://www.amazon.com/dp/...).
// Para agregar otro, usa generador.html y copia aquí el bloque que te da.
// No escribas precios: cambian a cada rato y Amazon restringe mostrarlos a mano.
const OFERTAS = [
  // Rebajas vistas el 24 de diciembre de 2026. Bórralas cuando pasen.
  { titulo: "Olla de cocción lenta Crock-Pot, 7 cuartos", categoria: "Ofertas 24 dic", icono: "🍲", nota: "Rebajada el 24 dic. Para frijoles, birria y guisos; la olla interior va al lavavajillas.", enlace: "https://www.amazon.com/s?k=Crock-Pot+7+quart+oval+manual+slow+cooker+SCV700-S-BR" },
  { titulo: "Freidora de aire Ninja Foodi de 2 canastas", categoria: "Ofertas 24 dic", icono: "🍟", nota: "Rebajada el 24 dic. Cocina dos cosas a la vez, una en cada canasta de 4 cuartos.", enlace: "https://www.amazon.com/s?k=Ninja+Foodi+DualZone+air+fryer+DZ201" },
  { titulo: "Sartén de hierro Lodge USA Icons, 10.25 pulgadas", categoria: "Ofertas 24 dic", icono: "🍳", nota: "Rebajada el 24 dic. De hierro fundido y ya curada. Edición limitada.", enlace: "https://www.amazon.com/s?k=Lodge+USA+Icons+10.25+inch+cast+iron+skillet" },
  { titulo: "Sartén antiadherente Rachael Ray Cook + Create", categoria: "Ofertas 24 dic", icono: "🍳", nota: "Rebajada el 24 dic. De 10 pulgadas. No sirve para inducción.", enlace: "https://www.amazon.com/s?k=Rachael+Ray+Cook+Create+10+inch+nonstick+frying+pan" },
  { titulo: "Cafetera programable Ninja, 12 tazas", categoria: "Ofertas 24 dic", icono: "☕", nota: "Rebajada el 24 dic. Déjala lista en la noche y despierta con café.", enlace: "https://www.amazon.com/s?k=Ninja+12+cup+programmable+coffee+brewer+CE251" },
  { titulo: "Hervidor eléctrico de vidrio COSORI", categoria: "Ofertas 24 dic", icono: "🫖", nota: "Rebajado el 24 dic. Para té, café y sopas instantáneas.", enlace: "https://www.amazon.com/s?k=COSORI+glass+stainless+steel+electric+kettle" },
  { titulo: "Batidora KitchenAid Artisan, 5 cuartos", categoria: "Ofertas 24 dic", icono: "🍰", nota: "Rebajada el 24 dic. Para masas y pasteles. Es una compra grande: compara colores.", enlace: "https://www.amazon.com/s?k=KitchenAid+Artisan+5+quart+stand+mixer+KSM150PS" },
  { titulo: "Termómetro de cocina Taylor TruTemp", categoria: "Ofertas 24 dic", icono: "🌡️", nota: "Rebajado el 24 dic. Para saber si la carne ya está cocida por dentro.", enlace: "https://www.amazon.com/s?k=Taylor+TruTemp+digital+instant+read+thermometer+folding" },
  { titulo: "Tazón para ensalada S'well, 64 onzas", categoria: "Ofertas 24 dic", icono: "🥗", nota: "Rebajado el 24 dic. De acero, con bandeja y envase para el aderezo.", enlace: "https://www.amazon.com/s?k=S%27well+64+oz+stainless+steel+salad+bowl+kit" },
  { titulo: "Botella térmica HydroJug Sport, 40 onzas", categoria: "Ofertas 24 dic", icono: "🥤", nota: "Rebajada el 24 dic. De acero, con popote y asa.", enlace: "https://www.amazon.com/s?k=HydroJug+Sport+40+oz+stainless+steel+water+bottle" },
  // Catálogo fijo
  { titulo: "Prensa para tortillas Victoria, 8 pulgadas", categoria: "Cocina", icono: "🫓", nota: "De hierro fundido, para tortillas de maíz parejas. Es pesada.", enlace: "https://www.amazon.com/s?k=Victoria+8+inch+cast+iron+tortilla+press" },
  { titulo: "Prensa para tortillas Vivicreate", categoria: "Cocina", icono: "🫓", nota: "Para hacer tortillas en casa. Revisa el tamaño y el material antes de comprar.", enlace: "https://www.amazon.com/dp/B0B5W463ZQ" },
  { titulo: "Olla eléctrica Instant Pot Duo 7 en 1, 6 cuartos", categoria: "Cocina", icono: "🍲", nota: "Para frijoles, caldos y carnes en menos tiempo.", enlace: "https://www.amazon.com/dp/B00FLYWNYQ" },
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
