---
name: Cyber-Minimalist Marketing Assistant
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#fff5de'
  on-tertiary: '#3b2f00'
  tertiary-container: '#fed639'
  on-tertiary-container: '#715d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#ffe179'
  tertiary-fixed-dim: '#eac324'
  on-tertiary-fixed: '#231b00'
  on-tertiary-fixed-variant: '#554500'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-metrics:
    fontFamily: JetBrains Mono
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max-width: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

L'identità di questo design system è radicata in un'estetica **High-Tech Minimalista**, progettata per evocare precisione, velocità e intelligenza artificiale avanzata. Il sistema si rivolge a professionisti del marketing che cercano uno strumento potente ma privo di distrazioni visive.

Lo stile combina il **Minimalismo** estremo con accenti **Glassmorphic** e influenze **Cyberpunk raffinate**. L'interfaccia deve apparire come un cruscotto di comando di una tecnologia d'avanguardia: superfici scure profonde, contrasti elevati e un uso chirurgico della luce. L'obiettivo è generare una risposta emotiva di fiducia tecnologica e controllo assoluto sui dati.

## Colors

Il sistema colore è rigorosamente scuro per massimizzare il contrasto e ridurre l'affaticamento visivo. 

- **Primary (Electric Blue):** Utilizzato esclusivamente per inviti all'azione (CTA), stati attivi e indicatori di progresso critici. Deve "vibrare" contro lo sfondo scuro.
- **Background (Deep Black):** `#0A0A0A` è la base per tutte le superfici principali, creando un senso di profondità infinita.
- **Surface (Dark Gray):** `#1A1A1A` e `#2E2E2E` definiscono i livelli dei contenitori e delle card, separandoli dal fondo.
- **High Contrast:** Il testo primario è bianco puro per una leggibilità impeccabile, mentre il testo secondario utilizza grigi freddi per stabilire una chiara gerarchia visiva.

## Typography

Il sistema utilizza **Inter** come carattere primario per la sua natura sistematica e pulita, garantendo leggibilità su schermi ad alta densità. Per le metriche e i dati tecnici (come nel tachimetro), viene introdotto un carattere monospaziato opzionale per enfatizzare l'aspetto "data-driven".

Le gerarchie sono costruite su una scala rigida. I titoli grandi utilizzano un tracking (letter spacing) negativo per un look più editoriale e compatto, mentre le label tecniche utilizzano il maiuscolo con spaziatura espansa per facilitare la scansione rapida delle categorie.

## Layout & Spacing

Il layout segue un modello a **griglia fluida da 12 colonne** su desktop, che si riduce a 4 colonne su mobile. La filosofia spaziale si basa su una scala a 8 pixel, garantendo che ogni elemento sia matematicamente allineato.

- **Margini ampi:** Per preservare il look premium, viene utilizzato molto spazio vuoto (negativo) attorno ai moduli principali.
- **Contenitori:** Le card e i moduli informativi utilizzano padding interni generosi (24px o 32px) per evitare il sovraffollamento visivo.
- **Rhythm:** Gli elementi correlati sono raggruppati con spaziature strette (8px, 16px), mentre le sezioni principali sono separate da intervalli ampi (64px, 80px).

## Elevation & Depth

In questo design system, la profondità non è resa tramite ombre realistiche, ma attraverso **livelli tonali e bagliori atmosferici**:

1.  **Livelli di superficie:** Più un elemento è gerarchicamente importante (o interattivo), più il suo colore di sfondo diventa chiaro (es. da `#0A0A0A` a `#1A1A1A`).
2.  **Bordi "Ghost":** I contenitori utilizzano bordi sottili (1px) con opacità ridotta (bianco al 10%) per definire i limiti senza appesantire la UI.
3.  **Neon Glow:** Gli elementi attivi o i pulsanti primari emettono un bagliore esterno soffuso (`box-shadow`) del colore primario, simulando una sorgente luminosa su un pannello tecnico.
4.  **Backdrop Blur:** Per i menu a comparsa o i modali, viene applicato un effetto vetro satinato con sfocatura dello sfondo per mantenere il contesto sottostante.

## Shapes

Il linguaggio delle forme è **razionale e controllato**. Viene adottata una rotondità "Soft" (4px - 8px) per ammormidire l'aspetto tecnico senza renderlo ludico. 

I pulsanti e le card utilizzano angoli definiti per comunicare stabilità e precisione architettonica. Le forme circolari sono riservate esclusivamente agli elementi di visualizzazione dati, come il tachimetro e gli indicatori di stato, creando un contrasto geometrico con la struttura ortogonale della griglia.

## Components

- **Glowing Buttons:** I pulsanti primari hanno uno sfondo pieno Electric Blue e un'ombra esterna sfumata dello stesso colore. I pulsanti secondari sono "ghost" con bordo sottile.
- **Sleek Text Areas:** I campi di input sono minimali, con solo una linea inferiore o un bordo sottilissimo. Al focus, la linea brilla di blu elettrico.
- **Futuristic Cards:** I moduli presentano un leggero gradiente lineare scuro e un bordo superiore più luminoso per simulare il riflesso della luce su un vetro.
- **Data Visualization (Speedometer):** Il tachimetro deve essere renderizzato con tratti sottili (stroke-width: 2px) e gradienti angolari. La lancetta o l'indicatore di progresso emette un bagliore nel punto di valore corrente.
- **Chips & Tags:** Piccoli elementi rettangolari con bordi definiti, utilizzati per categorizzare i dati di marketing, con icone monocromatiche minimali.
- **Status Indicators:** Micro-punti pulsanti per indicare processi IA in tempo reale o connessioni attive.
