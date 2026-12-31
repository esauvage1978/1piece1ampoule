import type { PiloteGuide } from '../types';
import { DIMMABLE_ASINS as A, ILLUSTRATION, MARKETS_DIMMER, MARKETS_E27, MARKETS_GU10 } from './products';

const PROSE = `
<h2 id="que-significa-regulable">Qué significa exactamente «regulable»</h2>
<p>Un regulador no baja la tensión como un grifo: <strong>recorta</strong> la onda de la corriente en cada semiciclo, de modo que la bombilla recibe trozos de corriente más o menos largos. A una bombilla incandescente le daba igual: su filamento simplemente se calentaba menos. Una bombilla LED, en cambio, se alimenta con un pequeño circuito electrónico oculto en el casquillo: el <strong>driver</strong>.</p>
<p>En una bombilla <strong>regulable</strong>, ese driver sabe leer la corriente recortada y bajar la luz con suavidad. En una bombilla <strong>no regulable</strong> no sabe hacerlo: con un regulador parpadea, zumba, se apaga a mitad de recorrido o se estropea antes de tiempo. Con un interruptor normal de encendido y apagado, ambos tipos se comportan exactamente igual.</p>
<p>Todos los montajes y ajustes están en nuestra <a href="/es/guias/bombillas-led-regulables/">guía de bombillas LED regulables y reguladores</a>.</p>
<h2 id="como-saberlo">Cómo saber si una bombilla es regulable</h2>
<ol>
<li><strong>La caja</strong>: «regulable» o «dimmable», a menudo con un pictograma de regulador. Las no regulables muestran a veces el mismo pictograma tachado.</li>
<li><strong>La ficha del producto</strong>: «regulable» suele aparecer en el título. Si no aparece en ningún sitio, considérela no regulable.</li>
<li><strong>El casquillo o el cristal</strong> de la bombilla ya instalada: ahí figura la referencia, que lleva a la ficha técnica.</li>
</ol>
<div class="gp1-callout"><strong>Buena costumbre:</strong> en un mismo circuito con regulador, compre todas las bombillas del mismo modelo y marca. Dos drivers distintos en un regulador rara vez reaccionan igual.</div>
<h2 id="corte-inicio-o-final">Regulador de corte al inicio o al final de fase</h2>
<ul>
<li><strong>Corte al inicio de fase</strong> («leading edge» o «TRIAC»): la técnica de los reguladores pensados para halógenas e incandescentes. Con LED provoca más a menudo zumbido y parpadeo a baja intensidad.</li>
<li><strong>Corte al final de fase</strong> («trailing edge»): el modo que recomiendan la mayoría de fabricantes de bombillas LED en sus instrucciones.</li>
<li><strong>Regulador universal</strong>: detecta la carga o se ajusta a uno de los dos modos. Es la opción más sencilla para sustituir un regulador antiguo.</li>
</ul>
<p>Las instrucciones del regulador y de la bombilla indican el modo esperado. Si no coinciden, ninguna bombilla regulable funcionará perfectamente. Si los focos GU10 siguen parpadeando, consulte nuestro <a href="/es/guias/parpadeo-gu10-led-regulador-diagnostico/">diagnóstico del parpadeo GU10 LED con regulador</a>.</p>
<h2 id="carga-minima">Calcular la carga mínima y máxima</h2>
<p>Un regulador funciona dentro de un rango de potencia indicado en sus instrucciones, a menudo con un rango específico para LED. Un regulador antiguo de halógenas suele esperar varias decenas de vatios como mínimo, mientras que una bombilla LED consume unos pocos: es la primera causa de parpadeo.</p>
<p>Sume la <strong>potencia real</strong> de los LED –los vatios impresos en la caja, no el «equivalente»–. Ejemplo con los focos GU10 de 3,8 W de nuestra selección:</p>
<div class="gp1-tablebox"><table><thead><tr><th>Número de focos GU10 de 3,8 W</th><th>Carga total del circuito</th></tr></thead><tbody><tr><td>1</td><td>3,8 W</td></tr><tr><td>3</td><td>11,4 W</td></tr><tr><td>6</td><td>22,8 W</td></tr><tr><td>10</td><td>38 W</td></tr></tbody></table></div>
<p>Compare ese total con el rango LED de las instrucciones. Por debajo del mínimo, la luz tiembla o no baja lo suficiente; por encima del máximo, el regulador se calienta. Añadir una bombilla al mismo circuito o elegir un regulador con ajuste del mínimo suele resolverlo.</p>
<h2 id="sin-regulador">Regular la luz sin regulador</h2>
<ul>
<li><strong>Bombillas de regulación por pasos</strong>: cambian de nivel al apagar y encender rápidamente con el interruptor habitual. Philips llama a esta función SceneSwitch. Práctico en un dormitorio, sin tocar el cableado.</li>
<li><strong>Bombillas inteligentes</strong>: se regulan con la app, la voz o un mando. Van en un interruptor normal, <strong>nunca detrás de un regulador</strong>. Para elegir, lea <a href="/es/articulos/bombilla-inteligente-wifi-o-zigbee/">bombilla inteligente: wifi o Zigbee</a> y nuestra <a href="/es/comparativas/smart/">comparativa de bombillas inteligentes</a>.</li>
</ul>
<h2 id="warmglow">WarmGlow: la luz que se vuelve más cálida al bajarla</h2>
<p>Una bombilla incandescente se volvía más anaranjada al regularla; un LED normal conserva el mismo tono y solo parece más oscuro. Las bombillas <strong>WarmGlow</strong> de Philips reproducen el efecto antiguo: su tono pasa de unos 2.700 K a 2.200 K al bajar la intensidad. En un salón o comedor el resultado es más acogedor. Los modelos decorativos de filamento se presentan en <a href="/es/articulos/bombilla-filamento-vintage/">bombilla de filamento vintage</a>.</p>
<h2 id="cambiar-regulador">Sustituir un regulador antiguo: los pasos</h2>
<ol>
<li><strong>Baje el interruptor automático</strong> del circuito de alumbrado en el cuadro eléctrico, no solo el interruptor de pared.</li>
<li><strong>Compruebe la ausencia de tensión</strong> con un comprobador antes de tocar cualquier cable.</li>
<li><strong>Fotografíe el cableado existente</strong> e identifique los cables: un regulador de 2 hilos como el Legrand dooxie de nuestra selección no necesita neutro.</li>
<li><strong>Conecte el nuevo regulador</strong> según sus instrucciones, coloque la placa y vuelva a dar la corriente.</li>
<li><strong>Ajuste el mínimo</strong> si el regulador lo permite: hasta la luz más baja estable, sin parpadeo.</li>
</ol>
<p>Si tiene dudas sobre los cables o sobre un montaje conmutado, recurra a un electricista autorizado.</p>
<h2 id="sigue-parpadeando">Si el LED sigue parpadeando o zumbando</h2>
<p>Incluso una bombilla regulable bien elegida puede dar problemas con un regulador inadecuado. Para focos, siga el <a href="/es/guias/parpadeo-gu10-led-regulador-diagnostico/">diagnóstico de parpadeo GU10</a>; más completo es nuestro artículo <a href="https://1piece1ampoule.fr/articles/ampoule-led-qui-clignote/" hreflang="fr">bombilla LED que parpadea</a> (en francés). Nuestra <a href="/es/comparativas/gu10/">comparativa GU10</a> y la <a href="/es/comparativas/e27/">comparativa E27</a> señalan los modelos regulables.</p>
`;

export const DIMMABLE_ES: PiloteGuide = {
  lang: 'es',
  breadcrumb: [
    { label: 'Inicio', href: '/es/' },
    { label: 'Artículos', href: '/es/articulos/' },
    { label: 'Bombilla regulable o no' },
  ],
  kicker: 'Comparar · bombillas y reguladores',
  h1: 'Bombilla LED regulable o no regulable: ¿cuál elegir?',
  lede:
    '«Regulable» (o «dimmable») significa que la bombilla admite un regulador. Si su interruptor es un simple encendido/apagado, basta con una bombilla no regulable. Si es un regulador, necesita una bombilla regulable y un regulador compatible con LED. Así se comprueba en dos minutos, estos son los errores que hacen parpadear los LED y estos los tres productos que recomendamos.',
  authorRole: 'Redactor especializado en iluminación LED e instalación eléctrica doméstica',
  illustration: {
    ...ILLUSTRATION,
    alt: 'Una mano gira la rueda de un regulador de pared blanco; en el salón contiguo, una bombilla LED transparente en una lámpara colgante ilumina tenuemente una mesa de madera.',
    caption: 'Un regulador de pared giratorio: es lo que exige una bombilla marcada «regulable». Ilustración: Emmanuel Sauvage (Canva).',
  },
  answer: {
    title: 'La respuesta en 30 segundos',
    html:
      'Mire su interruptor. <strong>Interruptor simple</strong>: una bombilla <strong>no regulable</strong> es suficiente. <strong>Regulador</strong> (rueda, mando giratorio, pulsación larga que cambia la luz): necesita una bombilla marcada <strong>«regulable»</strong> <em>y</em> un regulador compatible con LED. Una <strong>bombilla inteligente</strong> se regula en su app y nunca va detrás de un regulador.',
    ctaLabel: 'Ver los tres productos',
  },
  pointsTitle: 'Los 4 puntos que conviene comprobar antes de comprar',
  pointsIntro: 'Estas cuatro comprobaciones evitan la mayoría de devoluciones: parpadeo, zumbido o un LED que no baja.',
  points: [
    { icon: 'logo', title: 'La palabra «regulable» en la caja', text: 'Busque «regulable» o «dimmable» en el embalaje y en la ficha del producto. Una bombilla sin esa mención no es regulable, aunque se parezca a otra.' },
    { icon: 'dimmer', title: 'El tipo de regulador instalado', text: 'Un regulador antiguo pensado para halógenas se lleva mal con los LED. Mejor uno universal o compatible con LED. Sus instrucciones indican si corta al inicio o al final de fase.' },
    { icon: 'load', title: 'La carga mínima y máxima', text: 'Un regulador tiene un rango de potencia. Sume la potencia real de los LED del circuito (no el equivalente incandescente) y compruebe que queda entre el mínimo y el máximo de las instrucciones.' },
    { icon: 'need', title: 'Lo que realmente necesita', text: '¿Sin regulador? Basta una no regulable. ¿Quiere regular sin tocar el cableado? Las bombillas por pasos o las inteligentes regulan la luz con un interruptor normal.' },
  ],
  productsTitle: 'Tres productos para un circuito con regulador',
  productsIntro:
    'Dos bombillas regulables Philips –E27 para colgantes y lámparas, GU10 para focos– y un regulador universal Legrand para sustituir un regulador antiguo de halógenas. Las características son las de las fichas de Amazon.',
  products: [
    {
      id: 'philips-e27-regulable', asin: A.e27.asin, markets: [...MARKETS_E27],
      name: 'Philips LED E27, equivalente a 100 W, regulable', kicker: 'Philips · bombilla E27 regulable',
      image: A.e27.image, imageWidth: A.e27.w, imageHeight: A.e27.h, imageAlt: 'Bombilla LED Philips E27 transparente, regulable',
      type: 'Bombilla E27 regulable', specs: 'Casquillo E27, equivalente a 100 W, luz blanca cálida, transparente', use: 'Lámpara colgante o de salón con regulador',
      forWho: 'Una lámpara colgante o de pie en el salón o el comedor, con regulador, cuando se quiere mucha luz si hace falta y un ambiente tenue por la noche.',
      strengths: 'Forma clásica, luz blanca cálida, flujo equivalente a una antigua bombilla de 100 W: suficiente para iluminar una estancia a plena potencia.',
      toKnow: 'Úsela con un regulador compatible con LED. Una bombilla transparente puede deslumbrar en una pantalla abierta a la altura de los ojos.',
    },
    {
      id: 'philips-gu10-regulable', asin: A.gu10.asin, markets: [...MARKETS_GU10],
      name: 'Philips foco LED GU10 regulable, pack de 6', kicker: 'Philips · focos GU10 regulables',
      image: A.gu10.image, imageWidth: A.gu10.w, imageHeight: A.gu10.h, imageAlt: 'Pack de seis focos LED Philips GU10 regulables',
      type: 'Foco GU10 regulable', specs: 'Casquillo GU10, 345 lm, equivalente a 50 W, luz blanca cálida, pack de 6', use: 'Focos empotrados de salón o cocina con regulador',
      forWho: 'Un techo con focos empotrados GU10 conectados a un regulador, típicamente al sustituir halógenos antiguos.',
      strengths: 'Seis focos idénticos en la caja para un resultado uniforme por el techo completo; 345 lúmenes cada uno, tanto como un foco halógeno de 50 W.',
      toKnow: 'Con 3,8 W por foco, seis focos consumen unos 23 W: compruebe que está por encima de la carga mínima de su regulador. No mezcle marcas en un mismo regulador.',
    },
    {
      id: 'legrand-dooxie-regulador', asin: A.dimmer.asin, markets: [...MARKETS_DIMMER],
      name: 'Legrand dooxie, regulador universal', kicker: 'Legrand · regulador de pared',
      image: A.dimmer.image, imageWidth: A.dimmer.w, imageHeight: A.dimmer.h, imageAlt: 'Regulador Legrand dooxie con placa redonda de aluminio',
      type: 'Regulador de pared', specs: 'Para todas las cargas, 2 hilos (sin neutro), con placa', use: 'Sustituir un regulador antiguo de halógenas',
      forWho: 'Un regulador antiguo con el que parpadean LED regulables, o un interruptor que se quiere convertir en regulador en una caja sin neutro.',
      strengths: 'Regulador universal pensado para LED regulables, montaje a 2 hilos (no necesita neutro), con placa de acabado. Es un producto de la gama francesa: compruebe que encaja en su caja de mecanismo.',
      toKnow: 'Es un trabajo eléctrico: baje el automático y compruebe la ausencia de tensión. En caso de duda, llame a un electricista.',
    },
  ],
  compareTitle: 'Comparar precios y tiendas',
  compareIntro: 'La tabla recoge cada producto con el último precio registrado en Amazon.es. Los precios cambian a menudo: el que cuenta es el de la ficha en el momento del pedido.',
  proseHtml: PROSE,
  proseToc: [
    { id: 'que-significa-regulable', label: 'Qué significa exactamente «regulable»' },
    { id: 'como-saberlo', label: 'Cómo saber si una bombilla es regulable' },
    { id: 'corte-inicio-o-final', label: 'Corte al inicio o al final de fase' },
    { id: 'carga-minima', label: 'Calcular la carga mínima y máxima' },
    { id: 'sin-regulador', label: 'Regular la luz sin regulador' },
    { id: 'warmglow', label: 'WarmGlow: luz más cálida al bajarla' },
    { id: 'cambiar-regulador', label: 'Sustituir un regulador antiguo' },
    { id: 'sigue-parpadeando', label: 'Si el LED sigue parpadeando' },
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    { q: '¿Se puede usar una bombilla regulable sin regulador?', aHtml: 'Sí. Con un interruptor normal funciona sin problema, siempre a plena potencia. Puede costar algo más, así que solo tiene sentido si va a instalar un regulador.' },
    { q: '¿Puede ir una bombilla no regulable en un regulador al máximo?', aHtml: 'No. Incluso al máximo, el regulador sigue recortando la corriente: un LED no regulable puede parpadear, zumbar y envejecer antes. Cambie la bombilla por una regulable o el regulador por un interruptor simple.' },
    { q: '¿Cómo sé si mi interruptor es un regulador?', aHtml: 'Un regulador tiene una rueda, un mando giratorio o una tecla que sube y baja la luz con pulsación larga. Un interruptor simple solo tiene dos posiciones. Si duda, la referencia detrás de la placa lleva a las instrucciones del fabricante.' },
    { q: '¿Se puede poner una bombilla inteligente detrás de un regulador?', aHtml: 'No. Una bombilla inteligente (Philips Hue, WiZ, Tapo…) necesita la tensión completa; la regulación se hace en la app. Deje el regulador al máximo o sustitúyalo por un interruptor simple. Nuestro artículo <a href="/es/articulos/bombilla-inteligente-wifi-o-zigbee/">bombilla inteligente: wifi o Zigbee</a> ayuda a elegir.' },
    { q: '¿Por qué parpadea mi LED regulable al bajarlo?', aHtml: 'Casi siempre la potencia total de los LED está por debajo de la carga mínima del regulador, o el regulador corta al inicio de fase cuando la bombilla espera corte al final. Suba el mínimo si se puede ajustar, añada una bombilla o cambie el regulador. Para focos: <a href="/es/guias/parpadeo-gu10-led-regulador-diagnostico/">diagnóstico del parpadeo GU10</a>.' },
  ],
  readAlsoTitle: 'Lea también',
  readAlso: [
    { title: 'Bombillas LED regulables y reguladores: la guía', href: '/es/guias/bombillas-led-regulables/', image: '/pins/dimmable.png', text: 'Compatibilidad bombilla y regulador, ajuste del mínimo, montajes habituales.' },
    { title: 'Parpadeo GU10 LED con regulador', href: '/es/guias/parpadeo-gu10-led-regulador-diagnostico/', image: '/pins/led-clignote.png', text: 'Diagnóstico paso a paso de los focos que parpadean.' },
    { title: 'Comparativa GU10', href: '/es/comparativas/gu10/', image: '/pins/gu10-gu53.png', text: 'Nuestra comparativa de focos GU10, con modelos regulables.' },
  ],
  ui: {
    home: 'Inicio', crumbAria: 'Ruta de navegación', by: 'Por', aboutHref: '/es/aviso-legal/', updated: 'Actualizado el', minRead: 'min de lectura', toc: 'Índice',
    forWho: '¿Para quién?', strengths: 'Puntos fuertes', toKnow: 'A tener en cuenta', on: 'en', checked: 'Precio registrado el',
    seeOffer: 'Ver la oferta en Amazon', seePrice: 'Ver el precio en Amazon', affiliate: 'Enlace de afiliado',
    colProduct: 'Producto', colType: 'Tipo', colSpecs: 'Características indicadas', colUse: 'Uso recomendado', colPrice: 'Precio Amazon.es',
    priceNote: 'Precios de Amazon.es registrados automáticamente el',
    disclosureHtml: 'Enlaces de afiliado: podemos recibir una comisión sin coste adicional para usted. <a href="/es/afiliacion/">Nuestra política de afiliación</a>.',
    dateLocale: 'es-ES',
  },
};
