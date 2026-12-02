import type { PiloteGuide } from '../types';
import { DIMMABLE_ASINS as A, ILLUSTRATION, MARKETS_DIMMER, MARKETS_E27, MARKETS_GU10 } from './products';

const PROSE = `
<h2 id="what-dimmable-means">What “dimmable” actually means</h2>
<p>A dimmer does not lower the voltage like a tap: it <strong>chops</strong> the mains waveform on every cycle, so the bulb receives shorter or longer slices of current. An incandescent bulb did not care — its filament simply ran cooler. An LED bulb is powered by a small electronic circuit hidden in its base, the <strong>driver</strong>.</p>
<p>In a <strong>dimmable</strong> bulb, the driver can read that chopped current and lower the light smoothly. In a <strong>non-dimmable</strong> bulb it cannot: on a dimmer it flickers, buzzes, cuts out halfway or fails early. On a plain on/off switch, both types behave exactly the same.</p>
<p>For every wiring case and setting, see our <a href="/en/guides/dimmable-led-bulbs/">dimmable LED bulbs and dimmers guide</a>.</p>
<h2 id="how-to-tell">How to tell whether a bulb is dimmable</h2>
<ol>
<li><strong>The box</strong>: look for “dimmable”, often with a dimmer symbol. Non-dimmable bulbs sometimes show the same symbol crossed out.</li>
<li><strong>The product listing</strong>: “dimmable” usually appears in the title. If it appears nowhere, treat the bulb as non-dimmable.</li>
<li><strong>The base or glass</strong> of the bulb already fitted: manufacturers print the reference there, which leads you to the datasheet.</li>
</ol>
<div class="gp1-callout"><strong>Good habit:</strong> on one dimmer circuit, buy every bulb from the same model and brand. Two different drivers on one dimmer rarely behave the same way.</div>
<h2 id="leading-or-trailing">Leading-edge or trailing-edge dimmer</h2>
<ul>
<li><strong>Leading edge</strong> (often called “TRIAC”): the technology of dimmers designed for halogen and incandescent bulbs. With LEDs it more often causes buzzing and low-end flicker.</li>
<li><strong>Trailing edge</strong>: the mode most LED bulb makers recommend in their instructions.</li>
<li><strong>Universal or “all loads” dimmer</strong>: it detects the load or can be set to either mode. The simplest choice when replacing an old dimmer.</li>
</ul>
<p>The dimmer’s and the bulb’s instructions state the expected mode. When they disagree, no dimmable bulb will work perfectly. If the low end still flickers, our <a href="/en/guides/error-code/led-dimmer-low-flicker/">low-end dimmer flicker guide</a> and the <a href="/en/guides/gu10-led-flicker-dimmer-diagnosis/">GU10 flicker diagnosis</a> go step by step.</p>
<h2 id="minimum-load">Work out the minimum and maximum load</h2>
<p>A dimmer works within a power range given in its instructions, often with a specific range for LEDs. An old halogen dimmer usually expects several tens of watts as a minimum, while an LED bulb draws only a few: this is the first cause of flicker.</p>
<p>Add up the <strong>real wattage</strong> of the LEDs — the watts printed on the box, not the “equivalent”. Example with 3.8 W GU10 spots, a common rating for a 50 W-equivalent spot:</p>
<div class="gp1-tablebox"><table><thead><tr><th>Number of 3.8 W GU10 spots</th><th>Total circuit load</th></tr></thead><tbody><tr><td>1</td><td>3.8 W</td></tr><tr><td>3</td><td>11.4 W</td></tr><tr><td>6</td><td>22.8 W</td></tr><tr><td>10</td><td>38 W</td></tr></tbody></table></div>
<p>Compare this total with the LED range in the instructions. Below the minimum, the light trembles or will not dim down; above the maximum, the dimmer runs hot. Adding a bulb to the same circuit or choosing a dimmer with a minimum-level setting often solves it.</p>
<h2 id="without-dimmer">Dimming without a dimmer</h2>
<ul>
<li><strong>Step-dim bulbs</strong> change level when you switch off and on again quickly with your usual switch. Philips calls this SceneSwitch. Handy in a bedroom, with no rewiring.</li>
<li><strong>Smart bulbs</strong> dim in their app, by voice or with a remote. They go on a plain switch, <strong>never behind a dimmer</strong>. To choose, read <a href="/en/articles/smart-bulb-wifi-or-zigbee/">smart bulb: Wi-Fi or Zigbee</a>, then our <a href="/en/best/smart-bulb/">smart bulb comparison</a>.</li>
</ul>
<h2 id="warmglow">WarmGlow: light that gets warmer as it dims</h2>
<p>An incandescent bulb turned more orange when dimmed; a standard LED keeps the same colour and just looks darker. Philips <strong>WarmGlow</strong> bulbs recreate the old effect: their colour moves from about 2,700 K to 2,200 K as you dim. In a living or dining room the result feels cosier. Decorative filament models are covered in <a href="/en/articles/vintage-filament-bulb/">vintage filament bulbs</a>.</p>
<h2 id="replace-dimmer">Replacing an old dimmer: the steps</h2>
<ol>
<li><strong>Switch off the circuit breaker</strong> for the lighting circuit at the fuse box, not just the switch.</li>
<li><strong>Check that no voltage is present</strong> with a voltage tester before touching any wire.</li>
<li><strong>Photograph the existing wiring</strong>, then identify the wires: a 2-wire dimmer works without a neutral wire.</li>
<li><strong>Connect the new dimmer</strong> following its instructions, refit the plate, then restore power.</li>
<li><strong>Set the minimum level</strong> if the dimmer allows it: lower it to the dimmest stable light, with no flicker.</li>
</ol>
<p>Electrical rules differ from country to country: if in doubt about the wires or a two-way circuit, call an electrician.</p>
<h2 id="still-flickering">If the LED still flickers or buzzes</h2>
<ul>
<li>it <strong>flickers</strong>: follow <a href="/en/articles/led-bulb-flickering/">LED bulb flickering</a>;</li>
<li>it <strong>buzzes</strong>: see <a href="/en/articles/led-bulb-buzzing-humming/">LED bulb buzzing or humming</a>;</li>
<li>it <strong>glows faintly</strong> when switched off: see <a href="/en/articles/led-bulb-glowing-when-off/">LED bulb glowing when off</a>.</li>
</ul>
<p>For spotlights, our <a href="/en/best/gu10-led-bulb/">GU10 LED bulb comparison</a> flags the dimmable models, and the <a href="/en/best/e27-led-bulb/">E27 LED bulb comparison</a> does the same for pendants and lamps.</p>
`;

export const DIMMABLE_EN: PiloteGuide = {
  lang: 'en',
  breadcrumb: [
    { label: 'Home', href: '/en/' },
    { label: 'Articles', href: '/en/articles/' },
    { label: 'Dimmable or non-dimmable bulb' },
  ],
  kicker: 'Compare · bulbs and dimmers',
  h1: 'Dimmable or non-dimmable bulb: which one should you buy?',
  lede:
    'Definition: “dimmable” means the bulb works with a dimmer; “non-dimmable” means it does not. If your switch is a plain on/off switch, a non-dimmable bulb is enough. If it is a dimmer, you need a dimmable bulb and an LED-compatible dimmer. Here is how to check in two minutes, the mistakes that make LEDs flicker, and the products we recommend.',
  authorRole: 'Writer specialising in LED lighting and home electrics',
  illustration: {
    ...ILLUSTRATION,
    alt: 'A hand turns the knob of a white wall dimmer; in the living room next door, a clear LED bulb in a pendant lights a wooden table softly.',
    caption: 'A rotary wall dimmer: this is what requires a bulb marked “dimmable”. Illustration: Emmanuel Sauvage (Canva).',
  },
  answer: {
    title: 'The answer in 30 seconds',
    html:
      'Look at your switch. <strong>Plain on/off switch</strong>: a <strong>non-dimmable</strong> bulb is fine. <strong>Dimmer</strong> (knob, rotary control, long press that changes the light level): you need a bulb marked <strong>“dimmable”</strong> <em>and</em> an LED-compatible dimmer. A <strong>smart bulb</strong> dims in its app and never goes behind a dimmer.',
    ctaLabel: 'See the recommended products',
  },
  pointsTitle: 'The 4 things to check before buying',
  pointsIntro: 'These four checks prevent most returns: flicker, buzzing or an LED that will not dim down.',
  points: [
    { icon: 'logo', title: 'The word “dimmable” on the box', text: 'Look for “dimmable” on the packaging and the product listing. A bulb without it is non-dimmable, even if it looks like another one.' },
    { icon: 'dimmer', title: 'The type of dimmer installed', text: 'An old dimmer designed for halogen copes badly with LEDs. Prefer a universal or LED-compatible dimmer. Its instructions say whether it is leading-edge or trailing-edge.' },
    { icon: 'load', title: 'The minimum and maximum load', text: 'A dimmer has a power range. Add up the real wattage of the LEDs on the circuit (not the incandescent equivalent) and check it sits between the minimum and the maximum in the instructions.' },
    { icon: 'need', title: 'What you actually need', text: 'No dimmer? A non-dimmable bulb is enough. Want to dim without rewiring? Step-dim bulbs or smart bulbs dim from an ordinary switch.' },
  ],
  productsTitle: 'Products for a circuit with a dimmer',
  productsIntro:
    'Dimmable Philips bulbs — E27 for pendants and lamps, GU10 for spotlights — and a Legrand “all loads” dimmer to replace an old halogen dimmer. Only products whose Amazon listing exists in your country are shown; features are those stated on the listings.',
  products: [
    {
      id: 'philips-e27-dimmable', asin: A.e27.asin, markets: [...MARKETS_E27],
      name: 'Philips LED E27, 100 W equivalent, dimmable', kicker: 'Philips · dimmable E27 bulb',
      image: A.e27.image, imageWidth: A.e27.w, imageHeight: A.e27.h, imageAlt: 'Philips clear LED E27 bulb, dimmable',
      type: 'Dimmable E27 bulb', specs: 'E27 cap, 100 W equivalent, warm white', use: 'Pendant or living-room lamp on a dimmer',
      forWho: 'A pendant or floor lamp in a living or dining room, controlled by a dimmer, where you want plenty of light when needed and a soft mood in the evening.',
      strengths: 'Classic shape, warm white, light output equivalent to an old 100 W bulb: enough to light a room at full power.',
      toKnow: 'Use it behind an LED-compatible dimmer. Clear glass can be dazzling in an open shade at eye level.',
    },
    {
      id: 'philips-gu10-dimmable', asin: A.gu10.asin, markets: [...MARKETS_GU10],
      name: 'Philips dimmable LED GU10 spotlight, pack of 6', kicker: 'Philips · dimmable GU10 spotlights',
      image: A.gu10.image, imageWidth: A.gu10.w, imageHeight: A.gu10.h, imageAlt: 'Pack of six dimmable Philips LED GU10 spotlights',
      type: 'Dimmable GU10 spotlight', specs: 'GU10 cap, 345 lm, 50 W equivalent, warm white, pack of 6', use: 'Living-room or kitchen downlights on a dimmer',
      forWho: 'A ceiling fitted with GU10 downlights on a dimmer, typically when replacing old halogen spots.',
      strengths: 'Six identical spots in the box for an even look across the ceiling; 345 lumens each, the equivalent of a 50 W halogen.',
      toKnow: 'At 3.8 W per spot, six spots draw about 23 W: check this is above your dimmer’s minimum load. Do not mix brands on one dimmer.',
    },
    {
      id: 'legrand-dooxie-dimmer', asin: A.dimmer.asin, markets: [...MARKETS_DIMMER],
      name: 'Legrand dooxie all-loads dimmer', kicker: 'Legrand · wall dimmer',
      image: A.dimmer.image, imageWidth: A.dimmer.w, imageHeight: A.dimmer.h, imageAlt: 'Legrand dooxie dimmer with round aluminium plate',
      type: 'Wall dimmer', specs: 'All loads, 2-wire (no neutral), plate included', use: 'Replacing an old halogen dimmer',
      forWho: 'An old dimmer that makes dimmable LEDs flicker, or a switch you want to turn into a dimmer in a back box without a neutral wire.',
      strengths: '“All loads” dimmer designed for dimmable LEDs, 2-wire installation (no neutral needed), supplied with its cover plate. It is a continental European fitting: check it suits your back box and local wiring rules.',
      toKnow: 'This is electrical work: switch off the breaker and check that no voltage is present. If in doubt, call an electrician.',
    },
  ],
  noProductsHtml:
    'The bulbs and the dimmer we recommend are made for 230 V European installations, so we do not list them for North American 120 V circuits. Apply the same checks: a bulb marked <strong>dimmable</strong>, a dimmer sold as <strong>LED-compatible</strong>, and a total LED wattage within the dimmer’s range.',
  compareTitle: 'Compare prices and shops',
  compareIntro: 'The table lists each product with the latest price checked on Amazon when available. Prices change often: the price on the listing when you order is the one that counts.',
  proseHtml: PROSE,
  proseToc: [
    { id: 'what-dimmable-means', label: 'What “dimmable” actually means' },
    { id: 'how-to-tell', label: 'How to tell whether a bulb is dimmable' },
    { id: 'leading-or-trailing', label: 'Leading-edge or trailing-edge dimmer' },
    { id: 'minimum-load', label: 'Work out the minimum and maximum load' },
    { id: 'without-dimmer', label: 'Dimming without a dimmer' },
    { id: 'warmglow', label: 'WarmGlow: light that gets warmer as it dims' },
    { id: 'replace-dimmer', label: 'Replacing an old dimmer: the steps' },
    { id: 'still-flickering', label: 'If the LED still flickers or buzzes' },
  ],
  faqTitle: 'FAQ',
  faq: [
    { q: 'Can I use a dimmable bulb without a dimmer?', aHtml: 'Yes. On an ordinary switch a dimmable bulb works normally, always at full brightness. It may cost a little more, so it only makes sense if you plan to fit a dimmer.' },
    { q: 'Can a non-dimmable bulb go on a dimmer turned all the way up?', aHtml: 'No. Even at full setting the dimmer still chops the current: a non-dimmable LED may flicker, buzz and age faster. Replace the bulb with a dimmable one or the dimmer with a plain switch.' },
    { q: 'How do I know whether my switch is a dimmer?', aHtml: 'A dimmer has a knob, a rotary control or a button that raises and lowers the light with a long press. A plain switch has only two positions. If unsure, the reference printed behind the plate leads you to the maker’s instructions.' },
    { q: 'Can a smart bulb go behind a dimmer?', aHtml: 'No. A smart bulb (Philips Hue, WiZ, Tapo…) needs full voltage; dimming happens in the app. Leave the dimmer at maximum or replace it with a plain switch. Our article <a href="/en/articles/smart-bulb-wifi-or-zigbee/">smart bulb: Wi-Fi or Zigbee</a> helps you choose a system.' },
    { q: 'Why does my dimmable LED flicker when I dim it?', aHtml: 'Most often the total LED wattage is below the dimmer’s minimum load, or the dimmer is leading-edge while the bulb expects trailing-edge. Raise the dimmer’s minimum setting if it has one, add a bulb to the circuit or change the dimmer. The full diagnosis is in <a href="/en/articles/led-bulb-flickering/">LED bulb flickering</a>.' },
    { q: 'My LED glows faintly when switched off — is the dimmer to blame?', aHtml: 'Often, yes: a dimmer or an illuminated switch lets a tiny current through, enough to make an LED glow. Solutions are in <a href="/en/articles/led-bulb-glowing-when-off/">LED bulb glowing when off</a>.' },
  ],
  readAlsoTitle: 'Read next',
  readAlso: [
    { title: 'Dimmable LED bulbs and dimmers: the full guide', href: '/en/guides/dimmable-led-bulbs/', image: '/pins/dimmable.png', text: 'Bulb and dimmer compatibility, minimum-level setting, common setups.' },
    { title: 'LED bulb flickering', href: '/en/articles/led-bulb-flickering/', image: '/pins/led-clignote.png', text: 'Step-by-step diagnosis: socket, dimmer, switch or bulb.' },
    { title: 'Best GU10 LED bulbs', href: '/en/best/gu10-led-bulb/', image: '/pins/gu10-gu53.png', text: 'Our GU10 comparison, including dimmable models.' },
  ],
  ui: {
    home: 'Home', crumbAria: 'Breadcrumb', by: 'By', aboutHref: '/en/legal-notice/', updated: 'Updated', minRead: 'min read', toc: 'Contents',
    forWho: 'Who is it for?', strengths: 'Strengths', toKnow: 'Good to know', on: 'on', checked: 'Price checked on',
    seeOffer: 'See the offer on Amazon', seePrice: 'Check the price on Amazon', affiliate: 'Affiliate link',
    colProduct: 'Product', colType: 'Type', colSpecs: 'Stated features', colUse: 'Best for', colPrice: 'Amazon',
    priceNote: 'Amazon prices checked automatically on',
    disclosureHtml: 'Affiliate links: we may earn a commission at no extra cost to you. <a href="/en/affiliate-disclosure/">Our affiliate policy</a>.',
    dateLocale: 'en-US',
  },
};
