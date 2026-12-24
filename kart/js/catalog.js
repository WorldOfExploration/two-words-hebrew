// Everything one can wear or drive. he/tr/en: name; say: recorded word (none: text only); gems: price (0 = hers from the start)
const I = (id, he, tr, en, say, gems = 0) => ({id, he, tr, en, say, gems});
export const START_LOOK = {kart: 'car', paint: '#ff5fa8', paint2: '#ffffff', finish: 'gloss', pat: 'hearts', wheel: 'flower', rim: '#ff5fa8', seat: '#a77bff', trail: 'rainbow', pet: 'cat', horn: 'beep', skin: '#ffd9bd', hair: 'pigtails', hairc: '#8a4b28', eye: '#4a9a5a', hat: 'crown', bow: '#ff5fa8', glasses: 'none', dress: 'party', dressc: '#a77bff', dress2: '#ffffff', dpat: 'stars', wings: 'none', freckles: false, name: ''};

const HEARTS = ['לֵב', 'lev', 'heart', 'heart'], STARS = ['כּוֹכָבִים', 'ko-kha-VIM', 'stars', 'stars'], FLOWERS = ['פְּרָחִים', 'pra-KHIM', 'flowers', 'flowers'], NONE = ['בְּלִי', 'bli', 'none', 'none'], UNI = ['חַד־קֶרֶן', 'khad-KE-ren', 'unicorn', null], CAT = ['חָתוּל', 'kha-TUL', 'cat', 'cat'], RAIN = ['קֶשֶׁת', 'KE-shet', 'rainbow', 'rainbow'], DUCK = ['בַּרְוָז', 'bar-VAZ', 'duck', 'duck'];
const PATS = [I('none', 'חָלָק', 'kha-LAK', 'plain', 'plain'), I('hearts', ...HEARTS), I('stars', ...STARS), I('dots', 'נְקוּדּוֹת', 'ne-ku-DOT', 'dots', 'dots'), I('flowers', ...FLOWERS, 30), I('stripes', 'פַּסִּים', 'pa-SIM', 'stripes', null, 30), I('rainbow', ...RAIN, 60)];

export const ITEMS = {
  hair: [I('pigtails', 'קוּקִיּוֹת', 'ku-ki-YOT', 'pigtails', null), I('ponytail', 'קוּקוּ', 'KU-ku', 'ponytail', null), I('long', 'אָרוֹךְ', 'a-ROKH', 'long', 'long'), I('curly', 'תַּלְתַּלִּים', 'tal-ta-LIM', 'curls', null), I('bob', 'פּוֹנִי', 'PO-ni', 'bangs', null), I('buns', 'פְּקָעוֹת', 'pe-ka-OT', 'buns', null, 30), I('braids', 'צַמּוֹת', 'tza-MOT', 'braids', null, 30), I('short', 'קָצָר', 'ka-TZAR', 'short', 'short')],
  hat: [I('none', ...NONE), I('crown', 'כֶּתֶר', 'KE-ter', 'crown', null), I('bow', 'סֶרֶט', 'SE-ret', 'ribbon', 'ribbon'), I('flowers', ...FLOWERS), I('cat', ...CAT, 40), I('bunny', 'אַרְנָב', 'ar-NAV', 'bunny', 'rabbit', 40), I('hearts', ...HEARTS, 50), I('stars', ...STARS, 50), I('helmet', 'קַסְדָּה', 'kas-DA', 'helmet', null, 40), I('sun', 'כּוֹבַע', 'KO-va', 'sun hat', 'hat', 50), I('strawberry', 'תּוּת', 'TUT', 'strawberry', 'strawberry', 60), I('tiara', 'נֵזֶר', 'NE-zer', 'tiara', null, 70), I('unicorn', ...UNI, 90)],
  glasses: [I('none', ...NONE), I('round', 'עֲגוּלִּים', 'a-gu-LIM', 'round', null), I('hearts', ...HEARTS, 40), I('stars', ...STARS, 40)],
  dress: [I('party', 'מְסִבָּה', 'me-si-BA', 'party', 'd060'), I('jeans', "גִּ'ינְס", 'JINS', 'jeans', 'jeans'), I('tutu', 'טוּטוּ', 'TU-tu', 'tutu', null, 50), I('gown', 'נְסִיכָה', 'ne-si-KHA', 'princess', null, 90)],
  dpat: PATS,
  wings: [I('none', ...NONE), I('bee', 'דְּבוֹרָה', 'dvo-RA', 'bee', 'bee', 50), I('butterfly', 'פַּרְפַּר', 'par-PAR', 'butterfly', 'butterfly', 80), I('angel', 'מַלְאָךְ', 'mal-AKH', 'angel', 'angel', 110)],
  kart: [I('car', 'מְכוֹנִית', 'me-kho-NIT', 'car', 'car'), I('bug', 'חִפּוּשִׁית', 'khi-pu-SHEET', 'beetle', null, 60), I('cat', ...CAT, 90), I('star', 'כּוֹכָב', 'ko-KHAV', 'star', 'star', 90), I('cake', 'עוּגָה', 'u-GA', 'cake', 'cake', 120), I('shell', 'צֶדֶף', 'TZE-def', 'seashell', null, 120), I('uni', ...UNI, 160)],
  finish: [I('gloss', 'מַבְרִיק', 'mav-RIK', 'shiny', null), I('glitter', 'נַצְנַצִּים', 'natz-na-TZIM', 'glitter', null, 50), I('pearl', 'פְּנִינָה', 'pni-NA', 'pearl', null, 70)],
  pat: PATS,
  wheel: [I('classic', 'רָגִיל', 'ra-GIL', 'plain', 'normal'), I('flower', 'פֶּרַח', 'PE-rakh', 'flower', 'flower'), I('star', 'כּוֹכָב', 'ko-KHAV', 'star', 'star', 30), I('heart', 'לֵב', 'lev', 'heart', 'heart', 30), I('candy', 'סוּכָּרִיָּה', 'su-ka-ri-YA', 'candy', null, 50), I('donut', 'סוּפְגָּנִיָּה', 'suf-ga-ni-YA', 'donut', null, 50), I('fruit', 'תַּפּוּז', 'ta-PUZ', 'orange', 'c060', 50)],
  pet: [I('none', ...NONE), I('cat', ...CAT), I('dog', 'כֶּלֶב', 'KE-lev', 'dog', 'dog'), I('bunny', 'אַרְנָב', 'ar-NAV', 'bunny', 'rabbit', 40), I('duck', ...DUCK, 40), I('turtle', 'צָב', 'TZAV', 'turtle', 'turtle', 40), I('frog', 'צְפַרְדֵּעַ', 'tzfar-DE-a', 'frog', 'frog', 50), I('bear', 'דּוֹב', 'DOV', 'bear', 'bear', 50), I('monkey', 'קוֹף', 'KOF', 'monkey', 'monkey', 60), I('fox', 'שׁוּעָל', 'shu-AL', 'fox', 'fox', 60), I('elephant', 'פִּיל', 'PIL', 'elephant', 'elephant', 60), I('penguin', 'פִּינְגְּוִין', 'ping-VIN', 'penguin', null, 70), I('panda', 'פַּנְדָּה', 'PAN-da', 'panda', null, 70), I('lion', 'אַרְיֵה', 'ar-YE', 'lion', 'lion', 80), I('pony', 'סוּס', 'SUS', 'horse', 'horse', 90)],
  trail: [I('rainbow', ...RAIN), I('stars', ...STARS, 30), I('hearts', ...HEARTS, 30), I('flowers', ...FLOWERS, 40), I('bubbles', 'בּוּעוֹת', 'bu-OT', 'bubbles', null, 40), I('notes', 'מוּזִיקָה', 'MU-zi-ka', 'music', 'music', 50), I('snow', 'שֶׁלֶג', 'SHE-leg', 'snow', 'snow', 50), I('butterflies', 'פַּרְפַּר', 'par-PAR', 'butterfly', 'butterfly', 70)],
  horn: [I('beep', 'צוֹפָר', 'tzo-FAR', 'car horn', null), I('bell', 'פַּעֲמוֹן', 'pa-a-MON', 'bell', 'bell', 20), I('duck', ...DUCK, 30), I('cat', ...CAT, 40), I('trumpet', 'חֲצוֹצְרָה', 'kha-tzotz-RA', 'trumpet', null, 40), I('magic', 'קֶסֶם', 'KE-sem', 'magic', null, 60)]
};
// colours: [colour, spoken name]
const NAMES = {pink: 'וָרוֹד', red: 'אָדוֹם', orange: 'כָּתוֹם', yellow: 'צָהוֹב', gold: 'זָהָב', green: 'יָרוֹק', blue: 'כָּחוֹל', purple: 'סָגוֹל', brown: 'חוּם', white: 'לָבָן', black: 'שָׁחוֹר', gray: 'אָפוֹר', silver: 'כֶּסֶף', lightblue: 'תְּכֵלֶת', turquoise: 'טוּרְקִיז'}, COLTR = {pink: 'va-ROD', red: 'a-DOM', orange: 'ka-TOM', yellow: 'tza-HOV', gold: 'za-HAV', green: 'ya-ROK', blue: 'ka-KHOL', purple: 'sa-GOL', brown: 'KHUM', white: 'la-VAN', black: 'sha-KHOR', gray: 'a-FOR', silver: 'KE-sef', lightblue: 'TKHE-let', turquoise: 'tur-KIZ'}, MUTE = {lightblue: 'light blue', turquoise: 'turquoise'};
export const PALETTE = [['#ff5fa8', 'pink'], ['#ffa3cf', 'pink'], ['#f03a4c', 'red'], ['#ff8a2b', 'orange'], ['#ffd52e', 'yellow'], ['#4fce62', 'green'], ['#2fc9b4', 'turquoise'], ['#59c4ff', 'lightblue'], ['#3d78f2', 'blue'], ['#a77bff', 'purple'], ['#7a3fe0', 'purple'], ['#9a6038', 'brown'], ['#ffffff', 'white'], ['#3a3648', 'black']];
export const HAIRS = [['#231d28', 'black'], ['#4a2c1c', 'brown'], ['#8a4b28', 'brown'], ['#e0702f', 'orange'], ['#ffd873', 'yellow'], ['#ff7cb8', 'pink'], ['#a27bff', 'purple'], ['#4fb8ff', 'lightblue'], [['#ff7ac0', '#b57bff', '#6bc7ff'], 'rainbow', 40], [['#ff5c8d', '#ffa63d', '#ffe14d', '#5cd98a', '#4db8ff', '#a77bff'], 'rainbow', 70], [['#ffe28a', '#ff9ac8'], 'rainbow', 40]];
export const SKINS = ['#ffe3cf', '#ffd9bd', '#f3c19c', '#dfa274', '#b97a4e', '#8f5a38', '#6b4129'];
export const EYES = [['#4a9a5a', 'green'], ['#3f9bff', 'blue'], ['#7a4a2a', 'brown'], ['#3a2a2a', 'black'], ['#9a5bff', 'purple'], ['#ff6fae', 'pink']];
export const colorName = k => k === 'rainbow' ? {he: 'קֶשֶׁת', tr: 'KE-shet', en: 'rainbow', say: 'rainbow'} : {he: NAMES[k], tr: COLTR[k], en: MUTE[k] || k, say: MUTE[k] ? null : k};          // light blue is a colour of its own in Hebrew
// three colours for a question in the fashion show: only spoken ones, and never two that some eyes cannot tell apart
const APART = {pink: ['red', 'purple'], red: ['pink', 'orange', 'brown', 'green'], orange: ['yellow', 'red', 'green', 'brown'], yellow: ['orange', 'green'], blue: ['purple'], purple: ['blue', 'pink'], green: ['red', 'orange', 'brown', 'yellow'], brown: ['red', 'green', 'orange']};
export function threeColours(not, r = Math.random) {
  const pick = a => a[Math.floor(r() * a.length)], all = Object.keys(APART).map(n => PALETTE.find(p => p[1] === n)), ok = (x, y) => x !== y && !APART[x[1]].includes(y[1]) && !APART[y[1]].includes(x[1]), a = pick(all.filter(p => p[1] !== not)), two = []; for (const x of all) for (const y of all) if (all.indexOf(x) < all.indexOf(y) && ok(a, x) && ok(a, y) && ok(x, y)) two.push([x, y]);
  return {a, opts: [a, ...pick(two)].map(p => [r(), p]).sort((x, y) => x[0] - y[0]).map(p => p[1])};
}

// the tabs of the dressing room. f: which look value; kind: items | colours; cam: where the camera looks
export const TABS = [
  {id: 'dress', icon: 'dress', he: 'שִׂמְלָה', tr: 'sim-LA', en: 'Dress', say: 'dress', cam: 'girl', rows: [['dress', 'items'], ['dressc', 'col'], ['dress2', 'col'], ['dpat', 'items']]},
  {id: 'hair', icon: 'scissors', he: 'שֵׂעָר', tr: 'se-AR', en: 'Hair', say: 'hair', cam: 'head', rows: [['hair', 'items'], ['hairc', 'hair']]},
  {id: 'hat', icon: 'crown', he: 'כּוֹבַע', tr: 'KO-va', en: 'Hat', say: 'hat', cam: 'head', rows: [['hat', 'items'], ['bow', 'col']]},
  {id: 'face', icon: 'face', he: 'פָּנִים', tr: 'pa-NIM', en: 'Face', say: 'face', cam: 'head', rows: [['skin', 'skin'], ['eye', 'eye'], ['glasses', 'items'], ['freckles', 'dots']]},
  {id: 'wings', icon: 'wing', he: 'כְּנָפַיִם', tr: 'kna-FA-yim', en: 'Wings', say: null, cam: 'back', rows: [['wings', 'items']]},
  {id: 'kart', icon: 'car', he: 'מְכוֹנִית', tr: 'me-kho-NIT', en: 'Car', say: 'car', cam: 'kart', rows: [['name', 'name'], ['kart', 'items'], ['finish', 'items']]},
  {id: 'paint', icon: 'paint', he: 'צֶבַע', tr: 'TZE-va', en: 'Paint', say: 'color', cam: 'kart', rows: [['paint', 'col'], ['paint2', 'col'], ['pat', 'items']]},
  {id: 'wheel', icon: 'wheel', he: 'גַּלְגַּלִּים', tr: 'gal-ga-LIM', en: 'Wheels', say: null, cam: 'kart', rows: [['wheel', 'items'], ['rim', 'col']]},
  {id: 'pet', icon: 'paw', he: 'חַיָּה', tr: 'kha-YA', en: 'Animal', say: 'animal', cam: 'rear', rows: [['pet', 'items']]},
  {id: 'trail', icon: 'trail', he: 'שׁוֹבֶל', tr: 'SHO-vel', en: 'Trail', say: null, cam: 'rear', rows: [['trail', 'items']]},
  {id: 'horn', icon: 'horn', he: 'צוֹפָר', tr: 'tzo-FAR', en: 'Horn', say: null, cam: 'rear', rows: [['horn', 'items']]}
];
export const item = (f, id) => (ITEMS[f] || []).find(i => i.id === id);
export const price = (f, id) => { const i = item(f, id); if (i) return i.gems; if (f === 'hairc') { const h = HAIRS.find(h => JSON.stringify(h[0]) === JSON.stringify(id)); return h && h[2] || 0; } return 0; };
export const ownKey = (f, id) => (f === 'dpat' ? 'pat' : f) + '_' + (Array.isArray(id) ? id.length + id[0].slice(1) : id);
export const has = (own, f, id) => !price(f, id) || !!own[ownKey(f, id)];
export const everything = () => { const out = []; for (const f in ITEMS) if (f !== 'dpat') for (const i of ITEMS[f]) if (i.gems) out.push([f, i.id]); for (const h of HAIRS) if (h[2]) out.push(['hairc', h[0]]); return out; };
