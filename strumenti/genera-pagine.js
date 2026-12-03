#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto (in italiano, mercato Italia).
   Usage:  node strumenti/genera-pagine.js
   Output is real static HTML: right title, description and social
   preview for every product (WhatsApp, Instagram, Facebook…). */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://lanella.art';
const fmt = C.fmt;
const barr = p => p.prezzoPrima > p.prezzo ? `<s class="barrato">${fmt(p.prezzoPrima)}</s>` : '';
// testi cambiati dalla dashboard Centrale (sovrascrivono quelli qui sotto)
const MOD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'testi-modificati.json'), 'utf8')); } catch (e) { return {}; } })();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

const S2 = C.sconti[2], S3 = C.sconti[3];

/* ============================================================
   TESTI DELLE PAGINE (tono Lanella: caldo, tenero, da regalo)
   ============================================================ */
const T = {

  pecora: {
    titolo: 'Pecorella Porta-Gomitolo in Legno — Lanella',
    meta: 'La pecorella in legno che tiene fermo il gomitolo mentre lavori a uncinetto o a maglia: il filo esce dalla bocca, il gomitolo non scappa più. Il regalo di Natale per chi ama l\'uncinetto. Spedizione gratuita in Italia.',
    badge: 'IL REGALO PERFETTO PER CHI FA L\'UNCINETTO 🧶',
    sub: "Metti il gomitolo dentro la pecorella, fai uscire il filo dalla bocca e lavora tranquilla: il gomitolo resta fermo al suo posto, gira dentro le doghe di legno e non rotola più sotto il divano. Sulla schiena ci sono i fori per tenere uncinetti, ferri e forbici sempre a portata di mano.",
    chips: ['🐑 Il gomitolo non scappa più', '🧶 Il filo scorre dalla bocca', '✂️ Fori per uncinetti e forbici', '🎁 Bellissima anche come decorazione'],
    blocchi: [
      ['img/pecora-8.jpg', '', 'Basta inseguire il gomitolo',
       "Il gomitolo che cade, rotola sotto il tavolo e si riempie di pelucchi: chi fa l'uncinetto lo conosce benissimo. Con la pecorella il gomitolo sta fermo e scorre solo il filo."],
      ['img/pecora-4.jpg', '', 'Lavori tranquilla, lei tiene tutto',
       "Appoggiala sul tavolino accanto al divano: il filo esce dalla bocca senza grovigli e gli uncinetti stanno nei fori sulla schiena, pronti quando servono."],
      ['img/pecora-9.jpg', '', 'Il regalo che fa commuovere',
       "Per la mamma, la nonna, l'amica che fa le coperte a uncinetto: è il regalo che si ricordano, perché lo usano davvero ogni sera."],
      ['img/pecora-2.jpg', '', 'Bella anche quando non lavori',
       "Il legno chiaro e le forme morbide la rendono una piccola decorazione per il soggiorno. Con un gomitolo colorato dentro è ancora più carina."]
    ],
    faq: [
      ['Cosa c\'è nella confezione?', 'La pecorella porta-gomitolo in legno. Gomitolo, uncinetti e forbici che vedi nelle foto non sono inclusi.'],
      ['Va bene per tutti i gomitoli?', 'È pensata per i gomitoli classici da uncinetto e maglia. I gomitoli molto grandi o le lane giganti potrebbero non entrare: se hai dubbi scrivici prima di ordinare.'],
      ['Come si inserisce il gomitolo?', 'Apri la pecorella, appoggia il gomitolo all\'interno, fai passare il filo dall\'anello sulla bocca e richiudi. Fatto: tiri il filo e il gomitolo gira dentro senza scappare.'],
      ['È adatta come regalo?', 'Sì: arriva nella sua scatola. Al checkout puoi inserire direttamente l\'indirizzo di chi la riceve.']
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Come funzionano gli sconti bundle?', `Più pezzi metti nel carrello, più risparmi su tutto: 2 pezzi -${S2}%, 3 o più -${S3}%. Si applica da solo, senza codici.`],
  ['Quanto ci mette la spedizione?', "Gli ordini vengono preparati in 1-2 giorni lavorativi, poi la consegna richiede 7-12 giorni lavorativi. La spedizione è gratuita in tutta Italia e ricevi il numero di tracciamento via email appena il pacco parte."],
  ['Resi e rimborsi', 'Puoi restituire il tuo ordine entro 14 giorni dalla consegna (diritto di recesso). Le spese di restituzione sono a carico del cliente e il rimborso arriva dopo che abbiamo ricevuto e controllato il prodotto. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.']
];

/* ============================================================
   PAGE PARTS
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.innerHTML='<b>📷</b>'+(i.getAttribute('src')||'');i.parentNode.appendChild(d);}</script>`;

const ICONA = 'img/favicon.png';

function chiaro(hex) {   // very light version of the accent color, for badges
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = x => Math.round(x + (255 - x) * 0.88);
  return '#' + [m(r), m(g), m(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia · 2 pecorelle -${S2}%</div>`;

const SOLE = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="16" r="8.5"/><path d="M12 12.5c3 2 9 2 12.5 0M11 17c3.5 2 10 2 14 0"/><ellipse cx="8.5" cy="14" rx="4" ry="4.6" fill="currentColor" stroke="none"/><path d="M14 25v3M22 25v3"/></svg>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="Lanella, torna alla home">${SOLE}<span>Lanella</span></a><nav><a href="index.html">La pecorella</a><a href="contact.html">Contatti</a></nav></div></header>`;
const onda = (dir, col) => dir === 'su'
  ? `<svg class="onda su" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C260 4 520 4 760 26s520 30 680 4V60H0z" fill="${col}" opacity=".35"/><path d="M0 40C300 14 560 18 800 36s460 22 640 2V60H0z" fill="${col}"/></svg>`
  : `<svg class="onda giu" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1440v26c-180 26-420 30-680 8S260 6 0 30z" fill="${col}"/></svg>`;

const FOOTER = `<div class="pie-onda">${onda('su', '#b0655f')}</div>
<footer>
  <div class="wrap">
    <div class="logo" style="justify-content:center;color:#fff;margin-bottom:14px">${SOLE}<span>Lanella</span></div>
    <a href="index.html">La pecorella</a>
    <a href="terms.html">Termini di vendita</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="shipping.html">Spedizioni e resi</a>
    <a href="contact.html">Contatti</a>
    <div class="ragione">
      Lanella · Email: ${C.email}<br>
      Prezzi in euro, IVA inclusa. I colori possono variare leggermente rispetto alle foto a seconda dello schermo.
    </div>
    <div class="pagamenti" style="margin-top:16px"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span></div>
  </div>
</footer>`;

const ANALYTICS = `<!-- Vercel Web Analytics: visits and purchases, no cookies -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>`;

function card(id, etichetta) {
  const p = C.prodotti[id];
  return `<a class="card" href="${p.pagina}">
      <div class="shot">${etichetta ? `<span class="etq">${etichetta}</span>` : ''}<img src="${p.foto[0]}" alt="${esc(p.nome)}" loading="lazy" onerror="pmManca(this)"></div>
      <div class="info"><span class="nm">${esc(p.nome)}</span><span class="pr">${barr(p)}${fmt(p.prezzo)} <small>· 2 pezzi -${S2}%</small></span><span class="vai">Scopri →</span></div>
    </a>`;
}

function head({ titolo, meta, url, og, accento, tipo, prezzo }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#000000">
<link rel="canonical" href="${url}">
<link rel="icon" href="${ICONA}">
<!-- link preview on WhatsApp, Instagram, Facebook, Telegram -->
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="Lanella">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/${og}">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/lora-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
${accento ? `<style>:root{--accento:${accento};--accento-chiaro:${chiaro(accento)}}</style>\n` : ''}${PM_MANCA}
</head>`;
}

/* ---------- product page ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  const url = `${SITO}/${p.pagina}`;
  const faq = [...t.faq, ...FAQ_COMUNI];
  const altri = C.visibili.filter(x => x !== id);

  return `${head({ titolo: t.titolo, meta: t.meta, url, og: t.og || p.foto[1] || p.foto[0], accento: p.accento, tipo: 'product', prezzo: p.prezzo })}
<body data-prodotto="${id}">

${TOPBAR}

${HEADER}

<div class="wrap">
  <section class="hero">

    <div class="gallery">
      <div class="shot principale" id="principale">
        <img id="fotoMain" src="${p.foto[0]}" alt="${esc(p.nome)}" onerror="pmManca(this)">
      </div>
      <div class="dots" id="dots"></div>
      <div class="thumbs" id="thumbs"></div>
    </div>

    <div class="info">
      <h1>${esc(p.nome)}</h1>
      <div class="prezzo-top">${barr(p)}${fmt(p.prezzo)}<small>${p.prezzoNota || 'al ' + p.unita[0]} · spedizione gratuita</small></div>

      <ul class="punti">
        ${t.chips.map(c => `<li>${c}</li>`).join('\n        ')}
      </ul>

      <div class="divisore">Bundle e risparmio</div>
      <div class="offerte" id="offerte"></div>
${p.opzioni.length ? `
      <div class="etichetta">SCEGLI LE OPZIONI</div>` : ''}
      <div id="pezzi"></div>

      <div class="natale" id="natale" hidden>🎄 <span>Ordina entro <b id="natale-data"></b> per riceverlo prima di Natale</span></div>

      <button class="cta" id="compra" type="button">Aggiungi al carrello</button>

      <div class="pagamenti"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span></div>

      <div class="info-acc">
        <details><summary>✨ Com'è fatto</summary><p>${t.sub}</p></details>
        <details><summary>🚚 Spedizione gratuita e tracciata</summary><p>Prepariamo l'ordine in 1-2 giorni lavorativi, poi la consegna richiede 7-12 giorni lavorativi. Ricevi il numero di tracciamento via email appena il pacco parte.</p></details>
        <details><summary>↩️ Reso entro 14 giorni</summary><p>Puoi restituire il prodotto entro 14 giorni dalla consegna. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.</p></details>
      </div>
    </div>

  </section>
</div>

<!-- ---------- racconto: titoli grandi + foto grandi ---------- -->
${t.blocchi.map(([img, pos, h, testo]) => `<section class="storia">
  <div class="wrap">
    <h2>${h}</h2>
    <p>${testo}</p>
    <div class="foto"><img src="${img}"${pos ? ` style="object-position:${pos}"` : ''} alt="${esc(h)}" loading="lazy" onerror="pmManca(this)"></div>
  </div>
</section>`).join('\n')}
${altri.length ? `
<!-- ---------- other products: pushes the bundle ---------- -->
<section class="altri">
  <div class="wrap">
    <h2>Completa il bundle: 2 pezzi -${S2}%, 3 o più -${S3}%</h2>
    <div class="griglia">
      ${altri.map(x => card(x)).join('\n      ')}
    </div>
  </div>
</section>
` : ''}
<!-- ---------- faq ---------- -->
${onda('su', '#b0655f')}
<section class="fascia">
  <div class="wrap" style="max-width:760px">
    <h2>Domande frequenti</h2>
${faq.map(([q, a]) => `    <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
  </div>
</section>
${onda('giu', '#b0655f')}

${FOOTER}

<div class="sticky" id="sticky">
  <div class="p" id="prezzoSticky">${barr(p)}${fmt(p.prezzo)}<small>1 ${p.unita[0]}</small></div>
  <button class="cta" id="compra2" type="button">Aggiungi al carrello</button>
</div>

<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="pagina-prodotto.js"></script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="lanella"></script>
</body>
</html>
`;
}

/* ---------- homepage ---------- */
function homepage() {
  const min = Math.min(...C.visibili.map(id => C.prodotti[id].prezzo + Math.min(0, ...C.prodotti[id].opzioni.flatMap(o => o.valori.map(v => v.piu || 0)))));
  const etichette = {};
  return `${head({ titolo: 'Lanella — Relax per piedi e gambe', meta: `Massaggiatori per piedi e caviglie, ciabatte riscaldate e ciabatte pazze. Spedizione gratuita in tutta Italia, -${S2}% su 2 pezzi e -${S3}% da 3 in su.`, url: SITO + '/', og: 'img/mass-1.jpg', tipo: 'website' })}
<body>

${TOPBAR}

${HEADER}

<section class="home-top">
  <div class="home-foto"><img src="img/mass-1.jpg" alt="Relax sul divano con il massaggiatore piedi Lanella"></div>
  <div class="home-titolo">
    <h1>Il relax che i tuoi piedi aspettano tutto il giorno</h1>
    <p>Massaggiatori riscaldati, ciabatte che scaldano e ciabatte che fanno ridere. Per te, o da regalare a chi non si siede mai.</p>
    <a class="cta" href="#shop">Scopri i prodotti</a>
  </div>
</section>

<section class="altri" id="shop">
  <div class="wrap">
    <h2>I prodotti Lanella</h2>
    <div class="griglia">
      ${C.visibili.map(id => card(id, etichette[id])).join('\n      ')}
    </div>
  </div>
</section>

${onda('su', '#b0655f')}
<section class="fascia">
  <div class="wrap">
    <h2>Perché Lanella</h2>
    <div class="vantaggi">
      <div><span class="em">🦶</span><b>Solo piedi e gambe</b>Facciamo una cosa sola: far stare bene i tuoi piedi, dal relax alla risata.</div>
      <div><span class="em">🎁</span><b>2 pezzi -${S2}%, 3+ -${S3}%</b>Gli sconti bundle si applicano da soli nel carrello, anche su prodotti diversi.</div>
      <div><span class="em">🚚</span><b>Spedizione gratuita</b>In tutta Italia, con tracciamento via email appena il pacco parte.</div>
      <div><span class="em">💬</span><b>Persone vere</b>Scrivi a ${C.email} e ti risponde una persona vera.</div>
    </div>
  </div>
</section>
${onda('giu', '#b0655f')}

<section class="wrap" style="max-width:760px">
  <h2>Domande frequenti</h2>
${FAQ_COMUNI.map(([q, a]) => `  <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</section>

${FOOTER}

<script src="catalogo.js"></script>
<script src="carrello.js"></script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="lanella"></script>
</body>
</html>
`;
}

/* ---------- write files ---------- */
const scritti = [];
for (const id of C.ordine) {
  const f = C.prodotti[id].pagina;
  fs.writeFileSync(path.join(RADICE, f), paginaProdotto(id));
  scritti.push(f);
}
// un solo prodotto: la homepage È la pagina prodotto (meno click = più vendite)
fs.writeFileSync(path.join(RADICE, 'index.html'), C.visibili.length === 1 ? paginaProdotto(C.visibili[0]).replace(`<link rel="canonical" href="${SITO}/${C.prodotti[C.visibili[0]].pagina}">`, `<link rel="canonical" href="${SITO}/">`) : homepage());
scritti.push('index.html');
console.log('Pagine generate:\n  ' + scritti.join('\n  '));

/* vercel.json: prodotti visibili raggiungibili, quelli nascosti rimandano alla home
   (il file resta, pronto da riattivare). Tutto il resto del file non si tocca. */
{
  const vjF = path.join(RADICE, 'vercel.json');
  const vj = JSON.parse(fs.readFileSync(vjF, 'utf8'));
  const sorg = new Set(C.ordine.flatMap(id => { const f = C.prodotti[id].pagina; return ['/' + f, '/' + f.replace('.html', '')]; }));
  if (vj.rewrites) vj.rewrites = C.visibili.map(id => ({ source: '/' + C.prodotti[id].pagina.replace('.html', ''), destination: '/' + C.prodotti[id].pagina }))
    .concat(vj.rewrites.filter(r => !sorg.has(r.source)));
  const altri = (vj.redirects || []).filter(r => !(sorg.has(r.source) && r.destination === '/'));
  const nasc = C.ordine.filter(id => C.prodotti[id].nascosto).flatMap(id => { const f = C.prodotti[id].pagina; return ['/' + f, '/' + f.replace('.html', '')]; })
    .map(source => ({ source, destination: '/', permanent: false }));
  if (altri.length || nasc.length) vj.redirects = altri.concat(nasc); else delete vj.redirects;
  fs.writeFileSync(vjF, JSON.stringify(vj, null, 2) + '\n');
}
