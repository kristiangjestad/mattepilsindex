import type { Goal } from './types'

export const goalsT1T2: Goal[] = [
  {
    id: 'T1.1',
    title: 'Datamaskintyper og de 7 store ideene',
    topic: '1',
    chapters: '1.1–1.2',
    book: ['1.1', '1.2'],
    slides: ['f1:32-38'],
    exam: [],
    points: [
      {
        id: 'typer',
        text: 'Kjenne til de 7 datamaskintypene og deres viktigste egenskaper.',
        answer: String.raw`Ultralaveffekt-systemer, innvevde systemer, mobiltelefoner, bærbare, stasjonære, servere, datasentre/superdatamaskiner. Det som skiller dem: effektforbruk, ytelse, kostnad og om de kjører én fast oppgave (innvevd) eller mange brukere (server). Effekt spenner over ca. 12 størrelsesordener.`,
        said: String.raw`Lista står på foil 35. Poenget han trakk fram var spennvidden: effektforbruket varierer med 12 størrelsesordener og ytelsen nesten like mye (Frontier ~1,2 EFlop/s mot ~60 Miop/s for et innvevd system).`,
        slides: ['f1:35', 'f1:37'],
      },
      {
        id: 'ideer',
        text: 'Kjenne til de 7 store ideene i datamaskinarkitektur.',
        answer: String.raw`1. Abstraksjon
2. Gjør det vanlige tilfellet raskt
3. Ytelse gjennom parallellitet
4. Ytelse gjennom samlebånd
5. Ytelse gjennom prediksjon
6. Hierarki av minner
7. Pålitelighet gjennom redundans

Kunne gi ett eksempel på hver fra pensum (f.eks. hurtigbuffer = hierarki, forgreningsprediksjon = prediksjon).`,
        said: String.raw`Abstraksjon er ideen han kommer tilbake til gjennom hele emnet: «Forstå nok, men tål at du ikke forstår alt.»`,
        slides: ['f1:38', 'f1:50'],
      },
      {
        id: 'prefiks',
        text: 'Beskrive størrelser med rett prefiks (for eksempel GB og GiB).',
        answer: String.raw`Desimal: k = $10^3$, M = $10^6$, G = $10^9$. Binær: Ki = $2^{10}$ = 1024, Mi = $2^{20}$, Gi = $2^{30}$. 1 GiB ≈ 1,074 GB. Minne og hurtigbuffer oppgis i binære prefiks (4 KiB side, 32 KiB L1).`,
        slides: ['f1:33'],
      },
    ],
  },
  {
    id: 'T1.2',
    title: 'Under overflaten',
    topic: '1',
    chapters: '1.3–1.5',
    book: ['1.3', '1.11'],
    slides: ['f1:39-48'],
    exam: [],
    points: [
      {
        id: 'programvare',
        text: 'Kjenne rollen til applikasjonsprogramvare og systemprogramvare, herunder operativsystemet og kompilatoren.',
        answer: String.raw`Systemprogramvare ligger mellom applikasjonen og maskinvaren. **Operativsystemet** håndterer I/O, tildeler minne og lagring og beskytter programmer fra hverandre. **Kompilatoren** oversetter høynivåspråk til assembly/maskinkode.`,
        slides: ['f1:41'],
      },
      {
        id: 'komponenter',
        text: 'Beskrive de fem hovedkomponentene i en datamaskin.',
        answer: String.raw`Inndata, utdata, minne, **datasti** og **kontrollenhet** (de to siste er prosessoren).`,
        slides: ['f1:42'],
      },
      {
        id: 'lagret-program',
        text: 'Forklare prinsippet om lagrede program.',
        answer: String.raw`Instruksjoner og data er begge tall og ligger i samme minne. Det er tolkningen som avgjør om et tall er en instruksjon eller data. Derfor kan programmer distribueres som binærfiler til maskiner med samme instruksjonssett.`,
        said: String.raw`Figuren «Prinsippet om lagrede program» (prosessor, minne, I/O) åpner nesten hver forelesning som kart over hvor i maskinen dere er. Lær den som rammen for hele emnet.`,
        slides: ['f1:43', 'f3:13'],
      },
      {
        id: 'ic',
        text: 'Gjengi produksjonsprosessen for integrerte kretser.',
        answer: String.raw`Silisiumblokk → skjæres til wafere → mønstres i 20–40 prosesssteg → testes (feil brikker merkes) → kuttes til dies → pakkes → testes igjen. Utbyttet (yield) faller med diestørrelsen, så store brikker koster mer enn proporsjonalt.`,
        said: String.raw`Transistoren er «en strømstyrt bryter», og hvert bytte koster tid og energi (dynamisk energiforbruk). Det knytter dette til T1.3.`,
        slides: ['f1:47-48'],
      },
    ],
  },
  {
    id: 'T1.3',
    title: 'Ytelse',
    topic: '1',
    chapters: '1.6, 1.7, 1.8, 1.9',
    book: ['1.6', '1.7', '1.9'],
    slides: ['f2:4-20'],
    exam: ['k26:5.5', 'd24:5.4'],
    points: [
      {
        id: 'metrikker',
        text: 'Kjenne til de viktigste ytelsesmetrikkene i datamaskinarkitektur.',
        answer: String.raw`Kjøretid (s), gjennomstrømning (arbeid/s), klokkefrekvens og -periode, CPI og IPC, instruksjonsantall, effekt (W) og energi (J). Ytelse = 1 / kjøretid.`,
        said: String.raw`Han siterer: «the only complete and reliable measure of computer performance is time». Klokkefrekvens eller CPI alene sier ingenting.`,
        slides: ['f2:7', 'f2:10-11'],
      },
      {
        id: 'kjoretid',
        text: 'Forklare forskjellen på kjøretid og gjennomstrømning og velge den mest hensiktsmessige for gitte arkitekturoppgaver.',
        answer: String.raw`Kjøretid: tid fra start til slutt for én jobb (lavere er bedre, brukeren av en PC bryr seg). Gjennomstrømning: jobber per tidsenhet (høyere er bedre, server og GPU bryr seg). Samlebånd og flere kjerner øker gjennomstrømning uten å korte ned hver enkelt jobb.`,
        said: String.raw`Flyquizen (foil 6) var hans eksempel: hvilket fly er «best» avhenger av om du måler tid for én passasjer eller passasjerer per time.`,
        slides: ['f2:6-7'],
      },
      {
        id: 'iron-law',
        text: 'Forklare «The Iron Law» og bruke den til å forutsi hvordan endringer i arkitekturen påvirker kjøretid.',
        answer: String.raw`$$T = IC \cdot CPI \cdot t_{klokke} = \frac{IC \cdot CPI}{f}$$

Forbedring for metrikker der lavere er bedre: $f = u/n - 1$. Endringer trekker ofte i hver sin retning: et enklere ISA kan øke IC, et dypere samlebånd senker $t_{klokke}$ men kan øke CPI.`,
        said: String.raw`Han lærte bort to formler for forbedring og var nøye på forskjellen: «høyere er bedre» bruker $(n-u)/u$, «lavere er bedre» bør inverteres først ($u/n - 1$), ellers får du hvor mye *mindre* tallet ble. Quizene på foil 12–15 er nettopp dette. Iron Law er rammen han bruker for å sammenligne enkeltsykel, flersykel og samlebånd senere.`,
        slides: ['f2:11-15', 'f4:4'],
        exam: ['k26:5.5', 'd24:5.4'],
      },
      {
        id: 'effekt',
        text: 'Kjenne til hvordan spenning og klokkefrekvens påvirker effektforbruk og strømforbruk.',
        answer: String.raw`$$P_{dyn} \propto \tfrac12 C V^2 f$$ Energi = effekt · tid. Høyere ytelse gir typisk høyere effekt, ikke lineært. Spenning inngår i andre potens, så lavere spenning sparer mest. Effektveggen er grunnen til at klokkefrekvensen sluttet å øke (T1.4).`,
        said: String.raw`Foil 16: to maskiner kan bruke samme energi (6 s × 2 W = 4 s × 3 W = 12 J). Skill energi (J, per jobb) fra effekt (W).`,
        slides: ['f2:16-17'],
      },
      {
        id: 'benchmark',
        text: 'Vite hva en testprogramsamling er og hvorfor de brukes.',
        answer: String.raw`En samling ekte programmer som representerer arbeidslasten en maskin skal kjøre (SPEC CPU, MLPerf, TPC). De gir ett tall å sammenligne på og forteller hva «det vanlige tilfellet» er.`,
        slides: ['f2:18-19'],
      },
    ],
  },
  {
    id: 'T1.4',
    title: 'Parallelle datamaskiner',
    topic: '1',
    chapters: '1.8, 1.11',
    book: ['1.10', '1.16'],
    slides: ['f2:21-27'],
    exam: [],
    points: [
      {
        id: 'flerkjerne',
        text: 'Vite hvorfor stort sett alle datamaskiner i dag har mer enn én prosessorkjerne.',
        answer: String.raw`Effektveggen: klokkefrekvensen kan ikke økes uten at effekten (og varmen) blir for høy, og parallellitet mellom instruksjoner i én kjerne er stort sett utnyttet. Videre ytelse må komme fra parallellitet mellom tråder og programmer, altså flere kjerner.`,
        said: String.raw`Grafen på foil 23 viser skiftet: først primært instruksjonsparallellitet, så tråd- og applikasjonsparallellitet. Han tar det opp igjen i F11 (foil 30).`,
        slides: ['f2:23-24', 'f11:30'],
      },
      {
        id: 'amdahl',
        text: 'Bruke Amdahls lov til å analysere ytelsesforbedring i datamaskiner.',
        answer: String.raw`$$T_{ny} = \frac{T_{påvirket}}{\text{forbedring}} + T_{upåvirket}$$

Gevinsten er alltid begrenset av det du ikke forbedrer. Mål først, optimaliser det vanlige tilfellet.`,
        said: String.raw`Quizen hans (foil 26–27): 100 s totalt, multiplikasjon 20 s, addisjon 30 s, inndata 1 s. 2× på addisjon gir mest (85 s), og å fjerne inndata gir nesten ingenting. «Ikke glem Amdahls lov» står på oppsummeringen.`,
        slides: ['f2:25-27', 'f2:49'],
      },
    ],
  },
  {
    id: 'T2.1',
    title: 'Instruksjoner',
    topic: '2',
    chapters: '2.1–2.7',
    book: ['2.1', '2.2', '2.3', '2.4', '2.12', '2.13'],
    slides: ['f2:28-39', 'f3:4-20'],
    exam: ['k26:1', 'd25:1', 'k25:1', 'd24:1', 'k24:1', 'd22:11'],
    points: [
      {
        id: 'designprinsipper',
        text: 'Kjenne til de tre designprinsippene for instruksjonssettdesign og deres motivasjon.',
        answer: String.raw`1. **Regelmessighet forenkler**: alle aritmetiske instruksjoner har én operasjon og tre operander, og like felt ligger på samme bit. Gir enkel dekoding.
2. **Mindre er raskere**: få registre (32) gir kort aksesstid og dermed kort klokkeperiode.
3. **Gode løsninger krever gode kompromiss**: alle instruksjoner er 32 bit, men det trengs flere formater (R, I, S, U …) for å få plass til konstanter.`,
        said: String.raw`Han knytter formatene til Iron Law (F3 foil 12): jo likere formatene er, jo enklere dekoding, men for begrensede formater øker instruksjonsantallet.`,
        slides: ['f2:33-34', 'f3:8', 'f3:12', 'f3:54'],
      },
      {
        id: 'hoynivaa',
        text: 'Oversette fra et høynivåspråk til assemblyinstruksjoner (og omvendt).',
        answer: String.raw`Tildel variabler til registre, last tabellelementer med \`lw\` (adresse = base + 4·indeks), regn i registre, lagre med \`sw\`. if/else blir \`bne\`/\`beq\` over den ene grenen og \`jal x0\` over den andre. Løkker: test og hopp tilbake.`,
        said: String.raw`Han demonstrerte i Ripes: f = (g + h) − (i + j), g = h + A[0] + A[1] og if/else. «Dette får dere øve mye på i de praktiske øvingene.»`,
        slides: ['f2:35', 'f2:39', 'f3:19-20'],
        exam: ['k26:1', 'd25:1'],
      },
      {
        id: 'maskinkode',
        text: 'Oversette fra assemblyinstruksjoner til maskinkode (og omvendt).',
        answer: String.raw`Finn formatet på Reference Card, plasser opcode [6:0], rd [11:7], funct3 [14:12], rs1 [19:15], rs2 [24:20], funct7 [31:25]. Konstanten i toerkomplement. S-type deler imm i [31:25] og [11:7]. B-type stokker imm[12|10:5|4:1|11], og avviket er i byte fra instruksjonens egen PC.`,
        said: String.raw`Fire av fire sett med dagens pensum har denne oppgaven, alltid som oppgave 1. Bruk tabellen i oppgaven hvis den er gitt.`,
        slides: ['f3:6-11'],
        exam: ['k26:1', 'd25:1', 'k25:1', 'd24:1'],
      },
      {
        id: 'formater',
        text: 'Kjenne til instruksjonsformatene i RISC-V og forklare hvorfor de er definert slik de er.',
        answer: String.raw`R (tre registre), I (to registre + 12-bit konstant: addi, lw, jalr), S (lagring: konstanten delt så rs1/rs2 står fast), B/SB (forgrening), U (20-bit øvre konstant: lui, auipc), J/UJ (jal). Felt som betyr det samme står på samme bit, så registerfila kan leses før instruksjonen er dekodet. Fortegnsbiten for konstanten er alltid bit 31.`,
        said: String.raw`«Feltene som betyr det samme bruker så langt det er mulig samme bit» (F3 foil 11). Det er svaret på «hvorfor» for S- og B-formatet.`,
        slides: ['f3:7-11'],
      },
      {
        id: 'kontrollflyt',
        text: 'Forstå hvordan instruksjoner lagres i minnet og hvordan dette utnyttes til å implementere kontrollflyt.',
        answer: String.raw`Hver instruksjon har en adresse, og PC peker på den som utføres. Neste instruksjon er PC + 4. En forgrening skriver et nytt mål til PC (PC-relativt), og \`jal\` lagrer returadressen PC + 4 i rd. Betingede (\`beq\`, \`bne\`, \`blt\` …) og ubetingede (\`jal\`, \`jalr\`) hopp.`,
        said: String.raw`Oppsummeringen hans: forgrening, funksjonskall, rekursjon og dynamisk linking utnytter alle at hver instruksjon ligger på en bestemt adresse.`,
        slides: ['f3:16-18', 'f3:54'],
      },
    ],
  },
  {
    id: 'T2.2',
    title: 'Heltall og logiske operasjoner',
    topic: '2',
    chapters: '2.4, 2.6',
    book: ['2.10', '2.11'],
    slides: ['f2:40-47', 'e1:3-15'],
    exam: ['k26:1', 'd25:1'],
    points: [
      {
        id: 'talsystem',
        text: 'Representere heltall binært og heksadesimalt og oversette mellom disse og desimaltall.',
        answer: String.raw`Verdi = Σ siffer · grunntall^posisjon. Ett heks-siffer = fire bit, så grupper binærtallet i firere fra høyre. 0x2B = 0010 1011 = 43.`,
        slides: ['e1:5-8'],
      },
      {
        id: 'toerkomplement',
        text: 'Representere negative heltall på toerkomplementform og oversette til og fra desimal.',
        answer: String.raw`MSB har vekt $-2^{n-1}$. Negér: inverter alle bit og legg til 1. 8 bit: −5 = 1111 1011. Område for n bit: $-2^{n-1}$ til $2^{n-1}-1$.`,
        said: String.raw`Han viser «to triks» i E1 (foil 13): invertér og legg til 1, og at mange ledende 1-ere bare betyr et lite negativt tall.`,
        slides: ['f2:45', 'e1:10-14'],
      },
      {
        id: 'fortegnsutvidelse',
        text: 'Forstå hvorfor fortegnsutvidelse av et tall på toerkomplementform beholder samme tallverdi.',
        answer: String.raw`Kopier fortegnsbiten inn i de nye bitene. For negative tall: hver ny 1-er legger til $2^k$ og den nye MSB trekker fra $2^{k+1}$, så summen blir uendret. Dette er det ImmGen gjør med konstanter, og forskjellen på \`lb\` og \`lbu\`.`,
        slides: ['e1:15'],
      },
      {
        id: 'overflyt',
        text: 'Vite hva overflyt er og når det oppstår.',
        answer: String.raw`Resultatet får ikke plass i antall bit. Ved fortegnsaddisjon: to positive gir negativt eller to negative gir positivt. Positivt + negativt kan aldri gi overflyt. Ved subtraksjon: A − B med ulike fortegn. Uten fortegn: mente ut av MSB.`,
        said: String.raw`«Når vi legger sammen et positivt og et negativt tall kan vi ikke få overflyt, fordi resultatet alltid er nærmere null enn operandene» (F5 foil 10). Hvordan overflyt håndteres, er opp til programmet, OS og språket.`,
        slides: ['f2:44', 'f5:10-11'],
      },
      {
        id: 'logiske',
        text: 'Utføre logiske operasjoner på binære tall, inkludert bitvis AND og OR samt logisk og aritmetisk bitskifting.',
        answer: String.raw`AND maskerer bit, OR setter bit, XOR med 1 snur bit. \`sll\` ganger med $2^k$. \`srl\` fyller med 0 (uten fortegn), \`sra\` kopierer fortegnsbiten (deling av fortegnstall, runder mot −∞).`,
        slides: ['f2:47'],
      },
    ],
  },
  {
    id: 'T2.3',
    title: 'Funksjonskall',
    topic: '2',
    chapters: '2.8',
    book: ['2.30', '2.31', '2.32'],
    slides: ['f3:21-38'],
    exam: [],
    points: [
      {
        id: 'kallkonvensjon',
        text: 'Vite hvilke oppgaver som skal utføres ved et funksjonskall og forklare konseptet kallkonvensjon.',
        answer: String.raw`Seks steg: legg parametere i a0–a7, overfør kontroll (\`jal ra\`), alloker ressurser (stakkramme), gjør jobben, legg returverdi i a0/a1, returner (\`jalr x0, 0(ra)\`). Kallkonvensjonen sier hvilke registre som bevares: s0–s11 og sp må den kalte bevare (lagres på stakken hvis brukt), t0–t6 og a0–a7 kan endres. ra må lagres av en funksjon som selv kaller andre.`,
        said: String.raw`Han viste rekursjon steg for steg på stakken med Compiler Explorer (foil 29–38). Øvingsforelesning Ø3 og Ø4 går gjennom det samme i praksis.`,
        slides: ['f3:23', 'f3:25-29'],
      },
      {
        id: 'minnekart',
        text: 'Kjenne RISC-V minnekartet (kunne gjengi og forklare figur 2.13).',
        answer: String.raw`Fra lav til høy adresse: reservert, **text** (koden), **static data** (globale variabler, gp peker inn), **heap** (malloc/new, vokser oppover), ledig, **stack** (vokser nedover fra toppen, sp). Møtes stakk og heap: stack overflow.`,
        slides: ['f3:24'],
      },
      {
        id: 'statisk-dynamisk',
        text: 'Forstå forskjellen på statiske og dynamiske data.',
        answer: String.raw`Statisk = bestemt når programmet kompileres (globale variabler, i static data). Dynamisk = bestemt mens programmet kjører (heap via malloc, og stakkrammer).`,
        said: String.raw`Merk at foilen hans kaller argumenter, lagrede registre og lokale variabler i en funksjon for data som «bruker stakken» (foil 25): de allokeres og frigjøres ved hvert kall.`,
        slides: ['f3:24-25'],
      },
    ],
  },
  {
    id: 'T2.4',
    title: 'Instruksjoner, diverse',
    topic: '2',
    chapters: '2.9–2.10, 2.12',
    book: ['2.22', '2.34'],
    slides: ['f3:39-51'],
    exam: [],
    points: [
      {
        id: 'tekst',
        text: 'Kjenne til hvordan tekst representeres i en datamaskin.',
        answer: String.raw`Tegn er tall: ASCII 8 bit per tegn, Unicode typisk 16 bit (UTF-16) eller variabel lengde (UTF-8). RISC-V har \`lbu\`/\`sb\` og \`lhu\`/\`sh\` for byte og halvord.`,
        slides: ['f3:41'],
      },
      {
        id: 'store-konstanter',
        text: 'Vite hvordan vi håndterer store konstanter og (unngår) lange hopp (PC-relativ adressering).',
        answer: String.raw`32-bit konstant: \`lui\` legger 20 bit øverst, \`addi\` de 12 nederst. Er bit 11 av den nedre delen 1, blir addi-konstanten negativ, så øvre del må økes med 1. Hopp er PC-relative (de fleste mål er nær). Langt hopp: \`auipc\` + \`jalr\`.`,
        said: String.raw`Eksempelet hans: \`lui x1, 0xababa\` og \`addi x1, x1, 0x789\` gir 0xababa789 (foil 42). Bonus fra foil 43: \`auipc rd, 0\` legger PC i rd.`,
        slides: ['f3:42-43'],
      },
      {
        id: 'adressemodi',
        text: 'Forklare RISC-Vs fire adressemodi.',
        answer: String.raw`1. Konstant (immediate): operanden står i instruksjonen (\`addi\`).
2. Register: operandene er registre (\`add\`).
3. Grunnadresse (base + forskyvning): \`lw x5, 8(x4)\`.
4. PC-relativ: grenmål = PC + konstant (\`beq\`, \`jal\`, \`auipc\`).`,
        slides: ['f3:44'],
      },
      {
        id: 'oppstart',
        text: 'Forklare skrittene i oversettelse og oppstart av programmer (gjengi og forklare figur 2.20).',
        answer: String.raw`C-program → **kompilator** → assembly → **assembler** (bytter ut pseudoinstruksjoner, lager objektfil med symboltabell og relokasjonsinfo) → **linker** (slår sammen objektfiler og bibliotek, løser adresser) → kjørbar fil → **loader** (leser inn i minnet, setter opp stakk og argumenter, hopper til start). Dynamisk linking laster bibliotek ved første kall i stedet for å kopiere dem inn.`,
        said: String.raw`Han tok med krysskompilering og pseudoinstruksjoner på figuren, og forskjellen statisk/dynamisk linking (foil 47–51).`,
        slides: ['f3:46-51'],
      },
    ],
  },
]
