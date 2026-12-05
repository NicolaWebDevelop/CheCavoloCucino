# REACT - Revisione del 30 novembre 2026

## Modifiche
- Footer Home separato dallo sfondo video `how-it-works-background`, con `Footer.tsx` originale invariato.
- Footer della pagina ricetta lasciato fuori dallo sfondo ricetta: immagine `src/img/footer.png` dedicata.
- `Footer.scss`: stesso padding verticale 24px, stesso padding riquadro 24px, stesso `.container`, stesso effetto vetro. Tolta solo la regola che lo rendeva trasparente nella Home.
- Header: riquadro di vetro esteso alla larghezza dello schermo, mantenendo altezza e padding originali.
- Rimossi gli stili obsoleti `.recipe-detail` che creavano padding aggiuntivo attorno agli sfondi separati.
- Ingredienti: griglia responsive a piu righe, testo leggermente piu leggibile.
- Timer: rimossa l'animazione verticale al passaggio del mouse, mantenuto il vetro satinato verde.
- Spoonacular: aggiunto `signal` alla ricerca Axios, in modo che le ricerche obsolete siano annullate. Filtro `diet: vegetarian` e verifica `vegetarian === true` invariati.
- Convertiti 17 pattern PNG in WebP (qualita 90) e aggiornati gli import; nomi categoria e logica invariati.

## Come ripristinare / usare
1. Conserva una copia del progetto corrente e il vecchio `REACT (2).zip`.
2. Estrai questo ZIP in una nuova cartella REACT.
3. Copia il tuo file privato `.env.local` dalla cartella originale nella nuova cartella (non allegarlo pubblicamente).
4. Apri VS Code in quella cartella ed esegui `npm ci`, `npm run build`, `npm run dev`.
5. Controlla Home e una ricetta su PC e smartphone.

## Note per la pubblicazione
Il proxy Spoonacular in `vite.config.js` vale soltanto per lo sviluppo.
Per la produzione serve un backend/proxy serverless secondo la piattaforma di hosting scelta, per non esporre la chiave API.
Non sono stati inclusi `node_modules`, `dist`, `.env.local`, `.git`.

## Pattern ottimizzati
- burger.png -> burger.webp: 2.83 MB -> 0.43 MB
- couscous-quinoa.png -> couscous-quinoa.webp: 3.18 MB -> 0.53 MB
- generico.png -> generico.webp: 1.53 MB -> 0.11 MB
- gnocchi.png -> gnocchi.webp: 3.20 MB -> 0.53 MB
- insalate.png -> insalate.webp: 2.96 MB -> 0.44 MB
- lasagne.png -> lasagne.webp: 3.71 MB -> 0.40 MB
- legumi.png -> legumi.webp: 3.19 MB -> 0.51 MB
- pasta.png -> pasta.webp: 1.86 MB -> 0.19 MB
- pizza.png -> pizza.webp: 2.99 MB -> 0.45 MB
- polpette-vegetariane.png -> polpette-vegetariane.webp: 3.15 MB -> 0.52 MB
- preparazione.png -> preparazione.webp: 0.77 MB -> 0.09 MB
- riso.png -> riso.webp: 2.81 MB -> 0.39 MB
- risotto.png -> risotto.webp: 2.84 MB -> 0.41 MB
- tofu.png -> tofu.webp: 2.69 MB -> 0.35 MB
- torte-salate.png -> torte-salate.webp: 3.13 MB -> 0.51 MB
- verdure.png -> verdure.webp: 3.19 MB -> 0.50 MB
- zuppe.png -> zuppe.webp: 3.09 MB -> 0.48 MB
