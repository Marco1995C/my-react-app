import { GoogleGenAI } from '@google/genai';

// Inizializzazione del client Google Gen AI utilizzando la chiave API definita nel file .env via Vite
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

/**
 * Analizza un'idea di business o startup inviando la richiesta a Google Gemini (modello gemini-2.5-flash).
 * Ritorna sempre un JSON strutturato e convalidato, pronto sia per i campi standard richiesti
 * sia per alimentare direttamente i componenti grafici della dashboard.
 * 
 * @param {string} idea - La descrizione testuale dell'idea da analizzare.
 * @returns {Promise<Object>} Oggetto JSON contenente l'analisi dettagliata.
 */
export async function analyzeIdea(idea) {
  try {
    const prompt = `
Analizza la seguente idea di startup o business e fornisci un'analisi dettagliata e strutturata.

Idea da analizzare:
"${idea}"

Devi restituire UNICAMENTE un oggetto JSON valido. Non includere blocchi di codice markdown (nessun \`\`\`json) e nessun commento o testo prima o dopo il JSON.

L'oggetto JSON restituito deve contenere esattamente i seguenti campi:
1. "title": Titolo accattivante, dinamico e futuristico per l'idea di business.
2. "summary": Una sintesi approfondita del potenziale dell'idea.
3. "target": Il pubblico target principale, mercato di riferimento o target audience.
4. "problemi": Array di stringhe che descrive le problematiche o frizioni principali affrontate dall'idea.
5. "soluzioni": Array di stringhe che spiega come l'idea risolve in modo innovativo ciascun problema identificato.
6. "business_model": Spiegazione del modello di monetizzazione e sostenibilità economica (es. Subscription SaaS, Freemium, Commissioni, ecc.).
7. "strengths": Array di stringhe contenente i punti di forza intrinseci del progetto.
8. "weaknesses": Array di stringhe contenente le aree di vulnerabilità, rischi o punti deboli.
9. "score": Un punteggio intero da 1 a 100 che rappresenta la fattibilità e la probabilità di successo del business.
10. "roadmap": Array di stringhe che descrive le fasi sequenziali consigliate per l'esecuzione del progetto (es. Ricerca di mercato, Progettazione MVP, Lancio Beta, Marketing di scala).

Per garantire la piena compatibilità con la Dashboard del frontend, devi integrare esattamente anche la mappatura dei seguenti campi:
11. "ideadescription": Corrisponde alla descrizione dettagliata dell'idea commerciale (può essere uguale a "summary" o una sua estensione).
12. "successscore": Un sotto-oggetto contenente:
    - "score": Lo stesso identico valore numerico inserito nel campo "score" (compreso tra 1 e 100).
    - "description": Una stringa in MAIUSCOLO che definisce la valutazione del punteggio ("POTENZIALE ELEVATO" se score >= 75, "POTENZIALE MEDIO" se score tra 50 e 74, "POTENZIALE BASSO" se score < 50).
13. "difficultyanalysis": Un array composto da esattamente 2 oggetti che analizzano i principali ostacoli, ciascuno contenente:
    - "title": Il nome dell'ostacolo o area di difficoltà (es. "Barriere all'ingresso", "Saturazione del mercato", "Infrastruttura tecnica").
    - "description": Una descrizione approfondita dell'ostacolo e dei metodi suggeriti per superarlo.
14. "verdict": Un sotto-oggetto per il giudizio finale contenente:
    - "Text": Una stringa che può essere solo "GO" (se lo score è >= 70) oppure "NO-GO" (se lo score è < 70).
    - "color": Il codice colore CSS corrispondente, che deve essere "cyan" (se il verdetto è "GO") o "red" (se il verdetto è "NO-GO").
15. "personas": Un array composto da esattamente 3 oggetti che descrivono le Buyer Personas ideali, ciascuno contenente:
    - "name": Un nome e cognome italiano fittizio ma realistico.
    - "role": Il profilo lavorativo o sociale della persona (es. "E-commerce Manager", "CMO in Startup", "Freelance Creative").
    - "quote": Una citazione o un'affermazione realistica che riassuma le sue esigenze o dolori attuali relativi all'ambito dell'idea.
16. "competitors": Un array composto da esattamente 3 oggetti che descrivono i concorrenti, ciascuno contenente:
    - "name": Il nome del concorrente (reale o potenziale).
    - "corebusiness": Il focus principale della sua offerta di valore.
    - "puntodebole": La debolezza strategica identificata che la nostra idea può sfruttare a proprio favore.

Di seguito viene mostrato un esempio realistico e conforme della struttura JSON attesa per l'output:
{
  "title": "AdPredictive AI",
  "summary": "Piattaforma di analisi predittiva basata su intelligenza artificiale per l'ottimizzazione delle campagne marketing cross-channel, mirata a ridurre il costo per acquisizione.",
  "target": "PMI e medie imprese focalizzate sull'e-commerce e sul marketing digitale dinamico.",
  "problemi": [
    "Costi di acquisizione clienti (CAC) in continuo aumento.",
    "Complessità nella gestione e ottimizzazione dei test A/B multicanale.",
    "Assenza di team interni di data science per l'analisi predittiva."
  ],
  "soluzioni": [
    "Automazione predittiva per allocare budget in tempo reale sui canali a più alto rendimento.",
    "Generazione e test automatici di varianti creative basate sul comportamento utenti.",
    "Integrazione plug-and-play intuitiva che elimina la necessità di programmatori dedicati."
  ],
  "business_model": "Abbonamento mensile di tipo Software-as-a-Service (SaaS) con tre tier di prezzo basati sul volume di traffico tracciato.",
  "strengths": [
    "Algoritmo predittivo proprietario leggero e veloce.",
    "Grande facilità d'uso ed onboarding rapido per non-tecnici.",
    "Integrazioni native API con le principali piattaforme pubblicitarie."
  ],
  "weaknesses": [
    "Forte dipendenza dall'accesso continuo alle API esterne delle piattaforme ad.",
    "Fase iniziale di addestramento dell'algoritmo che richiede dati storici minimi."
  ],
  "score": 80,
  "roadmap": [
    "Fase 1: Sviluppo del motore predittivo MVP e integrazione API Google e Meta.",
    "Fase 2: Beta-test chiuso con 20 e-commerce locali selezionati.",
    "Fase 3: Lancio commerciale pubblico con tier base e campagne acquisizione B2B.",
    "Fase 4: Integrazione di canali addizionali (TikTok, Pinterest) e rilascio tier Enterprise."
  ],
  "ideadescription": "Piattaforma di analisi predittiva basata su intelligenza artificiale per l'ottimizzazione delle campagne marketing cross-channel, mirata a ridurre il costo per acquisizione (CPA) attraverso l'automazione dei test A/B dinamici e la segmentazione comportamentale in tempo reale.",
  "successscore": {
    "score": 80,
    "description": "POTENZIALE ELEVATO"
  },
  "difficultyanalysis": [
    {
      "title": "Barriere all'ingresso",
      "description": "L'acquisizione di set di dati puliti e conformi al GDPR rappresenta la sfida principale. La necessità di infrastrutture computazionali avanzate richiede un investimento iniziale significativo in GPU e ingegneria dei dati."
    },
    {
      "title": "Saturazione del mercato",
      "description": "Sebbene il settore MarTech sia affollato, esiste un vuoto per soluzioni \\"plug-and-play\\" accessibili alle PMI che non possono permettersi team di data science dedicati. La verticalizzazione su nicchie specifiche è la chiave."
    }
  ],
  "verdict": {
    "Text": "GO",
    "color": "cyan"
  },
  "personas": [
    {
      "name": "Marco Rossi",
      "role": "CMO in Scaling Startup",
      "quote": "Cerca di automatizzare il reporting e ridurre gli sprechi di budget nelle campagne Meta/Google senza assumere nuovi analisti."
    },
    {
      "name": "Elena Bianchi",
      "role": "E-commerce Manager",
      "quote": "Focalizzata sul Lifetime Value (LTV), ha bisogno di prevedere l'abbandono degli utenti prima che avvenga tramite segnali deboli."
    },
    {
      "name": "Davide Verdi",
      "role": "Agenzia Marketing Freelance",
      "quote": "Gestisce molteplici clienti piccoli e necessita di uno strumento rapido per validare le strategie creative con dati certi."
    }
  ],
  "competitors": [
    {
      "name": "AdBrain AI",
      "corebusiness": "Ottimizzazione bidding automatico",
      "puntodebole": "Estremamente costoso per le PMI"
    },
    {
      "name": "InsightFlow",
      "corebusiness": "Data visualization e dashboarding",
      "puntodebole": "Manca di funzionalità predittive reali"
    },
    {
      "name": "Segmentify",
      "corebusiness": "Personalizzazione on-site e email",
      "puntodebole": "Integrazione complessa con stack legacy"
    }
  ]
}
`;

    // Esecuzione della chiamata all'API Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    // Parsing della risposta JSON testuale ed esportazione
    const parsedData = JSON.parse(response.text);
    return parsedData;

  } catch (error) {
    console.error("Errore durante la chiamata all'API Gemini in analyzeIdea:", error);
    throw error;
  }
}
