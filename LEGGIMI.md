# Lanella — store · lanella.art

Store italiano della pecorella porta-gomitolo in legno per uncinetto e maglia.
Stesso motore di PijamaMania / Soleo: sito statico + checkout Stripe sul nostro dominio + email di conferma dalla Gmail.
I pagamenti arrivano alla Centrale (pijamamania.it/centrale) con `metadata.negozio = 'lanella'`; le visite con `ct.js data-store="lanella"`.

## Prodotto e prezzi (in `catalogo.js`)
| Prodotto | Prezzo | Bundle |
|---|---|---|
| Pecorella porta-gomitolo in legno | 39,90 € | 2 pezzi -15%, 3 o più -20% |

Spedizione gratis in Italia. Niente prezzi barrati (direttiva Omnibus). Numeri d'ordine: LN-xxxxxxxx.
La homepage è la pagina prodotto (un solo prodotto).

## Variabili d'ambiente su Vercel
- `STRIPE_SECRET_KEY` — la `sk_live_` dello stesso account Stripe degli altri store
- `GMAIL_USER` / `GMAIL_APP_PASSWORD` — Gmail da cui partono le email di conferma
- `CODICE_TEST` (facoltativa) — con `checkout.html?codice=<valore>` l'ordine costa 0,50 €

## Prima di mandare traffico
- [ ] Dominio lanella.art collegato al progetto Vercel
- [ ] Email `info@lanella.art` attiva (inoltro sul registrar)
- [ ] Stripe → Payment method domains: aggiungere lanella.art (Apple Pay / Google Pay)
- [ ] Ordine di prova con `?codice=`
