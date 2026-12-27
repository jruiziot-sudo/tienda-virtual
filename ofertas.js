// ===== 1. TUS DATOS =====
const CONFIG = {
  tag: "ofertasymasal-20", // Tu ID de Amazon Afiliados
  telegram: "https://t.me/Ofertasymasall",
  tiktok: "https://www.tiktok.com/@ofertasymasall",
  instagram: "https://www.instagram.com/ofertasymasall/"
};

// ===== 2. TUS OFERTAS =====
// Los enlaces /dp/ abren el producto. Los enlaces /s?k= abren una búsqueda: se usan
// cuando hay varios tamaños, colores o juegos para elegir.
// Para agregar otro, copia una línea completa y cambia sus datos.
// Si pones una rebaja, escribe la fecha en un comentario y quítala cuando pase.
// No escribas precios: cambian a cada rato y Amazon restringe mostrarlos a mano.
const OFERTAS = [
  { titulo: "Olla de cocción lenta Crock-Pot, 7 cuartos", categoria: "Cocina", icono: "🍲", nota: "Para frijoles, birria y guisos; la olla interior va al lavavajillas.", enlace: "https://www.amazon.com/dp/B003OAJGJO" },
  { titulo: "Freidora de aire Ninja Foodi de 2 canastas", categoria: "Electrodomésticos", icono: "🍟", nota: "Cocina dos cosas a la vez, una en cada canasta de 4 cuartos.", enlace: "https://www.amazon.com/dp/B089TQWJKK" },
  { titulo: "Sartén de hierro Lodge USA Icons, 10.25 pulgadas", categoria: "Cocina", icono: "🍳", nota: "De hierro fundido y ya curada. Edición limitada.", enlace: "https://www.amazon.com/dp/B0GK2R5QGQ" },
  { titulo: "Sartén antiadherente Rachael Ray Cook + Create", categoria: "Cocina", icono: "🍳", nota: "De 10 pulgadas. No sirve para inducción.", enlace: "https://www.amazon.com/dp/B09Y65FZHY" },
  { titulo: "Cafetera programable Ninja, 12 tazas", categoria: "Café", icono: "☕", nota: "Déjala lista en la noche y despierta con café.", enlace: "https://www.amazon.com/dp/B07S98411N" },
  { titulo: "Hervidor eléctrico de vidrio COSORI", categoria: "Electrodomésticos", icono: "🫖", nota: "Para té, café y sopas instantáneas.", enlace: "https://www.amazon.com/dp/B08PP48979" },
  { titulo: "Batidora KitchenAid Artisan, 5 cuartos", categoria: "Electrodomésticos", icono: "🍰", nota: "Para masas y pasteles. Es una compra grande: compara colores.", enlace: "https://www.amazon.com/dp/B07QHQ8CD3" },
  { titulo: "Termómetro de cocina Taylor TruTemp", categoria: "Cocina", icono: "🌡️", nota: "Para saber si la carne ya está cocida por dentro.", enlace: "https://www.amazon.com/s?k=Taylor+TruTemp+digital+instant+read+thermometer+folding" },
  { titulo: "Tazón para ensalada S'well, 64 onzas", categoria: "Organización", icono: "🥗", nota: "De acero, con bandeja y envase para el aderezo.", enlace: "https://www.amazon.com/s?k=S%27well+64+oz+stainless+steel+salad+bowl+kit" },
  { titulo: "Botella térmica HydroJug Sport, 40 onzas", categoria: "Organización", icono: "🥤", nota: "De acero, con popote y asa.", enlace: "https://www.amazon.com/s?k=HydroJug+Sport+40+oz+stainless+steel+water+bottle" },
  { titulo: "Prensa para tortillas Victoria, 8 pulgadas", categoria: "Cocina", icono: "🫓", nota: "De hierro fundido, para tortillas de maíz parejas. Es pesada.", enlace: "https://www.amazon.com/dp/B00HWEIKZO" },
  { titulo: "Prensa para tortillas Vivicreate, 7.5 pulgadas", categoria: "Cocina", icono: "🫓", nota: "De hierro fundido, con patas de goma para que no resbale.", enlace: "https://www.amazon.com/dp/B0B5W463ZQ" },
  { titulo: "Olla eléctrica Instant Pot Duo 7 en 1, 6 cuartos", categoria: "Cocina", icono: "🍲", nota: "Para frijoles, caldos y carnes en menos tiempo.", enlace: "https://www.amazon.com/dp/B00FLYWNYQ" },
  { titulo: "Caldero de aluminio IMUSA, 3.7 cuartos", categoria: "Cocina", icono: "🍚", nota: "Tamaño mediano para arroz y guisos. El aluminio se oscurece con el uso.", enlace: "https://www.amazon.com/dp/B00164SIEO" },
  { titulo: "Molcajete de granito IMUSA, 8 pulgadas", categoria: "Cocina", icono: "🥑", nota: "Para salsas y guacamole. Es de granito, no de piedra volcánica.", enlace: "https://www.amazon.com/dp/B007YUNQ6E" },
  { titulo: "Cafetera Bialetti Moka Express", categoria: "Café", icono: "☕", nota: "Café fuerte en la estufa. Elige el tamaño según las tazas; no es para inducción.", enlace: "https://www.amazon.com/s?k=Bialetti+Moka+Express" },
  { titulo: "Freidora de aire COSORI TurboBlaze, 6 cuartos", categoria: "Electrodomésticos", icono: "🍟", nota: "Revisa la capacidad según cuántos son en casa.", enlace: "https://www.amazon.com/dp/B0C33CHG99" },
  { titulo: "Licuadora Chefman Obliterator", categoria: "Electrodomésticos", icono: "🥤", nota: "Opción económica para salsas y batidos. La cuchilla se quita para lavarla.", enlace: "https://www.amazon.com/s?k=Chefman+Obliterator+blender" },
  { titulo: "Recipientes Rubbermaid Brilliance", categoria: "Organización", icono: "🥡", nota: "Para guardar sobras y llevar el almuerzo. Hay varios juegos.", enlace: "https://www.amazon.com/s?k=Rubbermaid+Brilliance+food+storage+containers" },
  { titulo: "Envases herméticos Vtopmart, 24 piezas", categoria: "Organización", icono: "🫙", nota: "Para arroz, frijoles y harina. Mide tu despensa antes de comprar.", enlace: "https://www.amazon.com/dp/B08ZK5WDWN" }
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
