<div align="center">

<img src="./src/assets/LogoCavoloinCucina.png" alt="Logo Cosa Cavolo Cucino?" width="190" />

# 🥦 Cosa Cavolo Cucino?

### Un ingrediente. Tante cose buone.

**Ispirazione vegetariana, ogni giorno.**

Un'applicazione web per scoprire ricette vegetariane, esplorare gli ingredienti e seguire la preparazione con un timer da cucina integrato.

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)](https://sass-lang.com/)
[![Vitest](https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)

[Funzionalità](#-funzionalità) · [Tecnologie](#-tecnologie) · [Avvio locale](#-avvio-in-locale) · [Test](#-qualità-e-test) · [Architettura](#-struttura-del-progetto)

</div>

---

## ✨ Il progetto

**Cosa Cavolo Cucino?** nasce da una domanda quotidiana: *«Che cosa preparo oggi?»*

Basta cercare un ingrediente o un piatto per trovare proposte vegetariane. Ogni ricetta ha una pagina dedicata con immagine, ingredienti, tempi, porzioni e passaggi di preparazione, quando disponibili dal servizio dati.

L'interfaccia unisce **palette verde naturale**, **pattern illustrati**, **sfondi dinamici** ed elementi **glassmorphism**, con un layout pensato anche per smartphone.

## 🍽️ Funzionalità

| Funzione | Descrizione |
| --- | --- |
| 🔎 Ricerca ricette | Ricerca per ingrediente o piatto, con aggiornamento automatico e pulsante per cancellare il testo |
| 🥬 Solo vegetariane | Filtro `diet=vegetarian` e verifica del campo `vegetarian` nei dati restituiti |
| 📖 Dettaglio ricetta | Immagine, tempo di preparazione, porzioni, ingredienti e istruzioni disponibili |
| ⏱️ Timer da cucina | Countdown personalizzabile, avvio, pausa, ripresa, reset e avviso a fine tempo |
| 🎨 Pattern dinamici | Sfondi illustrati scelti in base al nome della ricetta, con fallback generico |
| 📱 Responsive design | Layout adattabile a desktop e dispositivi mobili |
| 🪟 Effetto vetro | Header, Footer e finestra di dialogo dei diritti in stile glassmorphism |
| 🔗 Fonti e crediti | Collegamento alla fonte originale della ricetta, quando disponibile |

> **Nota:** ricette, immagini e istruzioni provengono da servizi esterni. La disponibilità e la completezza dei dati possono variare.

## 🧰 Tecnologie

- **React 19** e **TypeScript** per interfaccia e componenti.
- **Vite 8** per sviluppo e build.
- **Sass / SCSS** per styling e layout responsive.
- **React Router** per la navigazione fra Home e dettagli delle ricette.
- **Axios** per le richieste HTTP.
- **Spoonacular API** come fonte delle ricette.
- **Vitest**, **Testing Library** e **jsdom** per i test.
- **Oxlint** per l'analisi statica del codice.

## 🚀 Avvio in locale

### Prerequisiti

- Node.js compatibile con Vite 8 (nel progetto è stato utilizzato **Node.js 24**).
- npm.
- Una **API key Spoonacular**: [Spoonacular Food API](https://spoonacular.com/food-api).

### Installazione

```bash
git clone https://github.com/NicolaWebDevelop/CheCavoloCucino.git
cd CheCavoloCucino
npm ci
```

Crea un file `.env.local` nella radice del progetto:

```dotenv
SPOONACULAR_API_KEY=la_tua_chiave_api
```

> [!IMPORTANT]
> Non inserire mai la chiave API nel codice sorgente o nei commit. Il file `.env.local` è escluso da Git tramite `.gitignore`.

Avvia il server di sviluppo:

```bash
npm run dev
```

Apri l'indirizzo locale mostrato da Vite (di norma `http://localhost:5173`).

Per provare il sito anche da un dispositivo connesso alla stessa rete:

```bash
npm run dev -- --host 0.0.0.0
```

### Come funziona la API in sviluppo

Il frontend effettua richieste a `/api/spoonacular`. In sviluppo, **il proxy di Vite** inoltra le richieste a Spoonacular e aggiunge la chiave lato server di sviluppo, senza inserirla nel JavaScript del browser.

## 🧪 Qualità e test

```bash
# Test automatici (esecuzione singola)
npm run test:run

# Test in modalità watch
npm run test

# Controllo TypeScript
npm run typecheck

# Analisi statica
npm run lint

# Build di produzione
npm run build

# Anteprima della build
npm run preview
```

I test presenti nel repository coprono:

- **Servizio Spoonacular:** ricerca e controllo delle ricette vegetariane.
- **Selezione pattern:** categorie e fallback.
- **Barra di ricerca:** invio della ricerca e pulizia del campo.
- **Timer:** countdown, pausa e reset.

**Ultima verifica locale prima del primo push:** 8 test superati su 8, controllo TypeScript riuscito e build Vite completata. Oxlint non ha riportato errori, ma 2 avvisi non bloccanti.

Questi risultati sono un riferimento del controllo locale, **non** uno stato CI automatico in tempo reale.

## 🗂️ Struttura del progetto

```text
src/
├── assets/
│   └── patterns/          # Pattern illustrati delle categorie
├── components/            # Header, Footer, ricerca e componenti UI
├── pages/                 # Dettaglio ricetta e timer
├── services/
│   └── spoonacular.ts     # Comunicazione con la API
├── test/
│   └── setup.ts           # Setup Testing Library
├── utils/
│   └── patternricetta.ts  # Selezione del pattern
├── App.tsx                # Navigazione e Home
└── main.tsx               # Entry point React

vite.config.js             # Vite e proxy API in sviluppo
vitest.config.ts           # Configurazione dei test
```

La struttura separa **UI**, **accesso ai dati** e **logica di selezione dei pattern**, così da rendere più semplici test e manutenzione.

## 🌐 Pubblicazione su Netlify

Il progetto è predisposto per una build statica tramite:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Branch:** `main`

> [!WARNING]
> **Il deployment Netlify non è ancora indicato come completato.** Il proxy `server.proxy` di Vite funziona durante lo sviluppo, ma non viene eseguito da un hosting statico. Per usare Spoonacular online senza esporre la chiave, è necessaria una funzione serverless o un backend. Serve inoltre una regola di fallback per le rotte gestite da React Router.

## 🎨 Design e identità visiva

Il progetto utilizza verdi naturali, superfici chiare, pattern culinari e dettagli traslucidi. Le illustrazioni di sfondo cambiano in base alla tipologia di ricetta, mentre timer e preparazione condividono una sezione coordinata.

L'obiettivo è rendere l'esperienza **leggibile, piacevole e pratica**, dal primo ingrediente all'ultimo minuto di cottura.

## 🤝 Crediti

- **Progetto e sviluppo:** [WebNicolaDesign](https://webnicoladesign.netlify.app/)
- **Dati delle ricette:** [Spoonacular](https://spoonacular.com/food-api)
- **Alcune risorse video e immagini esterne:** [Pixabay](https://pixabay.com/), secondo le condizioni applicabili.

Le immagini, i dati e i contenuti di terze parti restano soggetti ai diritti e alle licenze dei rispettivi titolari.

## 📄 Diritti e licenza

Il repository **non include attualmente una licenza open source**. La pubblicazione del codice su GitHub non implica automaticamente il permesso di copiarlo, distribuirlo o riutilizzarlo. Per richieste relative all'utilizzo del progetto, fare riferimento all'autore.

---

<div align="center">

**🥦 Cosa Cavolo Cucino?**

*Un ingrediente. Tante cose buone.*

Realizzato con ❤️ e un po' di codice da **[WebNicolaDesign](https://webnicoladesign.netlify.app/)**.

</div>
