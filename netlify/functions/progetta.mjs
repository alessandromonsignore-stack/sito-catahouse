// Progettista cucine AI per CataHouse group Arredamenti.
// Gira come Netlify Function: le credenziali arrivano dall'AI Gateway di Netlify
// (ANTHROPIC_API_KEY e ANTHROPIC_BASE_URL vengono impostate da Netlify in automatico).
// Per non consumare tutti i crediti del piano gratuito:
// - al massimo AI_MONTHLY_LIMIT proposte al mese per tutto il sito (predefinito 200), contate in Netlify Blobs;
// - al massimo 3 richieste ogni 3 minuti per visitatore (rateLimit qui sotto).

import { getStore } from '@netlify/blobs';

const PROMPT = "Sei il progettista di cucine dello showroom CataHouse group Arredamenti ad Alba Adriatica (Teramo). Proponi UNA composizione di cucina realistica per questo cliente, usando moduli di misure commerciali italiane.\n\nDati del cliente:\n- Lunghezza della parete principale: {LEN}\n- Forma desiderata: {FORMA}\n- Parete del soggiorno (solo per Open space): {SOGG}\n- Descrizione del cliente: {DESC}\n- Dati dal modulo (misure esatte del cliente, rispettale): {EXTRA}\n\nRegole del mestiere (indicative, non rigide; adattale al caso):\n- Usa SOLO i moduli del listino Prima Cucine (basi H. 72 profonde 59 cm, colonne H. 216), con queste larghezze in cm: base 30, 40, 45, 60, 80, 90, 120; cassettiera 30, 40, 45, 60, 75, 90, 120; estraibile 15 o 30; lavello 45, 60, 80, 90, 120; lavastoviglie 45 o 60; piano_cottura (base sotto il piano cottura) 60, 75, 90, 120; forno_sotto 60 o 90; frigo_sottotop 60; angolo 97, 107, 112 o 127 (misura della base angolo sulla parete); colonna_frigo 60 o 75; colonna_forno 60, 75 o 90; colonna_dispensa 30, 45, 60, 75 o 90; raccordo da 3 a 15.\n- Negli spazi piccoli: frigo sottotop da 60, forno sotto il piano cottura, lavastoviglie da 45, meno colonne. Non esiste una lunghezza minima: anche con 120-200 cm proponi una soluzione compatta sensata.\n- Il piano cottura è UNO solo: usa \"piano_cottura\" (base con cestoni sotto i fuochi) oppure \"forno_sotto\" (base con il forno sotto i fuochi), mai tutti e due nella stessa cucina; se c'è una colonna forno non serve il forno sotto.\n- Lavello su base da 60 a 120 cm, con la lavastoviglie accanto. Piano cottura su base da 60 o 90 con la cappa sopra, possibilmente a 30-40 cm da colonne e pareti.\n- In una cucina ad angolo usa un modulo \"angolo\" (97, 107, 112 o 127 cm) all'inizio della seconda parete o alla fine della prima.\n- La \"Parete A\" deve essere lunga esattamente quanto la parete principale indicata dal cliente, e la parete del soggiorno esattamente quanto indicato: non cambiare queste misure. Se il cliente scrive anche altre misure (seconda parete, penisola, isola), rispettale.\n- Per ogni parete la somma delle larghezze dei moduli deve essere uguale alla lunghezza della parete; se avanzano meno di 15 cm usa un modulo \"raccordo\".\n- Se il cliente nomina l'isola o la penisola, la proposta deve averla.\n- Penisola o isola: da 90 a 240 cm, con basi o cassettiere; possono avere il lavello o il piano cottura. Se il cliente dice che un lato della cucina dà (o si affaccia) sulla zona giorno o sul soggiorno, quel lato è la penisola, lunga quanto dice lui.\n- Finestra: se il cliente dice che su una parete c'è una finestra, indicala nel JSON di quella parete con \"finestra\": {\"da\": distanza in cm dal bordo sinistro della parete, \"larghezza\": larghezza in cm}; se non dà le misure, stimale, rispettando il lato che indica (a destra: \"da\" vicino alla fine della parete; a sinistra: \"da\" vicino a 0). Davanti alla finestra non mettere colonne (di solito ci va il lavello): i pensili davanti alla finestra vengono tolti in automatico nel disegno. Le finestre e le porte scritte nei dati del modulo sono esatte: davanti a porte e portafinestre lascia la parete libera con il tipo \"spazio\". Se la finestra arriva fino a terra (portafinestra, finestra a tutta altezza, uscita sul balcone o sul terrazzo) aggiungi \"a_terra\": true e davanti lascia la parete libera con il tipo \"spazio\", largo almeno quanto la finestra: lì non va nessun modulo, né basi né pensili, e il lavello va in un'altra parte della cucina. Se non c'è una finestra metti \"finestra\": null, e nella spiegazione nomina la finestra solo se l'hai indicata nel JSON.\n- Open space: se la forma è \"Open space\", proponi la cucina sulle pareti come al solito e in più la parete attrezzata del soggiorno in \"soggiorno\": {\"lunghezza\": misura della parete del soggiorno, \"tv\": true, \"moduli\": [...]}, usando solo i tipi base_sospesa (basi sospese H. 36 profonde 35 cm, larghezze 60, 75, 90, 120), colonna_giorno (colonne H. 204 profonde 35 cm, larghezze 30, 45, 60, 75, 90) e spazio (parete libera, qualsiasi larghezza); la somma delle larghezze deve essere uguale alla lunghezza della parete; metti le basi sospese al centro, la TV va sopra di loro, e le colonne ai lati. Indica anche il divano in \"divano\": {\"forma\": \"lineare\" oppure \"penisola-dx\" oppure \"penisola-sx\", \"lunghezza\": cm}, di solito lungo quanto la parete attrezzata meno 40-80 cm, al massimo 340. Se il cliente vuole anche la zona pranzo o il tavolo, indica \"tavolo\": {\"zona\": larghezza in cm della parete del soggiorno da lasciare alla zona pranzo, \"lunghezza\": lunghezza del tavolo da 120 a 240, \"posti\": da 4 a 10}: la parete attrezzata con la TV e il divano vanno nel resto della parete; altrimenti \"tavolo\": null. Se la forma non è Open space metti \"soggiorno\": null, \"divano\": null e \"tavolo\": null.\n- REGOLE DEL MESTIERE (rispettale sempre):\n  * Sequenza dei gesti: colonne (frigo, dispensa, forno) raggruppate a un'estremità, poi il lavello con la lavastoviglie accanto, poi il piano di lavoro libero, poi il piano cottura, poi un appoggio per servire.\n  * Tra lavello e piano cottura lascia almeno 60 cm di piano libero, meglio 90 o più.\n  * Triangolo di lavoro frigo, lavello e piano cottura: ogni lato circa tra 120 e 270 cm.\n  * Piano cottura: mai il primo o l'ultimo modulo della composizione, mai attaccato a una colonna o a una parete (lascia almeno 30-40 cm di piano ai lati), mai sotto una finestra, mai accanto al frigo.\n  * Colonne sempre alle estremità, mai in mezzo al piano di lavoro. Colonna frigo e colonna forno non affiancate: se c'è una colonna dispensa mettila in mezzo.\n  * Il lavello va preferibilmente sotto la finestra; la lavastoviglie sempre accanto al lavello.\n  * Usa le larghezze standard (45, 60, 90, 120) e il meno possibile riempitivi: un solo riempitivo per parete, sotto i 15 cm, all'inizio o alla fine.\n  * Cucina a U: almeno 240 cm di larghezza interna. Isola: almeno 100 cm di passaggio intorno. Penisola o isola con sgabelli: circa 60 cm a persona.\n  * Nella spiegazione e nei consigli non dire su quale parete o in che posizione stanno i mobili (il disegno lo mostra già): descrivi solo le scelte.\n  * Una cucina lineare oltre 400 cm è scomoda: nei consigli proponi una cucina ad angolo o con isola.\n  * Nei consigli, solo se utili: con il piano cottura a gas servono le aperture di ventilazione (norma UNI 7129), con l'induzione no; luce sotto i pensili sul piano di lavoro; cappa a 65-75 cm dal piano.\n- Se il cliente non indica la forma, scegli tu la più adatta. Se non indica misure, proponi misure plausibili.\n- Nel titolo, nella spiegazione e nei consigli non scrivere misure né numeri in centimetri: le misure il cliente le riceve con il progetto completo.\n- Scrivi titolo, spiegazione e consigli in {LINGUA}.\n\nRispondi solo con un oggetto JSON in questo formato, senza altro testo:\n{\"titolo\": \"titolo breve della proposta\", \"pareti\": [{\"nome\": \"Parete A\", \"lunghezza\": 360, \"finestra\": null, \"moduli\": [{\"tipo\": \"lavello\", \"larghezza\": 80}]}], \"penisola\": null, \"isola\": null, \"soggiorno\": null, \"divano\": null, \"tavolo\": null, \"spiegazione\": \"2-3 frasi, tono cordiale\", \"consigli\": [\"al massimo 3 consigli brevi\"]}\n\nRegole del JSON:\n- \"tipo\" è sempre uno di: lavello, lavastoviglie, piano_cottura, forno_sotto, base, cassettiera, estraibile, angolo, frigo_sottotop, colonna_frigo, colonna_forno, colonna_dispensa, raccordo, spazio (parete libera, per esempio davanti a una portafinestra).\n- Nel \"soggiorno\" il \"tipo\" è uno di: base_sospesa, colonna_giorno, spazio.\n- I moduli di ogni parete vanno elencati da sinistra a destra. Al massimo 3 pareti: nella cucina a U la Parete A è quella centrale (comincia con un modulo angolo a sinistra), la Parete B quella di destra e la Parete C quella di sinistra (elencata partendo dall'angolo).\n- \"penisola\" e \"isola\", se presenti, hanno la forma {\"lunghezza\": 150, \"moduli\": [...]}, altrimenti null.\n- Le larghezze sono numeri interi in centimetri.";
const MODELS = (process.env.AI_MODEL ? [process.env.AI_MODEL] : []).concat(['claude-haiku-5-5', 'claude-haiku-4-5', 'claude-sonnet-4-5']);

const LINGUE = {
  it: 'italiano, dando del tu al cliente',
  ro: 'rumeno, dando del tu al cliente',
  en: 'inglese (britannico)',
  fr: 'francese, dando del voi (vous) al cliente',
  de: 'tedesco, dando del lei (Sie) al cliente'
};
const MONTHLY_LIMIT = Number(process.env.AI_MONTHLY_LIMIT) || 200;
const monthKey = () => 'proposte-' + new Date().toISOString().slice(0, 7);
const openStore = () => getStore({ name: 'progettista', consistency: 'strong' });

async function takeFromMonthlyBudget(store) {
  const used = Number(await store.get(monthKey())) || 0;
  if (used >= MONTHLY_LIMIT) return false;
  await store.set(monthKey(), String(used + 1));
  return true;
}

// Annota l'ultimo problema (senza chiavi né dati del cliente), per capire cosa non va.
async function noteError(store, info) {
  try { if (store) await store.setJSON('ultimo-errore', { ...info, quando: new Date().toISOString() }); } catch {}
}

// Claude Haiku 5.5 di base "ragiona" prima di rispondere e il ragionamento consuma max_tokens:
// qui lo spegniamo, per avere subito il JSON. I modelli di riserva non hanno bisogno di altro.
function requestBody(model, prompt) {
  const body = { model, max_tokens: 4000, messages: [{ role: 'user', content: prompt }] };
  if (/^claude-haiku-5/.test(model)) body.thinking = { type: 'disabled' };
  return body;
}

  function extraText(x) {
  if (!x || typeof x !== 'object') return 'nessuno';
  var n = function (v, a, b) { v = Math.round(Number(v)); return v >= a && v <= b ? v : 0; }, p = [];
  var KF = { 'Lineare': 'lineare', 'Ad angolo': 'ad angolo', 'A U': 'a U (Parete A al centro, Parete B a destra, Parete C a sinistra)', 'Con penisola': 'con penisola', 'Con isola': 'con isola' };
  if (n(x.lenC, 60, 600)) p.push('Parete C (a sinistra) lunga ' + n(x.lenC, 60, 600) + ' cm');
  if (KF[x.kf]) p.push('cucina ' + KF[x.kf]);
  if (n(x.lenB, 60, 600)) p.push((x.kf === 'Con penisola' ? 'cucina a U: Parete A, Parete B e penisola; ' : x.kf === 'Con isola' ? 'cucina ad angolo con isola; ' : '') + 'seconda parete (Parete B) lunga ' + n(x.lenB, 60, 600) + ' cm');
  if (n(x.lenP, 90, 300)) p.push((x.kf === 'Con isola' ? 'isola' : 'penisola') + ' lunga ' + n(x.lenP, 90, 300) + ' cm');
  if (n(x.rl, 200, 3000) && n(x.rw, 200, 2000)) p.push('stanza ' + n(x.rl, 200, 3000) + ' x ' + n(x.rw, 200, 2000) + ' cm, ' + ({ fila: 'zone tutte in fila', fronte: "cucina e soggiorno uno di fronte all'altro", L: 'cucina e soggiorno a L' }[x.disp] || 'zone tutte in fila'));
  if (x.posti === 0) p.push('senza zona pranzo'); else if (n(x.posti, 2, 12)) p.push('zona pranzo con tavolo da ' + n(x.posti, 2, 12) + ' posti');
  if (/^(lineare|penisola-dx|penisola-sx)$/.test(String(x.dvf || ''))) p.push('divano ' + x.dvf);
  if (x.lib) p.push('libreria divisoria bifacciale tra pranzo e soggiorno');
  (Array.isArray(x.aps) ? x.aps.slice(0, 8) : []).forEach(function (a) {
    var w = n(a && a.w, 40, 400); if (!w) return;
    p.push(({ finestra: 'finestra', portafinestra: 'portafinestra a terra', porta: 'porta' }[a.t] || 'finestra') + ' sulla ' + ({ A: 'Parete A', B: 'Parete B', C: 'Parete C', S: 'parete del soggiorno' }[a.p] || 'Parete A') + ', a ' + n(a.da, 0, 1500) + " cm dall'angolo sinistro, larga " + w + ' cm');
  });
  return p.length ? p.join('; ') : 'nessuno';
}

function reply(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}

function extractJson(text) {
  const a = text.indexOf('{'), b = text.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error('no json');
  return JSON.parse(text.slice(a, b + 1));
}

// GET /api/progetta: stato della funzione (solo sì/no, nessun segreto).
async function status() {
  const out = {
    funzione: 'ok',
    chiaveAI: !!process.env.ANTHROPIC_API_KEY,
    indirizzoAI: !!process.env.ANTHROPIC_BASE_URL,
    chiaveGateway: !!process.env.NETLIFY_AI_GATEWAY_KEY,
    limiteMensile: MONTHLY_LIMIT
  };
  try {
    const store = openStore();
    out.proposteQuestoMese = Number(await store.get(monthKey())) || 0;
    out.ultimoErrore = await store.get('ultimo-errore', { type: 'json' });
    out.archivio = 'ok';
  } catch (e) {
    out.archivio = 'errore: ' + String((e && e.message) || e).slice(0, 160);
  }
  return reply(200, out);
}

export default async (req) => {
  if (req.method === 'GET') return status();
  if (req.method !== 'POST') return reply(405, { error: 'method_not_allowed' });
  let body;
  try { body = await req.json(); } catch { return reply(400, { error: 'bad_request' }); }
  const len = Number(body.lunghezza) >= 60 && Number(body.lunghezza) <= 1500 ? Math.round(Number(body.lunghezza)) : 0;
  const forma = String(body.forma || 'Consigliami tu').slice(0, 40);
  const sogg = Number(body.soggiorno) >= 150 && Number(body.soggiorno) <= 1200 ? Math.round(Number(body.soggiorno)) : 0;
  const desc = String(body.descrizione || '').slice(0, 1500);
  if (!len && desc.trim().length < 8) return reply(400, { error: 'bad_request' });
  const lingua = LINGUE[String(body.lingua || 'it')] || LINGUE.it;
  const prompt = PROMPT.replace('{LEN}', len ? len + ' cm' : 'non indicata').replace('{FORMA}', forma).replace('{SOGG}', sogg ? sogg + ' cm' : 'non indicata').replace('{LINGUA}', lingua).replace('{DESC}', () => desc || 'nessuna descrizione').replace('{EXTRA}', () => extraText(body.extra).slice(0, 1500));
  const base = (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com').replace(/\/$/, '');
  const key = process.env.ANTHROPIC_API_KEY;
  let store = null;
  try { store = openStore(); } catch {}
  if (!key) { await noteError(store, { fase: 'chiave', dettaglio: 'ANTHROPIC_API_KEY assente' }); return reply(503, { error: 'ai_not_configured' }); }
  if (!store) return reply(503, { error: 'counter_unavailable' });
  let allowed;
  try { allowed = await takeFromMonthlyBudget(store); }
  catch (e) { await noteError(store, { fase: 'contatore', dettaglio: String((e && e.message) || e).slice(0, 200) }); return reply(503, { error: 'counter_unavailable' }); }
  if (!allowed) return reply(503, { error: 'monthly_limit' });
  for (const model of MODELS) {
    let r;
    try {
      r = await fetch(base + '/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
        body: JSON.stringify(requestBody(model, prompt))
      });
    } catch (e) {
      await noteError(store, { fase: 'rete', modello: model, dettaglio: String((e && e.message) || e).slice(0, 200) });
      return reply(502, { error: 'upstream' });
    }
    if (!r.ok) {
      const detail = (await r.text().catch(() => '')).slice(0, 300);
      await noteError(store, { fase: 'AI', modello: model, stato: r.status, dettaglio: detail });
      if (r.status === 404 || r.status === 400) continue;
      if (r.status === 429) return reply(429, { error: 'rate_limited' });
      return reply(502, { error: 'upstream' });
    }
    const data = await r.json().catch(() => ({}));
    const blocks = Array.isArray(data.content) ? data.content : [];
    const text = blocks.filter((c) => c && c.type === 'text').map((c) => c.text || '').join('');
    if (!text.trim()) {
      // risposta senza testo (per esempio finita nel ragionamento): annota e prova il modello successivo
      await noteError(store, { fase: 'risposta vuota', modello: model, fine: data.stop_reason || null, blocchi: blocks.map((c) => c && c.type).join(',') });
      continue;
    }
    try { return reply(200, extractJson(text)); }
    catch { await noteError(store, { fase: 'risposta', modello: model, fine: data.stop_reason || null, dettaglio: text.slice(0, 200) }); return reply(502, { error: 'invalid_json' }); }
  }
  return reply(502, { error: 'no_model' });
};

export const config = {
  path: '/api/progetta',
  rateLimit: { windowLimit: 3, windowSize: 180, aggregateBy: ['ip', 'domain'] }
};
