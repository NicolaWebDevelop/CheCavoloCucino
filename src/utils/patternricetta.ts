import patternPasta from '../assets/patterns/pasta.webp'
import patternLasagne from '../assets/patterns/lasagne.webp'
import patternTofu from '../assets/patterns/tofu.webp'
import patternRiso from '../assets/patterns/riso.webp'
import patternRisotto from '../assets/patterns/risotto.webp'
import patternPizza from '../assets/patterns/pizza.webp'
import patternGnocchi from '../assets/patterns/gnocchi.webp'
import patternZuppe from '../assets/patterns/zuppe.webp'
import patternInsalate from '../assets/patterns/insalate.webp'
import patternLegumi from '../assets/patterns/legumi.webp'
import patternVerdure from '../assets/patterns/verdure.webp'
import patternBurger from '../assets/patterns/burger.webp'
import patternPolpette from '../assets/patterns/polpette-vegetariane.webp'
import patternTorteSalate from '../assets/patterns/torte-salate.webp'
import patternCouscousQuinoa from '../assets/patterns/couscous-quinoa.webp'
import patternGenerico from '../assets/patterns/generico.webp'
import patternTimer from '../assets/patterns/preparazione.webp'

// Questo file sceglie soltanto lo sfondo.
// La verifica che una ricetta sia vegetariana va effettuata in spoonacular.ts.
// Prima le categorie specifiche; poi quelle più generiche.
const categorie = [
  { nome: 'lasagne', parole: /\b(lasagn[ae]|lasagnas|lasagnette)\b/i, immagine: patternLasagne },
  { nome: 'risotto', parole: /\b(risottos?)\b/i, immagine: patternRisotto },
  { nome: 'gnocchi', parole: /\b(gnocchi|gnochetto|gnocchetti)\b/i, immagine: patternGnocchi },
  { nome: 'pizza', parole: /\b(pizzas?|pizzette|calzone|calzoni)\b/i, immagine: patternPizza },
  { nome: 'polpette-vegetariane', parole: /\b(polpett[ae]|polpettine|meatballs?|falafel|falafels|veg[eg]ie balls?)\b/i, immagine: patternPolpette },
  { nome: 'burger', parole: /\b(burgers?|hamburgers?|veggie patt(?:y|ies)|vegetarian patt(?:y|ies))\b/i, immagine: patternBurger },
  { nome: 'torte-salate', parole: /\b(quiches?|torte? salate?|savou?ry tarts?|savou?ry pies?|frittatas?)\b/i, immagine: patternTorteSalate },
  { nome: 'tofu', parole: /\b(tofu)\b/i, immagine: patternTofu },
  { nome: 'couscous-quinoa', parole: /\b(couscous|cous-cous|cous cous|quinoa|tabbouleh|tabouli)\b/i, immagine: patternCouscousQuinoa },
  { nome: 'zuppe', parole: /\b(zuppe?|zuppa|vellutat[ae]|minestrone|soups?|broth|stew|stews|chowder|gazpacho)\b/i, immagine: patternZuppe },
  { nome: 'insalate', parole: /\b(insalat[ae]|salads?|slaw|coleslaw)\b/i, immagine: patternInsalate },
  { nome: 'pasta', parole: /\b(pasta|spaghetti|penne|rigatoni|fusilli|tagliatelle|linguine|fettuccine|macaroni|maccheroni|farfalle|orecchiette|ravioli|tortellini|vermicelli|pappardelle|cannelloni|noodles?|orzo pasta)\b/i, immagine: patternPasta },
  { nome: 'riso', parole: /\b(riso|rice|basmati|jasmine rice|rice bowl|rice bowls)\b/i, immagine: patternRiso },
  { nome: 'legumi', parole: /\b(legumi|ceci|chickpeas?|lentils?|lenticchie|fagioli|beans?|piselli|peas|hummus)\b/i, immagine: patternLegumi },
  { nome: 'verdure', parole: /\b(verdure|vegetables?|veggies|zucchin[aei]|courgettes?|melanzan[ae]|eggplants?|aubergines?|peperoni|peppers?|broccoli|cauliflower|cavolfiore|carote|carrots?|mushrooms?|funghi|spinaci|spinach|pomodori|tomatoes|asparagus|asparagi)\b/i, immagine: patternVerdure },
] as const

// Rimuove gli accenti prima di applicare i pattern testuali.
function normalizza(titolo: string): string {
  return titolo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export function scegliPatternRicetta(titolo: string): string {
  const testo = normalizza(titolo)
  return categorie.find(({ parole }) => parole.test(testo))?.immagine ?? patternGenerico
}

export function categoriaPatternRicetta(titolo: string): string {
  const testo = normalizza(titolo)
  return categorie.find(({ parole }) => parole.test(testo))?.nome ?? 'generico'
}

export const patternPreparazione = patternTimer
