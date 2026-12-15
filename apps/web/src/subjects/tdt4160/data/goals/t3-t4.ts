import type { Goal } from './types'

export const goalsT3T4: Goal[] = [
  {
    id: 'T3.1',
    title: 'Enkeltsykelprosessor',
    topic: '3',
    chapters: '4.1–4.4',
    book: ['4.1', '4.3', '4.5', '4.7'],
    slides: ['f4:5-41', 'f13:35-38'],
    exam: ['k26:2', 'd25:2', 'k25:2', 'd24:2', 'd23:5', 'k23:3'],
    points: [
      {
        id: 'begreper',
        text: 'Forklare begrepene datasti og kontrollenhet.',
        answer: String.raw`**Datastien** er enhetene som flytter og regner på data: PC, instruksjonsminne, registerfil, ImmGen, ALU, dataminne, addere og multipleksere. **Kontrollenheten** dekoder opcode (og funct-felt) og setter kontrollsignalene som styrer muxene og skrive/lese-aktiveringene, slik at datastien utfører akkurat den instruksjonen.`,
        said: String.raw`Muxen er grunnen til at det trengs kontrollsignaler: «Vi kan ikke bare koble ledninger sammen», to enheter som driver samme ledning gir en udefinert verdi (F4 foil 10).`,
        slides: ['f4:9-12'],
      },
      {
        id: 'figur-421',
        text: 'Forklare mikroarkitekturen til enkeltsykelprosessoren (gjengi og forklare figur 4.21).',
        answer: String.raw`Bygg den opp instruksjon for instruksjon, slik han gjorde: henting (PC → instruksjonsminne, PC + 4), R-type (registerfil → ALU → tilbake), I-type/lw (ImmGen, ALUSrc-mux, dataminne, MemtoReg-mux), sw (rs2 → skrivedata), beq (ALU Zero, egen adder for PC + imm, PCSrc-mux). Alt er kombinatorisk unntatt PC, registerfila og minnene.`,
        said: String.raw`Han støtter bare lw, sw, add, sub, and, or og beq: «å legge til flere instruksjoner gir ikke noe fundamentalt nytt, det er bare mer jobb». Ytelsen er «omtrent så dårlig som den kan bli».`,
        slides: ['f4:8', 'f4:15-25', 'f4:41'],
      },
      {
        id: 'kontrollord',
        text: 'Sette opp rett kontrollord for en instruksjon, inkludert korrekt bruk av «don\'t care».',
        answer: String.raw`Gå fra effekten: hvilke registre leses, hva går inn i ALU (ALUSrc), skal minnet leses/skrives, skal rd skrives (RegWrite), hva går til rd (MemtoReg), hva blir PC (Branch). X bare der en mux-utgang ikke brukes (MemtoReg når RegWrite = 0). Skriveaktiveringer (RegWrite, MemWrite) er aldri X.

| | ALUSrc | MemtoReg | RegWrite | MemRead | MemWrite | Branch | ALUOp |
|---|---|---|---|---|---|---|---|
| R | 0 | 0 | 1 | 0 | 0 | 0 | 10 |
| lw | 1 | 1 | 1 | 1 | 0 | 0 | 00 |
| sw | 1 | X | 0 | 0 | 1 | 0 | 00 |
| beq | 0 | X | 0 | 0 | 0 | 1 | 01 |`,
        said: String.raw`Han gikk gjennom add, lw, sw og beq med konkrete registerverdier (foil 29–33) og repeterte kontrollordet i ønskereprisen (F13 foil 35–38): «Kontrollordene er spesifikke for hver arkitektur, men motivasjon og funksjon er den samme». Kontrollsignaler er 12–24 poeng i hvert sett med dagens pensum. Hvorfor kontrollen er delt i Control og ALU Control: sannhetstabellene blir $2^7$ + $2^{12}$ linjer i stedet for $2^{18}$ (F4 foil 37).`,
        slides: ['f4:28-33', 'f13:36-37'],
        exam: ['k26:2', 'd25:2', 'k25:2', 'd24:2'],
      },
      {
        id: 'baklengs',
        text: 'Identifisere instruksjonstype fra et kontrollord.',
        answer: String.raw`RegWrite = 1 og MemtoReg = 1 → load. MemWrite = 1 → store. Branch = 1 → forgrening. RegWrite = 1, ALUSrc = 0, ALUOp = 10 → R-type. ALUSrc = 1 med ALU-resultat til rd → I-type aritmetikk. Si også hva du *ikke* kan slutte (f.eks. hvilken R-operasjon uten funct-feltene).`,
        said: String.raw`k26 spurte nettopp hva du kan slutte fra signalene alene.`,
        slides: ['f4:36-39'],
        exam: ['k26:2'],
      },
    ],
  },
  {
    id: 'T3.2',
    title: 'Kombinatorisk logikk',
    topic: '3',
    chapters: 'A.1–A.3',
    book: ['A.5', 'A.7', 'A.8', 'A.10', 'A.11'],
    slides: ['e1:16-39'],
    exam: ['k24:2', 'd23:3', 'k23:2', 'd22:4', 'd22:5'],
    points: [
      {
        id: 'porter',
        text: 'Kjenne til portene AND, OR og inverter, symbolene deres og sannhetstabellene.',
        answer: String.raw`AND: flat inngang, rund utgang, 1 bare når alle er 1. OR: buet inngang, spiss utgang, 1 når minst én er 1. Inverter: trekant med boble. Boble = invertering.`,
        slides: ['e1:18-25'],
      },
      {
        id: 'nand-mux',
        text: 'Kjenne symbolene og sannhetstabellene for NAND, NOR, multiplekser og dekoder.',
        answer: String.raw`NAND/NOR: AND/OR med boble. 2-til-1-mux: $Y = \bar S A + S B$. n-til-$2^n$-dekoder: nøyaktig én utgang aktiv per inngangskode. Muxen er det kontrollsignalene i datastien styrer.`,
        said: String.raw`Han bygde inverteren fra transistorer (foil 27–31) for å vise abstraksjonen fra transistor via port til mux. Dere må ikke kunne transistornivået, men se poenget.`,
        slides: ['e1:31-36'],
      },
      {
        id: 'sop',
        text: 'Oversette mellom boolske uttrykk på sum-av-produkt-form og sannhetstabeller.',
        answer: String.raw`Én AND-term per rad med utgang 1 (invertér variabler som er 0 på raden), OR alle termene. Motsatt: hver term gir en 1-er i tabellen. Bruk boolsk algebra for å forenkle.`,
        slides: ['e1:19', 'e1:23-24'],
      },
      {
        id: 'buss',
        text: 'Kjenne til konseptet buss og notasjonen for å adressere enkeltlinjer i busser.',
        answer: String.raw`En buss er flere ledninger tegnet som én strek med bredde (skråstrek + tall). A[7:4] er bit 7 til 4 av A. Instruksjon[19:15] = rs1-feltet.`,
        slides: ['e1:37'],
      },
    ],
  },
  {
    id: 'T3.3',
    title: 'Aritmetisk-logisk enhet',
    topic: '3',
    chapters: '3.1–3.6, A.5',
    book: ['3.3', '3.6', '3.7', '3.8', '3.12', '3.18', '3.20', '3.21', '3.22', '3.23'],
    slides: ['f5:4-47', 'f6:4-18', 'f13:17-32'],
    exam: ['k26:3', 'd25:3', 'd25:4', 'd25:5', 'd22:6', 'd22:7'],
    points: [
      {
        id: 'alu',
        text: 'Konstruere en 32-bit ALU for addisjon, subtraksjon, AND, OR og nulldeteksjon (gjengi og forklare figur A.5.7, A.5.8 og A.5.12).',
        answer: String.raw`1-bit ALU: AND, OR og fulladder i parallell, mux velger (Operation). Koble 32 i kjede: CarryOut(n) → CarryIn(n+1) (ripple carry). Subtraksjon: $A - B = A + \bar B + 1$, så legg til Binvert-mux og sett CarryIn(0) = 1. Nulldeteksjon: NOR (stor OR + inverter) av alle resultatbit gir Zero. Overflyt detekteres i bit 31.`,
        said: String.raw`Han bygger ALU-en trinnvis med samme oppskrift hver gang: legg til maskinvare, legg til en mux, eksponer muxen som kontrollsignal (F5 foil 14). Zero trenger ingen mux «fordi prosessoren bare bruker Zero når vi trenger det». Ripple carry er tregt: lang kritisk sti.`,
        slides: ['f5:12-19'],
        exam: ['d25:3'],
      },
      {
        id: 'mult-div',
        text: 'Utføre multiplikasjon og divisjon av binære tall og beskrive hvordan de implementeres i maskinvare.',
        answer: String.raw`**Multiplikasjon** (skift og adder): for hver bit i multiplikatoren, er den 1 legges multiplikanden til produktet, så skiftes multiplikanden mot venstre og multiplikatoren mot høyre. Forbedret: halv ALU, multiplikatoren i nedre halvdel av Product, skift og addisjon i samme sykel. Raskest: et tre av addere (~3 sykler). Fortegn: regn uten fortegn og korriger.

**Divisjon**: trekk divisor fra resten. Ble resten negativ, legg tilbake og skift inn 0 i kvotienten, ellers 1. Skift divisor mot høyre. Vanskeligere å gjøre raskt, fordi hvert steg trenger resten fra forrige.`,
        said: String.raw`Ønskereprise G3 i F13: han gikk gjennom 1000 × 1101 og 0110 1000 / 1110 steg for steg og de raskere variantene. d25 ga 8 poeng for verdien i Product etter hver iterasjon. Øv på å fylle tabellen.`,
        slides: ['f5:23-40', 'f13:17-32'],
        exam: ['d25:4'],
      },
      {
        id: 'fixed-point',
        text: 'Oppgi fordeler og ulemper med å representere tall i fixed-point-format.',
        answer: String.raw`Fordel: regnes som heltall med samme maskinvare, bare bitvektene er omdefinert. Ulempe: kommaet står fast, så du må velge mellom rekkevidde (store tall) og presisjon (små tall).`,
        slides: ['f5:43-44', 'f6:6'],
      },
      {
        id: 'flyttall',
        text: 'Motivere for flyttall og beskrive prinsippene for addisjon og multiplikasjon med flyttall i maskinvare.',
        answer: String.raw`Flyttall lar kommaet flyte (vitenskapelig notasjon), så både store og små tall kan representeres. Flere fraction-bit gir presisjon, flere eksponentbit gir rekkevidde. Overflyt/underflyt når eksponenten ikke rekker.

**Addisjon**: sammenlign eksponenter, skift den minste mot høyre, adder signifikandene, normaliser (1.xxx), avrund. **Multiplikasjon**: adder eksponentene (trekk fra bias én gang), multipliser signifikandene, normaliser, avrund, fortegn = XOR.`,
        said: String.raw`Eksemplene hans: 0,28125 + 3,0 og 0,28125 × 3,0 i maskinvare (F6 foil 16–17). Bias gjør at større eksponent alltid betyr større tall, som forenkler sortering.`,
        slides: ['f6:6-8', 'f6:11', 'f6:15-17'],
        exam: ['k26:3', 'd25:5'],
      },
      {
        id: 'ieee754',
        text: 'Konvertere fra desimaltall til flyttall og motsatt.',
        answer: String.raw`$$(-1)^s \cdot (1 + \text{fraction}) \cdot 2^{e - 127}$$ Enkel presisjon: 1 + 8 + 23 bit, bias 127 (dobbel: 11 bit eksponent, bias 1023). Til flyttall: skriv tallet binært, normaliser til 1.xxx · $2^k$, e = k + 127, fraction = bitene etter kommaet. Til heks: grupper i firere.`,
        said: String.raw`Han viste også en snarvei (F6 foil 14). Flyttall har kommet i både d25 og k26.`,
        slides: ['f6:11-14'],
        exam: ['k26:3', 'd25:5'],
      },
      {
        id: 'simd',
        text: 'Kjenne til hvordan SIMD-instruksjoner implementeres og hva de brukes til.',
        answer: String.raw`Del en bred ALU opp ved å kutte mentekjeden mellom banene, så en 64-bit adder kan gjøre åtte uavhengige 8-bit addisjoner samtidig. Brukes til lyd, bilde og andre data som ikke trenger 32 bit. Samme instruksjon på mange data.`,
        said: String.raw`Han kalte det et «triks» (F5 foil 20). SIMD kommer igjen i Flynns taksonomi (T7.1) og GPU (T7.3).`,
        slides: ['f5:20'],
      },
    ],
  },
  {
    id: 'T4.1',
    title: 'Flersykelprosessor',
    topic: '4',
    chapters: '4.5 (e-kapittel)',
    book: [],
    slides: ['f6:28-58', 'f13:33-34'],
    exam: ['k26:4', 'd24:3'],
    points: [
      {
        id: 'mikroarkitektur',
        text: 'Forklare mikroarkitekturen til en flersykelprosessor (gjengi og forklare figur e.4.5.4).',
        answer: String.raw`Én ALU og ett felles minne for instruksjoner og data, gjenbrukt over flere sykler. Mellomregistre (IR, MDR, A, B, ALUOut) holder verdiene mellom syklene. Steg: 1 henting (IR ← Mem[PC], PC ← PC + 4), 2 dekoding og registerlesing (og grenmål beregnes spekulativt), 3 utføring / adresse / fullføre forgrening, 4 minneaksess eller fullføre R-type, 5 tilbakeskriving for load.`,
        said: String.raw`Han gikk gjennom add sykel for sykel (F6 foil 32–42) og så tilstandsmaskinen for add (foil 45–55). Flersykel er «den første arkitekturen vi ser på som faktisk er i bruk», fordi den kan bli veldig liten.`,
        slides: ['f6:30-42', 'f6:57'],
        exam: ['k26:4', 'd24:3'],
      },
      {
        id: 'tilstandsmaskin',
        text: 'Forklare hvorfor kontrollenheten til flersykelprosessoren blir en tilstandsmaskin.',
        answer: String.raw`Samme instruksjon trenger ulike kontrollsignaler i ulike sykler, og hvilken sykel vi er i, må huskes. Kontrollen må derfor ha tilstand: neste tilstand avhenger av nåværende tilstand og opcode.`,
        slides: ['f6:43-44'],
      },
      {
        id: 'kontrollord-tilstand',
        text: 'Beskrive sammenhengen mellom kontrollordet og tilstanden i tilstandsmaskinen.',
        answer: String.raw`Hver tilstand (node) gir ett kontrollord: signalene for den sykelen (Moore-maskin). Kantene sier hvilken tilstand som kommer neste sykel, og der det er flere kanter, velger opcode.`,
        said: String.raw`«Tilstanden gir kontrollordet!» er en egen foil (F6 foil 46).`,
        slides: ['f6:44-46'],
        exam: ['k26:4', 'd24:3'],
      },
      {
        id: 'fordeler',
        text: 'Beskrive fordeler og ulemper ved flersykelprosessoren sammenlignet med enkeltsykelprosessoren.',
        answer: String.raw`| | CPI | Sykeltid | Areal | Kompleksitet |
|---|---|---|---|---|
| Enkeltsykel | lav (1) | høy | lav | lav |
| Flersykel | høy (3–5) | lav | lavere | litt høyere |
| Samlebånd | lav til lavere | lav til lavere | lav til høy | middels til høy |

Flersykel: kortere klokkeperiode og gjenbruk av enheter (mindre areal), og instruksjoner bruker bare de syklene de trenger. Ulempe: høy CPI, ekstra registre og mer komplisert kontroll. Ytelsen er fortsatt dårlig.`,
        said: String.raw`Tabellen er fra ønskereprisen (G4, F13 foil 34) og F7 foil 12. Lær den, og forklar hver celle med Iron Law.`,
        slides: ['f6:57', 'f7:12', 'f13:34'],
      },
    ],
  },
  {
    id: 'T4.2',
    title: 'Sekvensiell logikk',
    topic: '4',
    chapters: 'A.8, A.10, A.11',
    book: ['A.36', 'A.37', 'A.38', 'A.39'],
    slides: ['e2:4-26', 'f6:19-27'],
    exam: ['d23:2', 'd22:2', 'd22:3', 'k22:2'],
    points: [
      {
        id: 'laaser',
        text: 'Beskrive oppførselen til SR-lås, D-lås og D-vippe.',
        answer: String.raw`**SR-lås** (to kryssede NOR): S setter, R nullstiller, S = R = 1 er udefinert. **D-lås**: Q følger D mens klokken er høy (transparent), holder når den er lav. **D-vippe**: to låser i serie, Q endres bare på klokkeflanken. Registre lages av vipper.`,
        said: String.raw`«Lås versus vippe» har et eget eksempel (E2 foil 13): låsen slipper gjennom endringer så lenge klokken er høy, vippen bare på flanken.`,
        slides: ['e2:6-13'],
      },
      {
        id: 'registerfil',
        text: 'Konstruere registre og registerfiler (gjengi og forklare figur A.8.8 og A.8.9).',
        answer: String.raw`Register = n D-vipper med felles klokke og skriveaktivering. **Lesing** (A.8.8): hver leseport er en stor mux som velger ett av registrene med registernummeret. **Skriving** (A.8.9): en dekoder på rd AND-et med RegWrite gir skriveaktivering til nøyaktig ett register, data går til alle.`,
        slides: ['e2:15-20'],
      },
      {
        id: 'tilstandsmaskin',
        text: 'Forklare hva en tilstandsmaskin er og hvordan den implementeres i maskinvare (figur A.10.3).',
        answer: String.raw`Tilstandsregister (vipper) + kombinatorisk logikk for neste tilstand (fra tilstand og innganger) + kombinatorisk logikk for utganger. Eksempelet er trafikklyset.`,
        slides: ['e2:21-25'],
      },
      {
        id: 'kritisk-sti',
        text: 'Forklare funksjonen til klokkesignalet og begrepet «kritisk sti».',
        answer: String.raw`Klokken bestemmer når tilstandselementer oppdateres, så alt endres synkront. Mellom to registre må signalet rekke gjennom vippen og all kombinatorisk logikk og være stabilt i setup-tiden før neste flanke. Den lengste slike veien er den **kritiske stien**, og den bestemmer minste klokkeperiode.`,
        said: String.raw`Quiz i F6 (foil 23–27): finn kritisk sti i enkeltsykelprosessoren. Det er load: instruksjonsminne → registerfil → ALU → dataminne → mux → registerfil. Hans argument for flersykel og samlebånd.`,
        slides: ['e2:14', 'f6:21-27'],
      },
    ],
  },
]
