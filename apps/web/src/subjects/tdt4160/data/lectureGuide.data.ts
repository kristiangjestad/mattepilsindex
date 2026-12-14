// Laget av scripts/lectureguide.ts. Ikke rediger for hånd: rett i analysefilene og kjør skriptet igjen.
import type { Guide } from './lectureGuide'

export const guides: Record<string, Guide> = {
  "f1-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Hva gjør en datamaskin?"
      },
      {
        "t": 193,
        "title": "Forkunnskaper og digitalteknikk"
      },
      {
        "t": 324,
        "title": "Fra elektronikk til applikasjoner"
      },
      {
        "t": 518,
        "title": "Matrismultiplikasjon med og uten NumPy"
      },
      {
        "t": 805,
        "title": "Pensum og den kvantitative metoden"
      },
      {
        "t": 1058,
        "title": "Semesterplan og øvingsopplegg"
      },
      {
        "t": 1380,
        "title": "KI og egen problemløsning"
      },
      {
        "t": 1571,
        "title": "Fagstaben og KI på kanten"
      },
      {
        "t": 1790,
        "title": "Forum og veiledning på sal"
      },
      {
        "t": 2104,
        "title": "Hvorfor bruke forumet?"
      },
      {
        "t": 2259,
        "title": "Øving og eksamensforberedelser"
      },
      {
        "t": 2446,
        "title": "Slik leser du læreboka"
      }
    ],
    "moments": [
      {
        "topic": "1",
        "goal": "T1.2",
        "t": 33,
        "what": "Program, inndata og energi gir utdata og varme"
      },
      {
        "topic": "1",
        "goal": "T1.2",
        "t": 324,
        "what": "Fra analoge spenninger til digital logikk og mikroarkitektur"
      },
      {
        "topic": "1",
        "goal": "T1.2",
        "t": 422,
        "what": "Kompilatoren og operativsystemet har ulike oppgaver"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 551,
        "what": "Kjøretid for egen matrismultiplikasjon sammenlignet med NumPy"
      },
      {
        "topic": "1",
        "goal": "T1.1",
        "t": 996,
        "what": "Målinger viser hvilke instruksjoner det lønner seg å optimalisere"
      },
      {
        "topic": "1",
        "goal": "T1.1",
        "t": 1665,
        "what": "Beregningsspekteret fra batteridrevne enheter til datasentre"
      }
    ],
    "cards": [
      {
        "topic": "1",
        "t": 354,
        "front": "Hvordan forenkler digital logikk beskrivelsen av en ledning?",
        "back": "Vi tolker spenningsnivåene som to logiske verdier, 0 og 1. Da kan vi beskrive kretsens funksjon uten å følge hver liten spenningsendring."
      },
      {
        "topic": "1",
        "t": 387,
        "front": "Hva skiller mikroarkitektur fra det foreleseren kaller makroarkitektur?",
        "back": "Mikroarkitekturen beskriver hvordan for eksempel en prosessor er bygd opp innvendig. Makroarkitekturen beskriver hvordan større deler som prosessorer og minnesystem settes sammen."
      },
      {
        "topic": "1",
        "t": 422,
        "front": "Hva gjør kompilatoren, og hva gjør operativsystemet?",
        "back": "Kompilatoren oversetter høynivåkode til instruksjoner. Operativsystemet tilbyr fellestjenester som ellers måtte bygges inn i hvert program."
      },
      {
        "topic": "1",
        "t": 644,
        "front": "Hva illustrerer tidsforskjellen mellom NumPy og den enkle matrisemultiplikasjonen?",
        "back": "To programmer kan beregne samme resultat og likevel bruke svært ulik tid. For store matriser brukte den enkle varianten nesten to minutter og NumPy rundt et tidels sekund. Implementasjonen avgjør hvor godt programmet utnytter maskinvaren."
      },
      {
        "topic": "1",
        "t": 996,
        "front": "Hvordan bruker man den kvantitative metoden til å velge hva som skal optimaliseres?",
        "back": "Mål kjøretiden, finn hvor tiden går og undersøk hvilke instruksjoner som brukes ofte. Prioriter det vanlige tilfellet. En avansert instruksjon som nesten aldri brukes, gir liten gevinst."
      },
      {
        "topic": "1",
        "t": 1695,
        "front": "Hvor utføres beregningene ved KI på kanten?",
        "back": "På eller nær enheten som samler inn dataene. Utfordringen er å få plass til beregningene innenfor energibudsjettet til en liten enhet."
      }
    ],
    "examTips": [
      {
        "t": 1189,
        "text": "Alle teoriøvinger og praktiske øvinger må være godkjent for å gå opp til eksamen."
      },
      {
        "t": 1315,
        "text": "Teoriøvingene trener på det du skal kunne vise på eksamen. Bruk tid på å løse dem selv."
      },
      {
        "t": 1536,
        "text": "Du må kunne løse oppgavene uten en språkmodell på eksamen."
      },
      {
        "t": 2385,
        "text": "Forelesninger og begge øvingsseriene er lagt opp mot samme mål som eksamen. Å se forelesningene alene er neppe nok for et godt resultat."
      }
    ]
  },
  "f1-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Kvalitetssikring og referansegruppe"
      },
      {
        "t": 151,
        "title": "Læringsmål og oppgaver"
      },
      {
        "t": 338,
        "title": "Fra ultralaveffekt til superdatamaskiner"
      },
      {
        "t": 684,
        "title": "Kjøretid og gjennomstrømning"
      },
      {
        "t": 878,
        "title": "Quiz om effektforbruk"
      },
      {
        "t": 1320,
        "title": "Desimale og binære prefikser"
      },
      {
        "t": 1446,
        "title": "De sju store ideene"
      },
      {
        "t": 1664,
        "title": "Fra høynivåkode til maskinkode"
      },
      {
        "t": 1755,
        "title": "Hovedkomponentene og lagret program"
      },
      {
        "t": 1879,
        "title": "Inni en iPhone og en Pentium"
      },
      {
        "t": 2129,
        "title": "Fra silisium til ferdig brikke"
      },
      {
        "t": 2345,
        "title": "Oppsummering om abstraksjon"
      }
    ],
    "moments": [
      {
        "topic": "1",
        "goal": "T1.1",
        "t": 398,
        "what": "Ultralaveffekt og innvevde systemer forklart med hverdagsutstyr"
      },
      {
        "topic": "1",
        "goal": "T1.4",
        "t": 619,
        "what": "Værberegninger krever rask kommunikasjon mellom prosessorer"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 717,
        "what": "Nettsøk illustrerer forskjellen mellom svartid og gjennomstrømning"
      },
      {
        "topic": "1",
        "goal": "T1.1",
        "t": 1222,
        "what": "Lav gjennomsnittseffekt gir sensorer lang batteritid"
      },
      {
        "topic": "1",
        "goal": "T1.1",
        "t": 1320,
        "what": "Kilobyte og kibibyte bygger på ulike potenser"
      },
      {
        "topic": "1",
        "goal": "T1.1",
        "t": 1478,
        "what": "Abstraksjon skjuler detaljer på hvert nivå"
      },
      {
        "topic": "1",
        "goal": "T1.1",
        "t": 1601,
        "what": "Kostnaden ved feil avgjør om prediksjon lønner seg"
      },
      {
        "topic": "1",
        "goal": "T1.2",
        "t": 1694,
        "what": "Kompilator og assembler oversetter programmet i to trinn"
      },
      {
        "topic": "1",
        "goal": "T1.2",
        "t": 1817,
        "what": "Prosessoren henter både instruksjoner og data fra minnet"
      },
      {
        "topic": "1",
        "goal": "T1.2",
        "t": 2191,
        "what": "Produksjon, testing og oppdeling av en silisiumskive"
      }
    ],
    "cards": [
      {
        "topic": "1",
        "t": 619,
        "front": "Hvorfor trenger en superdatamaskin for værberegninger både høy båndbredde og lav latens?",
        "back": "Mange prosessorer regner på hver sin del av været. Når de utveksler data og synkroniserer, må de kunne overføre mye informasjon raskt og med kort ventetid."
      },
      {
        "topic": "1",
        "t": 747,
        "front": "Hvordan måler du svartid og gjennomstrømning for en søketjeneste?",
        "back": "Svartid er tiden fra ett søk sendes til svaret kommer. Gjennomstrømning er antall søk tjenesten fullfører per tidsenhet."
      },
      {
        "topic": "1",
        "t": 1320,
        "front": "Hvor mange byte er 1 kB og 1 KiB?",
        "back": "1 kB er $10^3 = 1000$ byte. 1 KiB er $2^{10} = 1024$ byte. Toerpotenser oppstår naturlig når vi teller mulige binære adresser."
      },
      {
        "topic": "1",
        "t": 1478,
        "front": "Hvordan bruker du abstraksjon når du leser et blokkdiagram?",
        "back": "Du ser på hva en blokk gjør og hvordan den henger sammen med andre blokker. Når du trenger flere detaljer, kan du åpne blokken og studere et nytt diagram."
      },
      {
        "topic": "1",
        "t": 1601,
        "front": "Når lønner det seg for prosessoren å gjette hva som skjer videre?",
        "back": "Gevinsten ved riktige prediksjoner må samlet være større enn kostnaden ved å rette opp feil. Både treffsannsynlighet og kostnad per feil teller."
      },
      {
        "topic": "1",
        "t": 1694,
        "front": "Hva gjør henholdsvis kompilatoren og assembleren i eksemplet?",
        "back": "Kompilatoren oversetter høynivåkode til assemblykode. Assembleren koder instruksjonene som bitmønstre maskinen kan utføre."
      },
      {
        "topic": "1",
        "t": 1817,
        "front": "Hva går prinsippet om lagret program ut på?",
        "back": "Minnet inneholder både instruksjoner og data. Prosessoren henter instruksjoner, utfører operasjonene på data og kan skrive resultatene tilbake til minnet."
      },
      {
        "topic": "1",
        "t": 2253,
        "front": "Hvorfor blir andelen fungerende brikker gjerne lavere når brikkearealet øker?",
        "back": "En større brikke dekker mer av silisiumskiven. Ved samme tetthet av produksjonsfeil øker sannsynligheten for at en feil rammer akkurat den brikken."
      }
    ],
    "examTips": [
      {
        "t": 273,
        "text": "Oversikten over læringsmål på Canvas kobler temaene til eksamensoppgaver. Vær kritisk til tallfasiten for lærebokoppgavene, som kan inneholde feil."
      }
    ]
  },
  "f2-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Repetisjon av lagret program"
      },
      {
        "t": 192,
        "title": "Ytelsesmål for fly og datamaskiner"
      },
      {
        "t": 537,
        "title": "Quiz om kjøretid og gjennomstrømning"
      },
      {
        "t": 746,
        "title": "Raskere eller flere prosessorer"
      },
      {
        "t": 1056,
        "title": "Klokkeperiode og klokkefrekvens"
      },
      {
        "t": 1183,
        "title": "Kjøretidsformelen og CPI"
      },
      {
        "t": 1492,
        "title": "Sammenligning av IPC"
      },
      {
        "t": 1661,
        "title": "Raskere eller kortere kjøretid?"
      },
      {
        "t": 2065,
        "title": "Energi, effekt og effektivitet"
      },
      {
        "t": 2344,
        "title": "Varme begrenser klokkefrekvensen"
      },
      {
        "t": 2514,
        "title": "Testprogramsamlinger og matrismultiplikasjon"
      }
    ],
    "moments": [
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 316,
        "what": "Valg av ytelsesmål avgjør hvilket fly som er best"
      },
      {
        "topic": "1",
        "goal": "T1.4",
        "t": 903,
        "what": "Flere prosessorer kan gi ressurskonkurranse mellom uavhengige programmer"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 1056,
        "what": "Fra klokkesignal til sykeltid og frekvens"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 1216,
        "what": "Kjøretidsformelen utledes og kontrolleres med enheter"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 1390,
        "what": "Vilkår for å sammenligne CPI direkte"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 1599,
        "what": "IPC øker fra 1,2 til 1,5"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 1731,
        "what": "Fire mot seks sekunder gir to ulike prosentsvar"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 2128,
        "what": "Arealet under effektkurven gir energien"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 2344,
        "what": "Spenning, frekvens og effekt i prosessorer"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 2546,
        "what": "SPEC CPU som eksempel på en representativ testprogramsamling"
      }
    ],
    "cards": [
      {
        "topic": "1",
        "t": 934,
        "front": "Hvorfor kan flere prosessorer gi høyere gjennomstrømning uten kortere kjøretid per jobb?",
        "back": "Flere uavhengige jobber kan kjøre samtidig selv om hver jobb gjør like mye arbeid som før. Konkurranse om delte ressurser kan til og med forlenge hver jobb."
      },
      {
        "topic": "1",
        "t": 1216,
        "front": "Hvordan beregnes kjøretid med «The Iron Law»?",
        "back": "$T = N \\cdot \\mathrm{CPI} \\cdot t_{\\text{sykel}} = N \\cdot \\mathrm{CPI}/f$. Her er $N$ antall utførte instruksjoner, CPI gjennomsnittlig antall sykler per instruksjon og $f$ klokkefrekvensen."
      },
      {
        "topic": "1",
        "t": 1390,
        "front": "Hva må holdes konstant for at CPI alene skal si hvilken maskin som kjører programmet raskest?",
        "back": "Begge må utføre like mange instruksjoner og ha samme sykeltid. Da gir lavere CPI kortere kjøretid. IPC er den inverse av CPI."
      },
      {
        "topic": "1",
        "t": 1599,
        "front": "A har IPC 1,5 og B har IPC 1,2. Hvor mye raskere er A ved likt instruksjonsantall og lik frekvens?",
        "back": "Bruk B som utgangspunkt. Den relative ytelsesøkningen er $(1{,}5-1{,}2)/1{,}2 = 0{,}25$. A er 25 % raskere."
      },
      {
        "topic": "1",
        "t": 1795,
        "front": "A bruker 4 sekunder og B bruker 6. Hvorfor er A 50 % raskere selv om tiden bare faller med en tredel?",
        "back": "Ytelse er invers kjøretid. Forholdet er $(1/4)/(1/6)=1{,}5$, altså 50 % høyere ytelse. Tidsreduksjonen er $(6-4)/6=1/3$."
      },
      {
        "topic": "1",
        "t": 2160,
        "front": "En jobb trekker 2 W i 6 sekunder. Hva skjer med energibruken hvis effekten dobles og tiden halveres?",
        "back": "Energien er arealet under effektkurven. Her gir både $2\\cdot 6$ og $4\\cdot 3$ samme energi på 12 J."
      },
      {
        "topic": "1",
        "t": 2344,
        "front": "Hvordan påvirker spenning og klokkefrekvens dynamisk effekt?",
        "back": "Ved samme aktivitet og kapasitans er $P_{\\text{dyn}} \\propto V^2 f$. Dobbel frekvens gir dobbel dynamisk effekt ved fast spenning. Dobbel spenning gir firedobbel dynamisk effekt ved fast frekvens."
      },
      {
        "topic": "1",
        "t": 2546,
        "front": "Hva prøver en testprogramsamling som SPEC CPU å representere?",
        "back": "En bestemt type arbeidslast. Ved å kjøre de samme utvalgte programmene på flere maskiner kan vi sammenligne hvordan maskinene håndterer denne typen arbeid."
      }
    ],
    "examTips": []
  },
  "f2-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Fra én kjerne til flere"
      },
      {
        "t": 245,
        "title": "Amdahls lov og måling"
      },
      {
        "t": 375,
        "title": "Raskere multiplikasjon og addisjon"
      },
      {
        "t": 734,
        "title": "Når innlesing tar null sekunder"
      },
      {
        "t": 875,
        "title": "Instruksjonssettet RISC-V"
      },
      {
        "t": 1034,
        "title": "Aritmetikk, registre og små konstanter"
      },
      {
        "t": 1222,
        "title": "To summer og differansen i Ripes"
      },
      {
        "t": 1445,
        "title": "Byteadresser og minneinstruksjoner"
      },
      {
        "t": 1679,
        "title": "Summering av tabellverdier i Ripes"
      },
      {
        "t": 2011,
        "title": "Tallsystemer, overflyt og toerkomplement"
      },
      {
        "t": 2325,
        "title": "Bitvis logikk og skift"
      },
      {
        "t": 2416,
        "title": "Oppsummering av ytelse og instruksjoner"
      }
    ],
    "moments": [
      {
        "topic": "1",
        "goal": "T1.4",
        "t": 164,
        "what": "Skalering krever jevn arbeidsdeling og lave administrasjonskostnader"
      },
      {
        "topic": "1",
        "goal": "T1.4",
        "t": 275,
        "what": "Amdahls lov setter en grense for optimalisering"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 568,
        "what": "Dobbelt så rask multiplikasjon sparer ti sekunder"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 668,
        "what": "Dobbelt så rask addisjon gir omtrent 18 prosent høyere ytelse"
      },
      {
        "topic": "1",
        "goal": "T1.4",
        "t": 782,
        "what": "Selv gratis innlesing gir bare én prosent forbedring"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1097,
        "what": "Hvorfor et stort registersett kan øke sykeltiden"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1222,
        "what": "Ripes viser to addisjoner fulgt av subtraksjon"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1616,
        "what": "Base og forskyvning gir adressen ved lesing og skriving"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1810,
        "what": "To naboord i en tabell lastes inn i registre"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 2174,
        "what": "Fire bit er for lite for 15 pluss 1"
      }
    ],
    "cards": [
      {
        "topic": "1",
        "t": 164,
        "front": "Hvorfor kan ytelsen flate ut selv om vi legger til prosessorer?",
        "back": "En skjev arbeidsfordeling får ferdige prosessorer til å vente på den siste. Arbeidet med å koordinere prosessorene kan også spise opp gevinsten."
      },
      {
        "topic": "1",
        "t": 568,
        "front": "Et program bruker 20 av 100 sekunder på multiplikasjon. Hvor mye raskere blir programmet hvis multiplikasjon går dobbelt så fort?",
        "back": "Multiplikasjon tar nå 10 sekunder. De øvrige 80 sekundene er uendret. Ytelsen øker med $100/90-1\\approx 11{,}1\\,\\%$."
      },
      {
        "topic": "1",
        "t": 782,
        "front": "Hva er maksimal gevinst av å optimalisere innlesing som tar 1 av 100 sekunder?",
        "back": "Selv om innlesingen tar null tid, gjenstår 99 sekunder. Ytelsen kan høyst øke med $100/99-1\\approx 1{,}01\\,\\%$. Dette er Amdahls lov i praksis."
      },
      {
        "topic": "2",
        "t": 1317,
        "front": "Hvordan beregner du $(15+10)-(5+1)$ når verdiene ligger i x5 til x8 i denne rekkefølgen?",
        "back": "`add x9, x5, x6` gir 25. `add x10, x7, x8` gir 6. `sub x11, x9, x10` gir 19 i x11."
      },
      {
        "topic": "2",
        "t": 1384,
        "front": "Hva skiller `add` fra `addi` i RV32I?",
        "back": "`add` leser begge tallene fra registre. `addi` legger en fortegnsutvidet 12-bits konstant fra instruksjonen til verdien i ett register. Begge skriver resultatet til et målregister."
      },
      {
        "topic": "2",
        "t": 1616,
        "front": "Hva havner i x9 etter `lw x9, 8(x22)`?",
        "back": "Prosessoren legger 8 til verdien i x22 for å finne byteadressen. Den leser ordet på denne adressen og legger ordets verdi i x9."
      },
      {
        "topic": "2",
        "t": 1871,
        "front": "x6 inneholder startadressen til en tabell med 32-bits ord. Hvordan henter du A[1] til x9?",
        "back": "`lw x9, 4(x6)`. Hver byte har sin egen adresse, og ett ord tar fire byte. A[0] har forskyvning 0 og A[1] har forskyvning 4."
      },
      {
        "topic": "2",
        "t": 2204,
        "front": "Hvorfor gir 15 pluss 1 overflyt med fire bit uten fortegn?",
        "back": "Det største tallet er $2^4-1=15$. Summen 16 er `10000` i binær og trenger fem bit. Beholder vi bare de fire laveste bitene, får vi `0000`."
      }
    ],
    "examTips": [
      {
        "t": 1965,
        "text": "Øv på å skrive og kjøre assemblykode selv. Du har ikke tilgang til KI på eksamen."
      }
    ]
  },
  "f3-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Instruksjonssettet og tre instruksjonsklasser"
      },
      {
        "t": 170,
        "title": "Instruksjoner som bitmønstre"
      },
      {
        "t": 304,
        "title": "Maskinkode og R-formatet"
      },
      {
        "t": 566,
        "title": "Konstanter i I- og S-formatet"
      },
      {
        "t": 704,
        "title": "Avkoding av add og sub"
      },
      {
        "t": 872,
        "title": "Regularitet, ytelse og lagret program"
      },
      {
        "t": 1087,
        "title": "Betingede hopp og programtelleren"
      },
      {
        "t": 1337,
        "title": "Hvis–ellers i Ripes"
      },
      {
        "t": 1701,
        "title": "Merkelapper og pseudoinstruksjoner"
      },
      {
        "t": 1957,
        "title": "Løkke med nedtelling"
      },
      {
        "t": 2273,
        "title": "Funksjonskall og kallkonvensjon"
      },
      {
        "t": 2462,
        "title": "Minnekart, stakk og heap"
      }
    ],
    "moments": [
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 370,
        "what": "Maskinkode som bitstreng delt i felt"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 430,
        "what": "Fem bit per registerfelt gir 32 mulige registre"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 673,
        "what": "Hvorfor en lagringsinstruksjon kan bruke plass fra rd til konstanten"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 704,
        "what": "Ett bit i funct7 skiller add fra sub"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 995,
        "what": "Hvordan maskinen skiller instruksjoner fra data"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1242,
        "what": "beq på adresse 8 velger mellom adresse 12 og 16"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1543,
        "what": "Manglende hopp gjør at begge grenene utføres"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 2118,
        "what": "En negativ konstant i addi stopper den uendelige løkken"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2399,
        "what": "Fra parameteroverføring til retur fra funksjonen"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2493,
        "what": "Minnekartet plasserer programkode, statiske data, heap og stakk"
      }
    ],
    "cards": [
      {
        "topic": "2",
        "t": 468,
        "front": "Hvorfor trenger hvert registerfelt i RV32I fem bit?",
        "back": "Feltet skal angi ett av 32 registre. Fem bit gir $2^5=32$ mulige registernumre. Feltet inneholder nummeret, mens selve registerverdien er 32 bit."
      },
      {
        "topic": "2",
        "t": 673,
        "front": "Hvorfor har `sw` to kilderegistre og ingen `rd`, mens `lw` har `rd`?",
        "back": "`sw` leser både basisadressen og verdien som skal lagres. Resultatet går til minnet, så plassen til `rd` kan brukes til deler av forskyvningen. `lw` trenger et målregister for den innleste verdien."
      },
      {
        "topic": "2",
        "t": 704,
        "front": "Hvordan kan maskinen skille `add` fra `sub` når begge har samme opcode og funct3?",
        "back": "Den sjekker `funct7`. For `add` er feltet `0000000`, og for `sub` er det `0100000`."
      },
      {
        "topic": "2",
        "t": 1242,
        "front": "`beq x1, x2, mål` ligger på adresse 8. Målet er 8 byte fram. Hva blir neste PC?",
        "back": "Hvis registrene har lik verdi, blir neste PC $8+8=16$. Ellers fortsetter maskinen til neste 32-bits instruksjon på $8+4=12$."
      },
      {
        "topic": "2",
        "t": 1543,
        "front": "Hvorfor ble subtraksjonen overskrevet i hvis–ellers-eksemplet?",
        "back": "Etter `sub` fortsatte maskinen rett til `add`. Et ubetinget hopp til slutten etter `sub` sørger for at bare én gren utføres."
      },
      {
        "topic": "2",
        "t": 1832,
        "front": "Hva gjør assembleren med `j mål` og `nop`?",
        "back": "Begge er pseudoinstruksjoner. `j mål` blir `jal x0, mål`, som forkaster returadressen. `nop` blir `addi x0, x0, 0`, som lar registerverdiene stå uendret."
      },
      {
        "topic": "2",
        "t": 2118,
        "front": "Hvordan får du løkken med telleren x6 satt til 5 til å stoppe etter fem runder?",
        "back": "Test `beq x6, x0, slutt` øverst. Utfør løkkekroppen, tell ned med `addi x6, x6, -1` og hopp tilbake til testen. Uten nedtellingen forblir testen usann."
      },
      {
        "topic": "2",
        "t": 2528,
        "front": "Hvor plasseres globale variabler og minne fra `malloc` i forelesningens minnekart?",
        "back": "Globale variabler har fast plass i området for statiske data. `malloc` tildeler plass på heapen under kjøring. I dette kartet vokser heapen mot høyere adresser og stakken mot lavere."
      }
    ],
    "examTips": [
      {
        "t": 370,
        "text": "Når oppgaven ber om maskinkode, skal du oppgi bitmønsteret. Tidligere eksamener har bedt om enkeltfelt som opcode framfor alle 32 bit samlet."
      }
    ]
  },
  "f3-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Nøstede kall og stakkrammer"
      },
      {
        "t": 326,
        "title": "Kallkonvensjonen og registerroller"
      },
      {
        "t": 513,
        "title": "Funksjonskall og optimalisering i Godbolt"
      },
      {
        "t": 831,
        "title": "Rekursjon steg for steg"
      },
      {
        "t": 1167,
        "title": "Tekst, byte og halvord"
      },
      {
        "t": 1422,
        "title": "Store konstanter med lui"
      },
      {
        "t": 1545,
        "title": "PC-relative hopp og auipc"
      },
      {
        "t": 1802,
        "title": "Fire adresseringsmodi"
      },
      {
        "t": 1926,
        "title": "Synkronisering mellom kjerner"
      },
      {
        "t": 2026,
        "title": "Fra C til kjørende program"
      },
      {
        "t": 2182,
        "title": "Statisk og dynamisk lenking"
      },
      {
        "t": 2431,
        "title": "Optimalisering og oppsummering av instruksjonssettet"
      }
    ],
    "moments": [
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 160,
        "what": "Stakkpeker og rammepeker avgrenser funksjonens lagringsområde"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 418,
        "what": "x1 og x2 som returadresse og stakkpeker"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 584,
        "what": "Kompilatoren reserverer 48 byte og lagrer registre på stakken"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 735,
        "what": "Optimalisering erstatter funksjonskallet med konstanten 10"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 995,
        "what": "Rekursive kall får hver sin ramme fram til grunntilfellet"
      },
      {
        "topic": "2",
        "goal": "T2.4",
        "t": 1484,
        "what": "lui plasserer ABABA i de 20 øverste bitene"
      },
      {
        "topic": "2",
        "goal": "T2.4",
        "t": 1707,
        "what": "Negative forskyvninger gir bakoverhopp, auipc bygger større adresser"
      },
      {
        "topic": "2",
        "goal": "T2.4",
        "t": 1835,
        "what": "Fire måter å angi operander og adresser på"
      },
      {
        "topic": "2",
        "goal": "T2.4",
        "t": 2090,
        "what": "Assembler, lenker og laster har hver sin oppgave"
      },
      {
        "topic": "2",
        "goal": "T2.4",
        "t": 2304,
        "what": "En pekertabell gjør senere bibliotekskall enklere"
      }
    ],
    "cards": [
      {
        "topic": "2",
        "t": 295,
        "front": "Hvorfor passer små forskyvninger i `lw` godt til funksjonskall?",
        "back": "Når stakkrammen er opprettet, ligger lagrede ord på kjente avstander fra stakkpekeren. `lw` kan legge forskyvningen til `sp` og hente ordet i én instruksjon."
      },
      {
        "topic": "2",
        "t": 481,
        "front": "Hva må en funksjon gjøre hvis den overskriver et register som kallkonvensjonen krever bevart?",
        "back": "Den må sørge for at registeret har sin opprinnelige verdi ved retur. Den kan lagre verdien på stakken før den endrer registeret og hente den tilbake til slutt."
      },
      {
        "topic": "2",
        "t": 584,
        "front": "Hvorfor trekker funksjonen i Godbolt 48 fra `sp` og legger til 48 før retur?",
        "back": "Stakken vokser mot lavere adresser. Funksjonen reserverer 48 byte til stakkrammen, blant annet for returadressen og s0. Etter å ha gjenopprettet registrene frigir den rammen ved å øke `sp` igjen."
      },
      {
        "topic": "2",
        "t": 1030,
        "front": "Hva returnerer rekursjonseksemplet med startverdi 0 og maksimum 2?",
        "back": "Kallene med 0, 1 og 2 har hver sin stakkramme. Grunntilfellet returnerer 2. Kallet med 1 returnerer $1+2=3$, og det første kallet returnerer $0+3=3$."
      },
      {
        "topic": "2",
        "t": 1484,
        "front": "Hva står i x1 etter `lui x1, 0xABABA` i RV32?",
        "back": "`0xABABA000`. Instruksjonen plasserer konstanten i de øverste 20 bitene og nullstiller de nederste 12."
      },
      {
        "topic": "2",
        "t": 1769,
        "front": "Hvordan kan du lese adressen til gjeldende instruksjon med `auipc`?",
        "back": "Bruk for eksempel `auipc x5, 0`. Instruksjonen legger den venstreskiftede konstanten 0 til sin egen PC og skriver adressen til x5."
      },
      {
        "topic": "2",
        "t": 1866,
        "front": "Hva er forskjellen mellom baseadressering og PC-relativ adressering?",
        "back": "Ved baseadressering legges forskyvningen til verdien i et angitt register, som i `lw`. Ved PC-relativ adressering legges forskyvningen til adressen til gjeldende instruksjon."
      },
      {
        "topic": "2",
        "t": 2337,
        "front": "Hvorfor går det første bibliotekskallet en annen vei enn senere kall ved utsatt dynamisk binding?",
        "back": "Første gang peker tabelloppføringen til en rutine som finner funksjonen og oppdaterer pekeren. Senere kall kan følge den oppdaterte pekeren direkte til funksjonen."
      }
    ],
    "examTips": [
      {
        "t": 2058,
        "text": "Foreleseren anbefaler å skrive assemblykoden selv i de obligatoriske øvingene for å forstå hva maskinen utfører."
      }
    ]
  },
  "f4-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Innledning og underveisundersøkelse"
      },
      {
        "t": 99,
        "title": "Prosessordesign og kjøretid"
      },
      {
        "t": 257,
        "title": "Instruksjonene datastien skal støtte"
      },
      {
        "t": 513,
        "title": "Multipleksere og kontrollsignaler"
      },
      {
        "t": 682,
        "title": "Logikk i én klokkesyklus"
      },
      {
        "t": 806,
        "title": "Instruksjonsformat, programteller og instruksjonshenting"
      },
      {
        "t": 1061,
        "title": "Registerfil og ALU for R-type"
      },
      {
        "t": 1404,
        "title": "Load, ALUSrc og MemtoReg"
      },
      {
        "t": 1782,
        "title": "Skrivedata for store"
      },
      {
        "t": 1872,
        "title": "Forgreningsadresse og valg av PC"
      },
      {
        "t": 2253,
        "title": "Kontrollenheten og kontrollordet"
      },
      {
        "t": 2422,
        "title": "Quiz om kontrollordet for add"
      }
    ],
    "moments": [
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 129,
        "what": "Prosessordesign påvirker sykluser per instruksjon og tid per syklus"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 574,
        "what": "Multipleksere lar flere instruksjoner dele maskinvare"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 964,
        "what": "Instruksjonen hentes mens PC økes fra 16 til 20"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1121,
        "what": "Immediate-generatoren setter sammen bit fra ulike formater"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1341,
        "what": "Instruksjonsbitene som velger rs1 og rs2 kobles til registerfilen"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1564,
        "what": "ALUSrc velger registerverdi eller konstant som andre operand"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1719,
        "what": "MemtoReg velger ALU-resultat eller minnedata for tilbakeskriving"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1842,
        "what": "Store sender andre registerverdi direkte til dataminnet"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 2090,
        "what": "Subtraksjonen to minus to viser hvorfor Zero alene gir feil hopp"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 2353,
        "what": "Eksamensoppgave om hvilke opplysninger kontrollordet gir"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 619,
        "front": "Hvordan kan samme datasti utføre flere instruksjonstyper?",
        "back": "Kontrollenheten setter signaler som blant annet styrer multipleksere. Dermed kan forskjellige datakilder bruke samme ALU eller skriveport uten at utgangene kobles direkte sammen."
      },
      {
        "topic": "3",
        "t": 964,
        "front": "PC er 16 og instruksjonen er en vanlig 32-bits add. Når blir PC 20?",
        "back": "Mens instruksjonen hentes fra adresse 16, beregner en egen adder $16+4=20$. PC-registeret overtar 20 ved neste stigende klokkeflanke."
      },
      {
        "topic": "3",
        "t": 1341,
        "front": "Hvilke bit i en R-type-instruksjon velger registrene?",
        "back": "`rs1` er bit 19–15, `rs2` er bit 24–20 og `rd` er bit 11–7. Hvert felt på fem bit velger ett av 32 registre."
      },
      {
        "topic": "3",
        "t": 1595,
        "front": "Hva velger ALUSrc for add og lw?",
        "back": "For `add` får ALU-en den andre registerverdien. For `lw` får den den fortegnsutvidede konstanten som skal legges til basisadressen."
      },
      {
        "topic": "3",
        "t": 1689,
        "front": "Hvorfor skal ikke ALU-resultatet skrives direkte til målet for lw?",
        "back": "ALU-en beregner adressen. Dataminnet leverer verdien på adressen, og MemtoReg velger denne verdien for tilbakeskriving."
      },
      {
        "topic": "3",
        "t": 1842,
        "front": "Hvor sendes verdien fra rs2 ved sw når ALU-en allerede bruker en konstant?",
        "back": "Den går direkte til dataminnets inngang for skrivedata. ALU-en bruker rs1 og konstanten til å beregne adressen."
      },
      {
        "topic": "3",
        "t": 2026,
        "front": "Hvilken adresse er utgangspunktet for et tatt beq-hopp?",
        "back": "Adressen til selve `beq`-instruksjonen. En egen adder legger den fortegnede byteforskyvningen til gjeldende PC. Alternativet er $PC+4$."
      },
      {
        "topic": "3",
        "t": 2090,
        "front": "Hvorfor kan ikke Zero alene velge hoppadressen i en prosessor som støtter beq?",
        "back": "Også `sub` med 2 og 2 gir null. Hoppadressen skal bare velges når både Branch og Zero er 1. En OG-port kombinerer signalene."
      }
    ],
    "examTips": [
      {
        "t": 2353,
        "text": "Foreleseren viser til en kontinuasjonseksamen der studentene måtte avgjøre hva et gitt kontrollord avslører om instruksjonen. Skill mellom det signalene bestemmer og det som fortsatt er ukjent."
      }
    ]
  },
  "f4-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Innledning til kontrollord"
      },
      {
        "t": 65,
        "title": "Add fra x1 og x2"
      },
      {
        "t": 327,
        "title": "Signalrekkefølge og kontrollenhetens bitbredde"
      },
      {
        "t": 456,
        "title": "Load word fra adresse 1032"
      },
      {
        "t": 818,
        "title": "Store word til adresse 1028"
      },
      {
        "t": 1097,
        "title": "Beq med like og ulike verdier"
      },
      {
        "t": 1472,
        "title": "Hovedkontroll og ALU-kontroll"
      },
      {
        "t": 1687,
        "title": "«Don’t care» og utilsiktet minnetilgang"
      },
      {
        "t": 1936,
        "title": "Tre valg for dataminnet"
      },
      {
        "t": 2031,
        "title": "Sannhetstabellen for ALU-kontroll"
      },
      {
        "t": 2223,
        "title": "Fra opcode til kontrollord"
      },
      {
        "t": 2390,
        "title": "Samspillet mellom datasti og kontroll"
      }
    ],
    "moments": [
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 165,
        "what": "Add sender 10 og 20 til ALU-en og skriver tilbake 30"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 264,
        "what": "ALUOp 10 og funksjonsfeltene gir addisjonskoden 0010"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 660,
        "what": "Load beregner adresse 1032 og henter 17 til x5"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 970,
        "what": "Store skiller mellom skrivedata 2 og adresseforskyvning −4"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1067,
        "what": "Deaktivert registerskriving gjør MemtoReg uvesentlig"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1318,
        "what": "Like registerverdier gir Zero og hopp til adresse 24"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1410,
        "what": "Ulike registerverdier gir sekvensiell fortsettelse på adresse 20"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1565,
        "what": "To kontrollenheter reduserer størrelsen på sannhetstabellene"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1845,
        "what": "En unødvendig minnelesing kan utløse et unntak"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 2158,
        "what": "Instruksjonsbit 30 skiller add fra sub i ALU-kontrollen"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 199,
        "front": "Hvordan havner 30 i x3 ved `add x3, x1, x2` når registrene inneholder 10 og 20?",
        "back": "ALUSrc = 0 velger registerverdien 20 som andre operand. ALU-en summerer til 30. MemtoReg = 0 velger ALU-resultatet, og RegWrite = 1 tillater skriving til x3. Begge minnesignalene er 0."
      },
      {
        "topic": "3",
        "t": 722,
        "front": "Hva skrives til x5 ved `lw x5, 8(x4)` når x4 er 1024 og ordet på adresse 1032 er 17?",
        "back": "ALU-en beregner $1024+8=1032$. MemRead aktiverer lesing, MemtoReg velger minneverdien 17 og RegWrite lar x5 motta 17."
      },
      {
        "topic": "3",
        "t": 970,
        "front": "Hva gjør sw når basisverdien er 1032, forskyvningen er −4 og x10 inneholder skrivedata 2?",
        "back": "ALU-en beregner $1032-4=1028$. Verdien 2 går fra andre leseport til dataminnet og skrives på adresse 1028. Ingen registre oppdateres."
      },
      {
        "topic": "3",
        "t": 1067,
        "front": "Hvorfor kan MemtoReg være «don’t care» for sw, mens RegWrite må være 0?",
        "back": "RegWrite = 0 hindrer registerskriving uansett hva multiplekseren velger. Hvis RegWrite kunne bli 1, kunne et register blitt overskrevet."
      },
      {
        "topic": "3",
        "t": 1348,
        "front": "En beq ligger på adresse 16 med byteforskyvning 8. Hva blir neste PC for 2 mot 2 og 15 mot 2?",
        "back": "Ved 2 mot 2 gir subtraksjonen null, så neste PC er $16+8=24$. Ved 15 mot 2 blir differansen 13 og Zero blir 0. Da velges $16+4=20$."
      },
      {
        "topic": "3",
        "t": 1845,
        "front": "Hvorfor må MemRead være 0 når instruksjonen ikke trenger minnedata?",
        "back": "Selv om resultatet forkastes, kan en lesing fra en ulovlig adresse utløse et unntak. Enkelte adresser kan også gi en tilstandsendring ved lesing."
      },
      {
        "topic": "3",
        "t": 1968,
        "front": "Hvorfor trenger dataminnet to kontrollbit?",
        "back": "Det må kunne lese, skrive eller la være å gjøre noe. Ett bit gir bare to alternativer. Kombinasjonen der begge signalene er 1, er ikke spesifisert i denne modellen."
      },
      {
        "topic": "3",
        "t": 2295,
        "front": "Kan hovedkontrollordet alene skille add fra sub i denne prosessoren?",
        "back": "Nei. De har samme opcode og får samme kontrollord med ALUOp = 10. ALU-kontrollen bruker også funksjonsfeltene, der bit 30 skiller de to."
      }
    ],
    "examTips": [
      {
        "t": 327,
        "text": "Du trenger ikke pugge signalrekkefølgen fra quizen. På eksamen pleier signalene å være navngitt i en tabell der du fyller inn verdiene."
      },
      {
        "t": 1503,
        "text": "Når du får en instruksjon og skal finne kontrollordet på eksamen, gjør du samme jobb som kontrollenheten. Finn signalverdiene for den oppgitte maskinen."
      }
    ]
  },
  "f5-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Innledning og tilbakemeldinger"
      },
      {
        "t": 139,
        "title": "ALU-ens oppgaver i enkeltsykelprosessoren"
      },
      {
        "t": 335,
        "title": "Binær addisjon med mente"
      },
      {
        "t": 637,
        "title": "Subtraksjon med toerkomplement"
      },
      {
        "t": 929,
        "title": "Overflyt og utgående mente"
      },
      {
        "t": 1337,
        "title": "Sannhetstabellen til en fulladder"
      },
      {
        "t": 1605,
        "title": "Fra sum av produkter til porter"
      },
      {
        "t": 2006,
        "title": "Valg mellom OG, ELLER og addisjon"
      },
      {
        "t": 2104,
        "title": "32 ettbitsenheter og subtraksjon"
      },
      {
        "t": 2262,
        "title": "Nulldeteksjon og overflyt"
      },
      {
        "t": 2452,
        "title": "ALU-ens fire kontrollbit"
      },
      {
        "t": 2658,
        "title": "Kritisk sti i ripple-carry-adderen"
      }
    ],
    "moments": [
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 301,
        "what": "En fast adder for PC pluss fire trenger ingen operasjonsvelger"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 606,
        "what": "Binær addisjon med tre enere i samme kolonne"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 834,
        "what": "13 minus 30 regnes med seksbits toerkomplement"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1206,
        "what": "Fire pluss fem gir overflyt i firebits toerkomplement"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1277,
        "what": "Minus tre pluss minus tre gir mente uten overflyt"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 1605,
        "what": "Summens ener-rader blir produktledd i fulladderen"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2135,
        "what": "Utgående mente kobles til neste mer signifikante bit"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2195,
        "what": "Invertert B og inngående mente gir subtraksjon"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2294,
        "what": "En invertert ELLER av resultatbitene gir Zero"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2658,
        "what": "Mentekjeden forklarer adderens lange kritiske sti"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 834,
        "front": "Hvordan regnes $13-30$ med seks bit i toerkomplement?",
        "back": "30 er `011110`. Inverter til `100001` og legg til 1 for å få `100010`. Summen `001101 + 100010` blir `101111`, som er $-32+8+4+2+1=-17$."
      },
      {
        "topic": "3",
        "t": 1206,
        "front": "Hvorfor blir $5+4$ til $-7$ med fire bit i toerkomplement?",
        "back": "`0101 + 0100` gir `1001`, som tolkes som $-8+1=-7$. Den riktige summen 9 er større enn største representerbare verdi 7. To positive operander ga negativt resultat, altså overflyt."
      },
      {
        "topic": "3",
        "t": 1307,
        "front": "Er mente ut av det øverste bitet nok til å påvise overflyt i toerkomplement?",
        "back": "Nei. Med fire bit gir `1101 + 1101` en mente ut og resultatet `1010`. Det er riktig verdi for $-3+(-3)=-6$. Ved addisjon oppstår fortegnet overflyt når operandene har samme fortegn og resultatet får motsatt fortegn."
      },
      {
        "topic": "3",
        "t": 1541,
        "front": "Hva er inngangene og utgangene til en ettbits fulladder?",
        "back": "Den tar inn A, B og inngående mente. Den leverer et sumbit og en utgående mente. For eksempel gir tre enere sum 1 og mente 1."
      },
      {
        "topic": "3",
        "t": 1774,
        "front": "Hvordan bygges fulladderens sumbit fra sannhetstabellen med sum av produkter?",
        "back": "Lag én OG-port for hver kombinasjon som gir sum 1, altså 001, 010, 100 og 111. Inverter inngangene som er 0 i hver kombinasjon. Koble de fire resultatene til en ELLER-port."
      },
      {
        "topic": "3",
        "t": 2232,
        "front": "Hvordan bruker ALU-en samme adder til både addisjon og subtraksjon?",
        "back": "Ved addisjon går B uendret inn og første mente er 0. Ved subtraksjon inverteres alle bitene i B, og første mente settes til 1. Dermed beregnes $A+\\overline B+1$."
      },
      {
        "topic": "3",
        "t": 2294,
        "front": "Hvordan lager ALU-en Zero-signalet til beq?",
        "back": "Trekk operandene fra hverandre. Ta ELLER av alle resultatbitene og inverter svaret. Zero blir 1 bare når ingen resultatbit er 1."
      },
      {
        "topic": "3",
        "t": 2658,
        "front": "Hvorfor kan en 32-bits ripple-carry-adder ha lang kritisk sti?",
        "back": "Hvert trinn bruker utgående mente fra forrige trinn. I verste fall må en endring i mente forplante seg gjennom alle 32 trinn før resultatet er stabilt."
      }
    ],
    "examTips": []
  },
  "f5-2": {
    "chapters": [
      {
        "t": 31,
        "title": "Parallell beregning av mente"
      },
      {
        "t": 93,
        "title": "SIMD med en oppdelt ALU"
      },
      {
        "t": 219,
        "title": "Multiplikasjon med addisjon og skift"
      },
      {
        "t": 309,
        "title": "Åtte ganger tretten i binær"
      },
      {
        "t": 475,
        "title": "Multiplikasjon med tre registre"
      },
      {
        "t": 951,
        "title": "Skiftregister med ledninger"
      },
      {
        "t": 1044,
        "title": "Raskere multiplikasjon med parallelle addere"
      },
      {
        "t": 1186,
        "title": "Binær divisjon av 104 på 14"
      },
      {
        "t": 1512,
        "title": "Kvotient og rest i maskinvare"
      },
      {
        "t": 1795,
        "title": "Avhengigheter mellom divisjonstrinn"
      },
      {
        "t": 1863,
        "title": "Fastkommatall og bitvekter"
      },
      {
        "t": 2145,
        "title": "Flyttall og vitenskapelig notasjon"
      }
    ],
    "moments": [
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 31,
        "what": "Carry lookahead forkorter ventetiden på mente"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 156,
        "what": "Én 32-bits ALU utfører fire åttebitsoperasjoner parallelt"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 309,
        "what": "Åtte ganger tretten deles opp i forskjøvede delprodukter"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 629,
        "what": "Laveste bit i multiplikatoren avgjør om multiplikanden legges til"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 983,
        "what": "Et skiftregister flytter bit med ledninger og klokke"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1084,
        "what": "Parallell addisjon og skift gir ett produktbit per syklus"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1452,
        "what": "104 delt på 14 gir kvotient 7 og rest 6"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1795,
        "what": "Hvert nytt kvotientbit avhenger av resten fra forrige trinn"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2000,
        "what": "Fastkommatall med to brøkbit gir verdien 3,25"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2178,
        "what": "Eksponenten endrer størrelsesordenen uten å endre de signifikante sifrene"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 61,
        "front": "Hvordan forkorter en carry-lookahead-adder den kritiske stien?",
        "back": "Ekstra logikk beregner flere menteverdier parallelt. Dermed slipper hvert trinn å vente på at menten skal gå gjennom alle foregående trinn."
      },
      {
        "topic": "7",
        "t": 156,
        "front": "Hvor mange parallelle addisjoner kan en 32-bits ALU gjøre med 8-bits SIMD-operander?",
        "back": "Fire. Mentekjeden brytes ved grensene mellom de fire gruppene, slik at mente fra én sum ikke påvirker den neste. Med 16-bits operander får vi to summer."
      },
      {
        "topic": "3",
        "t": 376,
        "front": "Hvilke delprodukter bidrar når `1000` ganges med `1101` som fortegnsløse tall?",
        "back": "Enerne i `1101` står på plassene for 1, 4 og 8. Dermed summeres $8+32+64=104$. Nullbiten på toerplassen gir ingen bidrag."
      },
      {
        "topic": "3",
        "t": 660,
        "front": "Hva gjør den enkle multiplikasjonskretsen i hver runde?",
        "back": "Hvis laveste bit i multiplikatoren er 1, legges multiplikanden til produktet. Så skiftes multiplikatoren mot høyre og multiplikanden mot venstre. Produktregisteret starter på 0."
      },
      {
        "topic": "3",
        "t": 1084,
        "front": "Hvordan kan den forbedrede multiplikatoren behandle ett bit per klokkesyklus?",
        "back": "Den skifter og adderer parallelt. Etter hvert som bitene i multiplikatoren er brukt, kan plassen deres i registeret brukes til produktbit."
      },
      {
        "topic": "3",
        "t": 1482,
        "front": "Hva er kvotienten og resten når 104 deles på 14, og hvordan sjekker du svaret?",
        "back": "Kvotienten er 7 (`111`) og resten er 6 (`110`). Kontrollregningen er $7\\cdot14+6=104$, og resten er mindre enn 14."
      },
      {
        "topic": "3",
        "t": 1826,
        "front": "Hvorfor kan ikke den viste divisjonen bruke et tre av subtraksjoner på samme måte som multiplikasjon bruker et addertre?",
        "back": "Hvert trinn må avgjøre om den forskjøvede divisoren kan trekkes fra. Det avgjør både neste kvotientbit og hvilken rest neste trinn skal bruke."
      },
      {
        "topic": "3",
        "t": 2000,
        "front": "Hva er `11,01` i et fortegnsløst fastkommaformat med to brøkbit?",
        "back": "Bitvektene er $2,1,1/2,1/4$. Tallet er $2+1+1/4=3{,}25$. Flyttes kommaet én plass til venstre med samme bitbredde, blir minste trinn en åttendedel, men største verdi blir mindre."
      }
    ],
    "examTips": []
  },
  "f6-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Flyttall og fast komma"
      },
      {
        "t": 358,
        "title": "Fortegn, eksponent og brøkdel"
      },
      {
        "t": 512,
        "title": "Tallområdet i et åttebitsformat"
      },
      {
        "t": 919,
        "title": "Skjult ener og eksponentforskyvning"
      },
      {
        "t": 1112,
        "title": "Avrunding og regnerekkefølge"
      },
      {
        "t": 1364,
        "title": "Fra bitmønster til minus tre"
      },
      {
        "t": 1578,
        "title": "Koding av 18,5"
      },
      {
        "t": 2076,
        "title": "Snarvei via binær normalisering"
      },
      {
        "t": 2326,
        "title": "Null og subnormale tall"
      },
      {
        "t": 2459,
        "title": "Addisjon av flyttall"
      }
    ],
    "moments": [
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 451,
        "what": "Hvordan bitfordelingen påvirker presisjon og tallområde"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 784,
        "what": "Underflyt nær null i åttebitsformatet"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1204,
        "what": "Samme tre ledd gir enten null eller én"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1395,
        "what": "Dekoding av minus tre felt for felt"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1639,
        "what": "Valg av eksponent for 18,5"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 1847,
        "what": "Gjentatt dobling gir bitene i brøkdelen"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2141,
        "what": "Normalisering av minus 3,25 i totallsystemet"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 2459,
        "what": "Justering av eksponenter før addisjon"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 451,
        "front": "Hva vinner du på flere brøkbiter eller flere eksponentbiter?",
        "back": "Flere brøkbiter gir tettere avstand mellom tall ved samme eksponent. Flere eksponentbiter gir et større spenn i størrelsesorden."
      },
      {
        "topic": "3",
        "t": 1204,
        "front": "Hvorfor kan summen av to motsatt like store flyttall og 1 bli både 0 og 1?",
        "back": "Legger du sammen de to store tallene først, får du null og deretter 1. Legger du 1 til et svært stort tall først, kan avrunding fjerne eneren. Da blir sluttsummen 0."
      },
      {
        "topic": "3",
        "t": 1395,
        "front": "Hva er verdien i IEEE 754 enkeltpresisjon med fortegnsbit 1, eksponentfelt 128 og brøkfelt `100…0`?",
        "back": "Fortegnet er negativt, eksponenten er $128-127=1$, og signifikanden er $1+2^{-1}=1{,}5$. Verdien er $-1{,}5\\cdot 2^1=-3$."
      },
      {
        "topic": "3",
        "t": 1671,
        "front": "Hvorfor blir eksponentfeltet 131 for 18,5 i enkeltpresisjon?",
        "back": "Siden $16\\le 18{,}5<32$, er den normaliserte eksponenten 4. Med forskyvningen 127 lagres $4+127=131$, altså `10000011`."
      },
      {
        "topic": "3",
        "t": 1847,
        "front": "Hvordan finner du bitene for brøkdelen 0,15625 ved dobling?",
        "back": "Gang resten med to, skriv heltallsdelen som neste bit og behold bare brøkdelen. Heltallsdelene blir 0, 0, 1, 0 og 1. Dermed er $0{,}15625=0{,}00101_2$."
      },
      {
        "topic": "3",
        "t": 2141,
        "front": "Hvordan koder du −3,25 direkte fra binær form i enkeltpresisjon?",
        "back": "$-11{,}01_2=-1{,}101_2\\cdot 2^1$. Fortegnsbiten er `1`, eksponentfeltet er `10000000`, og brøkfeltet starter med `101` etterfulgt av 20 nuller."
      },
      {
        "topic": "3",
        "t": 2356,
        "front": "Hva betyr et eksponentfelt med bare nuller i IEEE 754?",
        "back": "Er også brøkfeltet null, får du positiv eller negativ null avhengig av fortegnet. Et brøkfelt ulik null gir et subnormalt tall uten skjult ener."
      },
      {
        "topic": "3",
        "t": 2459,
        "front": "Hvordan legger maskinvaren sammen to normaliserte flyttall?",
        "back": "Finn eksponentforskjellen og høyreskift signifikanden til tallet med minst eksponent til eksponentene er like. Legg sammen med hensyn til fortegn, normaliser resultatet og rund av."
      }
    ],
    "examTips": [
      {
        "t": 152,
        "text": "Konvertering begge veier mellom desimaltall og flyttall er en vanlig eksamensoppgave. For regneoperasjonene vektlegger foreleseren prinsippene."
      },
      {
        "t": 1364,
        "text": "Flyttallskalkulatoren som vises i forelesningen, er ikke tilgjengelig på eksamen."
      },
      {
        "t": 2235,
        "text": "Øv på begge kodemetodene. Direkte normalisering kan spare tid, mens feltvis utregning også fungerer når bitmønsteret er vanskelig å se."
      }
    ]
  },
  "f6-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Addisjon av 0,28125 og 3"
      },
      {
        "t": 292,
        "title": "Multiplikasjon med forskjøvet eksponent"
      },
      {
        "t": 504,
        "title": "Instruksjonen bestemmer tallformatet"
      },
      {
        "t": 813,
        "title": "Kritisk sti og klokkeperiode"
      },
      {
        "t": 1077,
        "title": "Signalveier for R-instruksjoner"
      },
      {
        "t": 1397,
        "title": "Tidsbruk for load og store"
      },
      {
        "t": 1729,
        "title": "Parallelle signalveier ved beq"
      },
      {
        "t": 2062,
        "title": "Fra kritisk sti til klokkefrekvens"
      },
      {
        "t": 2188,
        "title": "Flersykelprosessorens datasti"
      },
      {
        "t": 2376,
        "title": "Addisjon gjennom fire klokkesykler"
      },
      {
        "t": 2569,
        "title": "Kontrollenheten som tilstandsmaskin"
      }
    ],
    "moments": [
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 121,
        "what": "Tre høyreskift gir lik eksponent før addisjon"
      },
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 353,
        "what": "Korreksjon for dobbel eksponentforskyvning ved multiplikasjon"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 1013,
        "what": "Forsinkelse gjennom vippe, kombinatorisk logikk og oppsettstid"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1367,
        "what": "Registerveien og PC-oppdateringen for en R-instruksjon"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1568,
        "what": "Tidsregnskap for load med tilbakeskriving"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 1994,
        "what": "Registersammenligningen avgjør kritisk sti for beq"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 2093,
        "what": "Fra 800 ps og tidsmargin til 1 GHz"
      },
      {
        "topic": "4",
        "goal": "T4.1",
        "t": 2313,
        "what": "Ulike instruksjoner trenger tre til fem steg"
      },
      {
        "topic": "4",
        "goal": "T4.1",
        "t": 2407,
        "what": "Addisjon fra adresse 8 til resultatet i x3"
      },
      {
        "topic": "4",
        "goal": "T4.1",
        "t": 2603,
        "what": "Tilstanden bestemmer kontrollsignalene"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 121,
        "front": "Hvorfor høyreskiftes signifikanden til 0,28125 tre plasser ved addisjon med 3?",
        "back": "Eksponentene er −2 og 1. Tre høyreskift kompenserer for at den minste eksponenten økes med tre. Da har bitene samme plassverdi i begge operandene."
      },
      {
        "topic": "3",
        "t": 353,
        "front": "Hvordan kombinerer du eksponentfeltene ved multiplikasjon i enkeltpresisjon?",
        "back": "Før eventuell normalisering blir det nye feltet $E_1+E_2-127$. Begge feltene inneholder forskyvningen 127, og resultatet skal bare inneholde den én gang."
      },
      {
        "topic": "3",
        "t": 534,
        "front": "Hvordan vet prosessoren at et bitmønster skal tolkes som flyttall?",
        "back": "Instruksjonen angir hvilken operasjon og talltype som skal brukes. Bitmønsteret alene forteller ikke hvilken tolkning som er riktig."
      },
      {
        "topic": "3",
        "t": 1629,
        "front": "Hvorfor tar load 800 ps når store tar 700 ps i eksemplet?",
        "back": "Begge bruker 200 ps til instruksjonshenting, 100 ps til registerlesing, 200 ps til adresseberegning og 200 ps til dataminnet. Load trenger i tillegg 100 ps til å skrive verdien til registerfila."
      },
      {
        "topic": "3",
        "t": 1994,
        "front": "Hvorfor er kritisk sti for beq 500 ps når hoppmålet er klart etter 400 ps?",
        "back": "Valget av neste PC må vente på sammenligningen. Instruksjonshenting, registerlesing og ALU tar til sammen $200+100+200=500$ ps. Beregningen av hoppmålet skjer parallelt."
      },
      {
        "topic": "3",
        "t": 2124,
        "front": "Hva blir maksimal klokkefrekvens med 800 ps kritisk sti og 200 ps ekstra tidsmargin?",
        "back": "Minste periode er $1000$ ps, altså $1$ ns. Maksimal frekvens blir $1/(1\\,\\text{ns})=1\\,\\text{GHz}$."
      },
      {
        "topic": "4",
        "t": 2219,
        "front": "Hvorfor kan flersykelprosessoren klare seg med ett minne?",
        "back": "Den henter instruksjonen og aksesserer data i ulike klokkesykler. Ekstra registre bevarer mellomresultatene mens maskinvaren brukes på nytt."
      },
      {
        "topic": "4",
        "t": 2498,
        "front": "Hvor lagres operandene og summen under addisjonen i flersykelprosessoren?",
        "back": "Etter dekoding ligger operandene i A og B. ALU-en legger dem sammen, og ALUOut lagrer summen 30. I siste steg skrives 30 til x3."
      }
    ],
    "examTips": []
  },
  "f7-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Enkeltsykel og flersykel sammenlignet"
      },
      {
        "t": 298,
        "title": "Mellomregistre og kontrollord"
      },
      {
        "t": 521,
        "title": "Tilstandsregister og kombinatorisk logikk"
      },
      {
        "t": 676,
        "title": "Kontrollsignaler ved instruksjonshenting"
      },
      {
        "t": 926,
        "title": "Tilstandsveien for add"
      },
      {
        "t": 1081,
        "title": "Instruksjonsnivåparallellitet og farer"
      },
      {
        "t": 1339,
        "title": "Klesvask på samlebånd"
      },
      {
        "t": 1496,
        "title": "CPI, klokkeperiode og ytelse"
      },
      {
        "t": 1682,
        "title": "Flere samlebånd og klokkedomener"
      },
      {
        "t": 1872,
        "title": "Areal og kompleksitet"
      },
      {
        "t": 2069,
        "title": "Fem steg med overlappende instruksjoner"
      },
      {
        "t": 2385,
        "title": "Oppstartskostnad og gjennomsnittlig IPC"
      }
    ],
    "moments": [
      {
        "topic": "4",
        "goal": "T4.1",
        "t": 331,
        "what": "Mellomregistre bevarer data fra én sykel til den neste"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 551,
        "what": "Tilstandsregister og logikk for utganger og neste tilstand"
      },
      {
        "topic": "4",
        "goal": "T4.1",
        "t": 676,
        "what": "Kontrollordet for henting av instruksjonen og oppdatering av PC"
      },
      {
        "topic": "4",
        "goal": "T4.1",
        "t": 958,
        "what": "Instruksjonstypen velger veien videre fra dekoding"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1436,
        "what": "Samtidig vask og tørking illustrerer overlapp"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1619,
        "what": "Klokkeperiode og CPI sammenlignes for tre prosessortyper"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2069,
        "what": "Navn og oppgaver for de fem stegene"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2291,
        "what": "Hvorfor også add går gjennom minnesteget"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2512,
        "what": "Fem instruksjoner på ni sykler gir IPC på 0,56"
      }
    ],
    "cards": [
      {
        "topic": "4",
        "t": 551,
        "front": "Hvordan realiseres tilstandsmaskinen i flersykelprosessoren?",
        "back": "Et register lagrer nåværende tilstand. Kombinatorisk logikk lager kontrollordet og beregner neste tilstand. På neste aktive klokkeflanke oppdateres registeret."
      },
      {
        "topic": "4",
        "t": 804,
        "front": "Hvorfor kan PCWriteCond være likegyldig når PCWrite er 1?",
        "back": "PCWrite går inn på en ELLER-port som styrer skriving til PC. En ener der sikrer skriving uansett verdi på den betingede inngangen."
      },
      {
        "topic": "4",
        "t": 958,
        "front": "Hvilke tilstander følger add i foreleserens flersykelprosessor?",
        "back": "Tilstand 0 henter instruksjonen, 1 dekoder den, 6 utfører addisjonen og 7 skriver tilbake. Deretter går kontrollen tilbake til 0."
      },
      {
        "topic": "5",
        "t": 1210,
        "front": "Hva skiller en avhengighet fra en fare?",
        "back": "Avhengigheten ligger i programmet. En fare oppstår når måten en bestemt prosessor utfører instruksjonene på, kan gjøre at avhengigheten brytes."
      },
      {
        "topic": "5",
        "t": 1466,
        "front": "Hva illustrerer det at en klesvask blir ferdig hver halvtime etter oppstart?",
        "back": "Fire steg på en halvtime gir to timers behandlingstid per vask. Når stegene arbeider på hver sin vask samtidig, kan likevel én vask bli ferdig hver halvtime."
      },
      {
        "topic": "5",
        "t": 2104,
        "front": "Hva står IF, ID, EX, MEM og WB for?",
        "back": "IF henter instruksjonen. ID dekoder den og leser registre. EX utfører operasjonen. MEM gir tilgang til dataminnet. WB skriver resultatet til registerfila."
      },
      {
        "topic": "5",
        "t": 2291,
        "front": "Hvorfor går add gjennom MEM selv om den ikke bruker dataminnet?",
        "back": "Hvis add tok igjen en eldre instruksjon, kunne begge trenge tilbakeskriving i samme sykel. En fast rekkefølge gjennom alle steg unngår denne konflikten."
      },
      {
        "topic": "5",
        "t": 2512,
        "front": "Hva blir gjennomsnittlig IPC for fem uavhengige instruksjoner i et tomt femstegs samlebånd uten stopp?",
        "back": "Første instruksjon blir ferdig i sykel 5 og siste i sykel 9. Dermed blir gjennomsnittet $5/9\\approx 0{,}56$ instruksjoner per sykel."
      }
    ],
    "examTips": []
  },
  "f7-2": {
    "chapters": [
      {
        "t": 0,
        "title": "IPC for 96 instruksjoner"
      },
      {
        "t": 164,
        "title": "Oppstart i et tistegs samlebånd"
      },
      {
        "t": 436,
        "title": "Stegbalanse og kritisk sti"
      },
      {
        "t": 741,
        "title": "Når 17 pluss 13 blir null"
      },
      {
        "t": 838,
        "title": "Strukturfarer, datafarer og kontrollfarer"
      },
      {
        "t": 1000,
        "title": "Ressurser, videresending og stans"
      },
      {
        "t": 1251,
        "title": "Prediksjon av forgreininger"
      },
      {
        "t": 1456,
        "title": "Registre mellom samlebåndsstegene"
      },
      {
        "t": 1706,
        "title": "To nop-instruksjoner i Ripes"
      },
      {
        "t": 1952,
        "title": "Kontrollord gjennom samlebåndet"
      },
      {
        "t": 2079,
        "title": "Datasti og kontrollsignaler for add"
      },
      {
        "t": 2429,
        "title": "Dekoding av lw mens add utføres"
      }
    ],
    "moments": [
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 131,
        "what": "96 instruksjoner krever 100 sykler med fem steg"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 376,
        "what": "Oppstartskostnaden fordeles over 991 instruksjoner"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 636,
        "what": "Ubalanse begrenser ytelsesgevinsten til en faktor fire"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 902,
        "what": "Add leser registrene før resultatene er skrevet"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1095,
        "what": "Hvorfor en les-bruk-fare krever stans"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1314,
        "what": "Feilaktig hentede instruksjoner forkastes når hoppet tas"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1862,
        "what": "To nop og delt registersykel gir riktig sum"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1983,
        "what": "Kontrollsignalene følger instruksjonen i samlebåndsregistrene"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2269,
        "what": "Kontrollord for add med to registeroperander"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2496,
        "what": "Kontrollsignaler for minneaksess og tilbakeskriving ved lw"
      }
    ],
    "cards": [
      {
        "topic": "5",
        "t": 131,
        "front": "Hvordan finner du IPC for 96 uavhengige instruksjoner i et tomt femstegs samlebånd uten stans?",
        "back": "Det går fire sykler før første sykel med en ferdig instruksjon. Dermed blir IPC $96/(4+96)=0{,}96$."
      },
      {
        "topic": "5",
        "t": 376,
        "front": "Hvorfor øker IPC fra 0,91 til 0,991 når programmet vokser fra 91 til 991 instruksjoner i et tistegs samlebånd?",
        "back": "Begge programmene har ni oppstartssykler. Uten stans blir IPC henholdsvis $91/100$ og $991/1000$. Oppstarten utgjør en mindre andel av totalen."
      },
      {
        "topic": "5",
        "t": 436,
        "front": "Hvorfor gir ikke fem samlebåndssteg automatisk fem ganger så høy ytelse?",
        "back": "Det tregeste steget bestemmer klokkeperioden. I eksemplet krever femdobling 160 ps per steg, men det tregeste bruker 200 ps. Med full utnyttelse blir forbedringen $800/200=4$."
      },
      {
        "topic": "5",
        "t": 1000,
        "front": "Hvordan unngår registerfila en strukturfare mellom ID og WB?",
        "back": "To leseporter og én skriveport gjør at ID kan lese begge operandene i samme sykel som WB skriver et resultat."
      },
      {
        "topic": "5",
        "t": 1095,
        "front": "Hvorfor er ikke videresending alene nok når en add straks trenger resultatet fra lw?",
        "back": "Etter EX har lw bare beregnet adressen. Verdien kommer først etter MEM, for sent til neste instruksjons EX-steg. Den må vente én sykel."
      },
      {
        "topic": "5",
        "t": 1314,
        "front": "Hva gjør samlebåndet hvis det antar at en forgreining ikke tas, men den tas likevel?",
        "back": "Det forkaster de yngre instruksjonene som ble hentet fra feil vei og fortsetter fra hoppmålet. Det etterlater hull i samlebåndet."
      },
      {
        "topic": "5",
        "t": 1862,
        "front": "Hvorfor holder to nop før add i Ripes-eksemplet uten videresending?",
        "back": "De forsinker registerlesingen til siste addi når WB. Skriving i første halvdel av sykelen og lesing i andre gjør at add får både 17 og 13."
      },
      {
        "topic": "5",
        "t": 1983,
        "front": "Hvorfor må samlebåndsregistrene lagre kontrollsignaler?",
        "back": "Kontrollordet lages ved dekoding, mens signalene brukes i ulike senere steg. De må følge samme instruksjon som operandene og destinasjonsregisteret til de skal brukes."
      }
    ],
    "examTips": [
      {
        "t": 1127,
        "text": "Unødvendige stopp i samlebåndet gir poengtrekk på eksamen, selv om resultatet blir riktig."
      },
      {
        "t": 1220,
        "text": "Den norsk-engelske fagordlisten fra Canvas legges ved eksamen."
      }
    ]
  },
  "f8-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Avhengigheter og farer i samlebåndet"
      },
      {
        "t": 316,
        "title": "Fire strategier for å håndtere farer"
      },
      {
        "t": 539,
        "title": "Dataavhengigheter gjennom x2"
      },
      {
        "t": 704,
        "title": "Videresending fra EX/MEM og MEM/WB"
      },
      {
        "t": 894,
        "title": "Multipleksere og registersammenligning"
      },
      {
        "t": 988,
        "title": "Add produserer en ny x3-verdi"
      },
      {
        "t": 1197,
        "title": "Sub og mul bruker x3"
      },
      {
        "t": 1624,
        "title": "Valg av nyeste registerverdi"
      },
      {
        "t": 1724,
        "title": "Les-bruk-faren etter lw"
      },
      {
        "t": 2006,
        "title": "Faredeteksjon og hull i samlebåndet"
      },
      {
        "t": 2106,
        "title": "Lasting fra adresse 1024"
      },
      {
        "t": 2437,
        "title": "Videresending etter én sykel med stans"
      }
    ],
    "moments": [
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 128,
        "what": "Samme avhengighet gir ulike problemer på ulike prosessorer"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 636,
        "what": "Skriving før lesing i samme sykel fjerner en fare"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 800,
        "what": "Videresending av x2 fra MEM/WB til ALU-en"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 927,
        "what": "Multipleksere velger mellom registerverdier og videresendte resultater"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1260,
        "what": "Sub bruker 15 fra EX/MEM i stedet for 3"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1458,
        "what": "Mul får sin andre operand fra MEM/WB"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1788,
        "what": "Minneverdien kommer én sykel for sent til add"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1972,
        "what": "Kompilatoren kan plassere uavhengig arbeid etter lw"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2247,
        "what": "Faredeteksjon sammenligner målet for lw med kildene til add"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2472,
        "what": "Etter stansen erstatter 10 den gamle x3-verdien 1"
      }
    ],
    "cards": [
      {
        "topic": "5",
        "t": 191,
        "front": "Hva skjer med avhengigheten hvis du setter to uavhengige instruksjoner mellom produsent og forbruker?",
        "back": "Forbrukeren trenger fortsatt resultatet. I dette femstegs samlebåndet rekker produsenten å skrive før forbrukeren leser, så datafaren forsvinner."
      },
      {
        "topic": "5",
        "t": 830,
        "front": "Hvordan ser du i et tidsdiagram om videresending er mulig?",
        "back": "Følg verdien fra den er klar til steget som trenger den. Pilen må gå fremover i tid. Hvis mottakeren trenger verdien tidligere, må den vente."
      },
      {
        "topic": "5",
        "t": 1260,
        "front": "Hvorfor blir resultatet av sub 5 når den leste 3 og 10 i ID?",
        "back": "Instruksjonen foran har regnet ut $5+10=15$ til x3. Videresending fra EX/MEM erstatter den gamle verdien 3 med 15. ALU-en regner derfor ut $15-10=5$."
      },
      {
        "topic": "5",
        "t": 1458,
        "front": "Hvordan får mul riktig resultat når den også har lest 3 fra x3?",
        "back": "Når mul når EX, ligger den nye x3-verdien 15 i MEM/WB. Den videresendes til andre ALU-inngang, mens første operand er 10. Produktet blir 150."
      },
      {
        "topic": "5",
        "t": 1655,
        "front": "Hvilken verdi skal velges hvis to eldre instruksjoner begge skriver til samme kilderegister?",
        "back": "Bruk resultatet fra den yngste av de to eldre instruksjonene. Det er den siste skrivingen før forbrukeren i programrekkefølgen."
      },
      {
        "topic": "5",
        "t": 1788,
        "front": "Hvorfor må add vente etter en lw som leverer en av operandene?",
        "back": "Add trenger verdien ved starten av sykel 4. Lw leverer den først ved slutten av sykel 4. Én sykel med stans gjør videresending fra MEM/WB mulig i sykel 5."
      },
      {
        "topic": "5",
        "t": 2036,
        "front": "Hvordan lager faredeteksjonsenheten et hull uten å miste neste instruksjon?",
        "back": "Hold PC og IF/ID uendret. Sett MemRead, MemWrite og RegWrite til null for hullet som går inn i ID/EX. Eldre instruksjoner fortsetter."
      },
      {
        "topic": "5",
        "t": 2472,
        "front": "Hvorfor trenger add fortsatt videresending etter stansen i eksemplet med adresse 1024?",
        "back": "Add leste den gamle verdien 1 fra x3. MEM/WB leverer verdien 10 fra minnet, slik at summen blir $10+5=15$."
      }
    ],
    "examTips": []
  },
  "f8-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Videresending eller stans ved datafarer"
      },
      {
        "t": 150,
        "title": "Kontrollfarer ved betingede hopp"
      },
      {
        "t": 312,
        "title": "CPI ved to ventesykler"
      },
      {
        "t": 827,
        "title": "Fire ventesykler per forgreining"
      },
      {
        "t": 1029,
        "title": "Statisk prediksjon og tømming"
      },
      {
        "t": 1126,
        "title": "Tidlig avgjørelse i ID"
      },
      {
        "t": 1276,
        "title": "Beq fra adresse 0 til 16"
      },
      {
        "t": 1658,
        "title": "Løkker og dynamisk forgreiningsprediksjon"
      },
      {
        "t": 1849,
        "title": "Lokal og global historikk"
      },
      {
        "t": 1914,
        "title": "Tobitsprediktoren som tilstandsmaskin"
      },
      {
        "t": 2015,
        "title": "Unntak og eksterne avbrudd"
      },
      {
        "t": 2235,
        "title": "Presise unntak i samlebåndet"
      }
    ],
    "moments": [
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 540,
        "what": "Vektet CPI når hver tiende instruksjon er en forgreining"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 962,
        "what": "Fire ventesykler per forgreining øker CPI med 80 prosent"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1186,
        "what": "Sammenligning i ID krever ekstra videresending eller stans"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1404,
        "what": "Beq tømmer IF/ID når x1 og x2 er like"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1816,
        "what": "En måladressetabell husker hvor forgreiningen hopper"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1949,
        "what": "To feil fra sterk prediksjon før retningen skifter"
      },
      {
        "topic": "5",
        "goal": "T5.2",
        "t": 2049,
        "what": "Nettverkskort og ukjent instruksjon illustrerer avbrudd og unntak"
      },
      {
        "topic": "5",
        "goal": "T5.2",
        "t": 2112,
        "what": "Prosessoren lagrer instruksjonsadresse og årsak før operativsystemet overtar"
      },
      {
        "topic": "5",
        "goal": "T5.2",
        "t": 2266,
        "what": "Grensen mellom fullførte og forkastede instruksjoner ved presise unntak"
      },
      {
        "topic": "5",
        "goal": "T5.2",
        "t": 2390,
        "what": "Ekstra registre, ny PC-kilde og signaler for tømming"
      }
    ],
    "cards": [
      {
        "topic": "5",
        "t": 540,
        "front": "Hva blir CPI når hver tiende instruksjon er en forgreining som gir to ekstra sykler, og grunnverdien er 1?",
        "back": "En forgreining koster tre sykler. Vektet CPI er $0{,}1\\cdot3+0{,}9\\cdot1=1{,}2$, en økning på 20 prosent."
      },
      {
        "topic": "5",
        "t": 962,
        "front": "Hva skjer med CPI når hver femte instruksjon gir fire ekstra ventesykler ved forgreining?",
        "back": "Med ideell CPI lik 1 blir gjennomsnittet $1+0{,}2\\cdot4=1{,}8$. Det er 80 prosent høyere CPI."
      },
      {
        "topic": "5",
        "t": 1186,
        "front": "Hva koster det å flytte sammenligningen for beq til ID?",
        "back": "Færre instruksjoner må forkastes ved feilprediksjon, men operandene trengs tidligere. Det krever videresending til ID og eventuelt stans hvis resultatet ennå ikke er klart."
      },
      {
        "topic": "5",
        "t": 1404,
        "front": "Hva skjer når beq på adresse 0 har forskyvning 16 og begge registrene inneholder 15?",
        "back": "Hoppet tas. Prosessoren forkaster instruksjonen fra adresse 4 ved å tømme IF/ID og henter neste instruksjon fra adresse 16."
      },
      {
        "topic": "5",
        "t": 1849,
        "front": "Hva skiller lokal og global historikk ved forgreiningsprediksjon?",
        "back": "Lokal historikk følger tidligere utfall for samme forgreining. Global historikk følger de siste forgreiningene på tvers av adresser og kan fange sammenhenger mellom dem."
      },
      {
        "topic": "5",
        "t": 1981,
        "front": "Hvorfor er en tobitsprediktor nyttig for et hopp tilbake i en løkke?",
        "back": "Fra tilstanden sterkt tatt svekker én løkkeavslutning prediksjonen uten å snu den. Neste gang løkken kjøres, forventer prediktoren fortsatt at hoppet tas."
      },
      {
        "topic": "5",
        "t": 2049,
        "front": "Hva skiller et unntak fra et avbrudd i bokas terminologi?",
        "back": "Et unntak skyldes programmet som kjører, for eksempel en ukjent instruksjon. Et avbrudd kommer utenfra, for eksempel fra et nettverkskort."
      },
      {
        "topic": "5",
        "t": 2266,
        "front": "Hvordan sikrer samlebåndet et presist unntak?",
        "back": "La alle eldre instruksjoner fullføre. Forkast instruksjonen som utløste feilen og de yngre instruksjonene uten at de endrer registre eller minne. Lagre instruksjonsadresse og årsak slik at operativsystemet kan håndtere unntaket."
      }
    ],
    "examTips": [
      {
        "t": 30,
        "text": "Å stanse for sikkerhets skyld gir lite uttelling. Bruk videresending så snart verdien er tilgjengelig, og stans bare når det er nødvendig."
      },
      {
        "t": 90,
        "text": "Kontroller når resultatet faktisk er klart. Å videresende en verdi før den finnes, regnes som feil."
      }
    ]
  },
  "f9-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Fra fem steg til høyere ytelse"
      },
      {
        "t": 156,
        "title": "Parallellitet i tid og rom"
      },
      {
        "t": 506,
        "title": "Funksjonelle enheter og issue"
      },
      {
        "t": 720,
        "title": "Sanne avhengigheter og navneavhengigheter"
      },
      {
        "t": 873,
        "title": "Skrivekonflikt mellom mul og sub"
      },
      {
        "t": 1090,
        "title": "Registeromdøping med fysiske registre"
      },
      {
        "t": 1587,
        "title": "Statisk planlegging i kompilatoren"
      },
      {
        "t": 1719,
        "title": "Registeromdøping før issue"
      },
      {
        "t": 1847,
        "title": "Spekulasjon og utføring utenfor programrekkefølge"
      },
      {
        "t": 2036,
        "title": "Dataflyt begrenser parallelliteten"
      },
      {
        "t": 2191,
        "title": "Dynamisk planlegging i en løkke"
      },
      {
        "t": 2506,
        "title": "Fullføring i rekkefølge og presise unntak"
      }
    ],
    "moments": [
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 436,
        "what": "To instruksjoner i EX samtidig illustrerer parallellitet i rom"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 659,
        "what": "Hvorfor også henting og dekoding må utvides"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 750,
        "what": "Forskjellen mellom RAW, WAW og WAR"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 965,
        "what": "Treg multiplikasjon overskriver resultatet fra en yngre subtraksjon"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 1244,
        "what": "Tilordningstabellen kobler arkitekturregistre til fysiske registre"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 1418,
        "what": "De nyeste tilordningene bevarer dataflyten gjennom P7 og P8"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 1624,
        "what": "Kompilatoren samler uavhengige operasjoner i én instruksjonspakke"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 2129,
        "what": "Sanne avhengigheter setter grensen for samtidig utføring"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 2290,
        "what": "Dynamisk valg av instruksjoner med klare operander"
      },
      {
        "topic": "5",
        "goal": "T5.2",
        "t": 2536,
        "what": "Fullføring i programrekkefølge sikrer presise unntak"
      }
    ],
    "cards": [
      {
        "topic": "5",
        "t": 436,
        "front": "Hvordan utnytter en superskalar prosessor parallellitet både i tid og i rom?",
        "back": "Ulike steg arbeider samtidig med ulike instruksjoner. I tillegg kan flere funksjonelle enheter utføre hver sin instruksjon i samme steg og sykel."
      },
      {
        "topic": "5",
        "t": 659,
        "front": "Hvorfor holder det ikke å legge til flere utføringsenheter for å oppnå vedvarende IPC over 1?",
        "back": "Hvis prosessoren bare henter og dekoder én instruksjon per sykel, får enhetene for lite arbeid. Henting, dekoding og tilbakeskriving må også kunne håndtere flere instruksjoner per sykel."
      },
      {
        "topic": "5",
        "t": 780,
        "front": "Hvilke registeravhengigheter kan omdøping fjerne, og hvilken må bevares?",
        "back": "WAW er to skrivinger til samme navn. WAR er en lesing fulgt av en skriving til samme navn. Separate fysiske registre fjerner begge navnekonfliktene. RAW må bevares fordi en instruksjon trenger verdien en annen produserer."
      },
      {
        "topic": "5",
        "t": 965,
        "front": "Hvorfor er det feil at x3 ender med 20 etter mul og sub i eksemplet?",
        "back": "Den yngre subtraksjonen skriver $20-10=10$ i sykel 5. Den eldre multiplikasjonen skriver $4\\cdot5=20$ i sykel 7. Uten håndtering av WAW overskriver multiplikasjonen verdien 10 som programmet skulle sett."
      },
      {
        "topic": "5",
        "t": 1286,
        "front": "Hvordan kan to instruksjoner skrive til x3 uten å overskrive hverandres resultater?",
        "back": "Gi første resultat P6 og neste P7. Oppdater tilordningstabellen i programrekkefølge. Senere lesere av x3 får P7, mens tidligere lesere beholder sin opprinnelige tilordning."
      },
      {
        "topic": "5",
        "t": 1624,
        "front": "Hva er fordelen og ulempen ved statisk multi-issue?",
        "back": "Kompilatoren pakker uavhengige operasjoner sammen, noe som forenkler maskinvaren. Den kan imidlertid ikke alltid vite når data blir klare eller hvilke muligheter for parallellitet som oppstår under kjøring."
      },
      {
        "topic": "5",
        "t": 2506,
        "front": "Hvorfor kan I10 utføres mens I8 fortsatt venter i løkkeeksemplet?",
        "back": "I8 trenger resultatet fra I7. I10 har allerede verdien fra x1 og kan derfor utføres mens I8 venter. Slik utnytter prosessoren ledig kapasitet."
      },
      {
        "topic": "5",
        "t": 2536,
        "front": "Hvorfor kan ikke I10 gjøre resultatet synlig straks den er ferdig?",
        "back": "Prosessoren må kunne håndtere et unntak i en eldre instruksjon uten at I10 har endret den synlige tilstanden. En rekkefølgebuffer holder styr på programrekkefølgen slik at instruksjonene kan fullføres i riktig orden."
      }
    ],
    "examTips": []
  },
  "f9-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Fra prosessor til minnesystem"
      },
      {
        "t": 310,
        "title": "Størrelse, pris og aksesstid"
      },
      {
        "t": 374,
        "title": "Gjennomsnittlig aksesstid for to minner"
      },
      {
        "t": 723,
        "title": "Lokalitet i tid og rom"
      },
      {
        "t": 1015,
        "title": "Hvem styrer dataflyttingen?"
      },
      {
        "t": 1265,
        "title": "Oppslag i minnehierarkiet"
      },
      {
        "t": 1388,
        "title": "Datasti for en direktekoblet hurtigbuffer"
      },
      {
        "t": 1884,
        "title": "Oppslag på 24, 12 og 8"
      },
      {
        "t": 2270,
        "title": "Fra adressefelt til kapasitet"
      },
      {
        "t": 2457,
        "title": "Hurtigbuffer i samlebåndet"
      },
      {
        "t": 2552,
        "title": "Skrivetreff og skrivebom"
      }
    ],
    "moments": [
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 374,
        "what": "Vektet aksesstid med én og ti klokkesykler"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 824,
        "what": "To runder gjennom en tabell viser begge lokalitetstypene"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1606,
        "what": "Sekvensielle oppslag forklarer valget av indeksbiter"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1949,
        "what": "Adresse 24 deles i tagg, indeks og blokkforskyvning"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2177,
        "what": "Adresse 8 fortrenger adresse 24 på indeks 2"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2303,
        "what": "Ti indeksbiter og fire byte per blokk gir 4 KiB"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 2487,
        "what": "Samlebåndet venter på data ved bom"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2583,
        "what": "Sammenligning av write-through og write-back"
      }
    ],
    "cards": [
      {
        "topic": "6",
        "t": 452,
        "front": "90 % av oppslagene tar én sykel og resten ti. Hva blir snittet?",
        "back": "$0{,}9\\cdot 1+0{,}1\\cdot 10=1{,}9$ klokkesykler. Tidene er her total tid for hvert utfall."
      },
      {
        "topic": "6",
        "t": 886,
        "front": "Hvordan viser to gjennomløp av en tabell begge typene lokalitet?",
        "back": "Naboelementer ligger på nærliggende adresser og leses rett etter hverandre. Det gir romlig lokalitet. Når neste gjennomløp snart bruker de samme adressene igjen, får vi lokalitet i tid."
      },
      {
        "topic": "6",
        "t": 1949,
        "front": "Hvordan deles byteadresse 24 i en direktekoblet hurtigbuffer på 16 byte med firebytesblokker og 8-bits adresser?",
        "back": "`0001 10 00` gir tagg 1, indeks 2 og forskyvning 0. De to laveste bitene velger byte i blokken, og de to neste velger én av fire linjer."
      },
      {
        "topic": "6",
        "t": 2015,
        "front": "Hvorfor er lik tagg alene utilstrekkelig for treff?",
        "back": "Linjen kan være tom etter oppstart eller tømming. Gyldighetsbiten må være satt i tillegg til at taggen stemmer."
      },
      {
        "topic": "6",
        "t": 2207,
        "front": "Hvorfor blir det bom på adresse 8 når adresse 24 ligger i en direktekoblet hurtigbuffer med fire linjer à fire byte?",
        "back": "Begge bruker indeks 2, men de har ulik tagg. Blokken med adresse 8 må erstatte blokken med adresse 24."
      },
      {
        "topic": "5",
        "t": 2518,
        "front": "Hva holdes igjen ved en databom i MEM i det enkle samlebåndet?",
        "back": "PC og samlebåndsregistrene IF/ID, ID/EX og EX/MEM beholder verdiene sine til dataene er klare. Da kan instruksjonene fortsette."
      },
      {
        "topic": "6",
        "t": 2615,
        "front": "Hvordan sparer write-back minneskrivinger, og hva må hurtigbufferen huske?",
        "back": "Flere endringer i samme blokk kan samles til én tilbakeskriving når blokken kastes ut. En dirty-bit viser om blokken er endret siden den ble hentet eller sist skrevet tilbake."
      },
      {
        "topic": "6",
        "t": 2645,
        "front": "Hva skiller write-allocate fra no-write-allocate ved skrivebom?",
        "back": "Med write-allocate hentes blokken inn og oppdateres i hurtigbufferen. Med no-write-allocate går skrivingen til neste nivå uten at blokken hentes inn."
      }
    ],
    "examTips": [
      {
        "t": 250,
        "text": "Foreleseren trekker fram regneoppgaver om hvordan treffrate påvirker aksesstid og hvordan aksesstid påvirker programytelsen."
      },
      {
        "t": 2397,
        "text": "Øv på å tegne hurtigbufferen og utlede en manglende størrelse, for eksempel antall blokker, fra de andre opplysningene."
      }
    ]
  },
  "f10-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Frister for obligatoriske innleveringer"
      },
      {
        "t": 154,
        "title": "Minnet bak samlebåndet"
      },
      {
        "t": 247,
        "title": "Volatilitet, hastighet og kostnad"
      },
      {
        "t": 515,
        "title": "SRAM og delte bitlinjer"
      },
      {
        "t": 826,
        "title": "Raddekoder og kolonnevalg"
      },
      {
        "t": 987,
        "title": "DRAM-celler, oppfriskning og lesing"
      },
      {
        "t": 1334,
        "title": "Prosessor–minne-gapet og minnebussen"
      },
      {
        "t": 1750,
        "title": "Flash og slitasjeutjevning"
      },
      {
        "t": 1875,
        "title": "Magnetiske disker og sletting i flash"
      },
      {
        "t": 2190,
        "title": "Gjenbruk av åpne DRAM-rader"
      },
      {
        "t": 2317,
        "title": "Avveininger ved større hurtigbufferblokker"
      },
      {
        "t": 2596,
        "title": "Valg av ord i blokken"
      }
    ],
    "moments": [
      {
        "topic": "6",
        "goal": "T6.2",
        "t": 247,
        "what": "Volatilitet skilles fra behovet for oppfriskning"
      },
      {
        "topic": "6",
        "goal": "T6.2",
        "t": 673,
        "what": "Tretilstandsbuffere lar SRAM-celler dele bitlinjer"
      },
      {
        "topic": "6",
        "goal": "T6.2",
        "t": 951,
        "what": "Raddekoder og multipleksere deler adressejobben"
      },
      {
        "topic": "6",
        "goal": "T6.2",
        "t": 1144,
        "what": "Oppfriskning og destruktiv lesing i DRAM"
      },
      {
        "topic": "6",
        "goal": "T6.2",
        "t": 1527,
        "what": "En hel rad gir høy båndbredde tross lang ventetid"
      },
      {
        "topic": "6",
        "goal": "T6.2",
        "t": 1812,
        "what": "Flashkontrolleren fordeler skrivinger over flere fysiske steder"
      },
      {
        "topic": "6",
        "goal": "T6.2",
        "t": 2223,
        "what": "Åpen DRAM-rad gjør neste kolonne raskere å lese"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2443,
        "what": "Større blokker gir bedre romlig lokalitet, men færre plasser"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2631,
        "what": "En multiplekser velger riktig 32-bitsord i blokken"
      }
    ],
    "cards": [
      {
        "topic": "6",
        "t": 247,
        "front": "Hvordan kan SRAM være både statisk og volatilt?",
        "back": "Statisk betyr at verdiene holder seg uten oppfriskning så lenge strømmen er på. Volatilt betyr at de forsvinner når strømmen slås av."
      },
      {
        "topic": "6",
        "t": 736,
        "front": "Hvorfor kan mange SRAM-celler kobles til samme bitlinje?",
        "back": "Raddekoderen aktiverer én ordlinje. Bare den valgte raden driver bitlinjene. Tretilstandsbufferne på de andre radene har høy impedans og er i praksis frakoblet."
      },
      {
        "topic": "6",
        "t": 951,
        "front": "Hvorfor deles adressen i to i et stort SRAM?",
        "back": "En dekoder velger raden, og multipleksere velger de ønskede bitene fra raden. Da slipper man både en dekoder med én utgang per ord og en enorm multiplekser over alle ordene."
      },
      {
        "topic": "6",
        "t": 1111,
        "front": "Hvorfor får DRAM plass til flere bit per areal enn SRAM?",
        "back": "En DRAM-celle bruker én transistor og én kondensator. Låsen i en SRAM-celle krever flere transistorer. Ulempen er at kondensatoren lekker ladning."
      },
      {
        "topic": "6",
        "t": 1144,
        "front": "Hvorfor må en DRAM-rad skrives tilbake både når den leses og når den står ubrukt lenge?",
        "back": "Lesing forstyrrer ladningen i cellene, så verdiene må gjenopprettes. Også ubrukte celler lekker ladning og må friskes opp før verdiene går tapt."
      },
      {
        "topic": "6",
        "t": 1812,
        "front": "Hva gjør flashkontrolleren hvis et program skriver til samme adresse om og om igjen?",
        "back": "Den lar den logiske adressen vise til ulike fysiske steder over tid. Slik fordeles slitasjen fra sletting og programmering."
      },
      {
        "topic": "6",
        "t": 2223,
        "front": "Hvorfor kan to påfølgende DRAM-lesinger ta ulik tid?",
        "back": "Hvis neste ord ligger i den åpne raden, kan det velges direkte fra radbufferen. Ved radbytte i samme bank må den gamle raden lukkes og en ny aktiveres."
      },
      {
        "topic": "6",
        "t": 2443,
        "front": "Hvorfor kan større blokker gi dårligere ytelse ved fast hurtigbufferkapasitet?",
        "back": "Det blir plass til færre uavhengige blokker. Ved svak romlig lokalitet kan ubrukte naboord ta opp plass og fortrenge nyttige data."
      }
    ],
    "examTips": []
  },
  "f10-2": {
    "chapters": [
      {
        "t": 0,
        "title": "To ord i hver blokk"
      },
      {
        "t": 359,
        "title": "Minnesystemets bidrag til CPI"
      },
      {
        "t": 677,
        "title": "Gjennomsnittlig minnelatens"
      },
      {
        "t": 868,
        "title": "Minneintensive og beregningsintensive programmer"
      },
      {
        "t": 1067,
        "title": "Fra direkte tilordnet til fireveis"
      },
      {
        "t": 1284,
        "title": "LRU og fullassosiativ hurtigbuffer"
      },
      {
        "t": 1412,
        "title": "Hvorfor flere hurtigbuffernivåer?"
      },
      {
        "t": 1584,
        "title": "Regneoppgave med ett nivå"
      },
      {
        "t": 1813,
        "title": "To nivåer med oppgitte treffrater"
      },
      {
        "t": 2148,
        "title": "To nivåer med oppgitte bomrater"
      },
      {
        "t": 2432,
        "title": "Blokkvis matrisemultiplikasjon"
      },
      {
        "t": 2588,
        "title": "Fra prosessorbrikke til DRAM"
      }
    ],
    "moments": [
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 293,
        "what": "Første lesing av adresse 8 treffer etter lesing av 12"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 544,
        "what": "Minneventing påvirker kjøretiden gjennom CPI"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1224,
        "what": "Fire taggsammenligninger styrer treffsignal og valg av data"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1314,
        "what": "LRU velger en blokk innenfor settet"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1475,
        "what": "L1-oppslag på kritisk sti begrenser størrelsen"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1748,
        "what": "En bom koster 101 sykler når minnet alene tar 100"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2047,
        "what": "Lokal treffrate på 60 prosent gir 6 prosent av alle oppslag"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2369,
        "what": "Fra lokale bomrater til andelen som når hovedminnet"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2494,
        "what": "Blokkvis matrisemultiplikasjon forkorter avstanden mellom gjenbruk"
      }
    ],
    "cards": [
      {
        "topic": "6",
        "t": 293,
        "front": "Hvorfor gir første lesing av adresse 8 treff etter en lesing av adresse 12 med åttebytesblokker?",
        "back": "Begge ordene ligger i blokken som dekker byte 8–15. Da adresse 12 ble lest inn, fulgte ordet på adresse 8 med."
      },
      {
        "topic": "6",
        "t": 1097,
        "front": "Hva skjer når to blokker med samme indeks brukes vekselvis i en direkte tilordnet hurtigbuffer?",
        "back": "De fortrenger hverandre ved hvert bytte. I en toveis hurtigbuffer kan begge ligge i samme sett samtidig."
      },
      {
        "topic": "6",
        "t": 1224,
        "front": "Hvordan velges dataene ved treff i en fireveis settassosiativ hurtigbuffer?",
        "back": "Indeksen velger et sett. Alle fire taggene sammenlignes parallelt, og hver vei må også være gyldig. Treffsignalene kombineres med ELLER og styrer en multiplekser som velger riktig vei."
      },
      {
        "topic": "6",
        "t": 1314,
        "front": "Hvilken blokk velger LRU når et fullt sett må gi plass?",
        "back": "Den blokken i det aktuelle settet som det er lengst siden ble brukt."
      },
      {
        "topic": "6",
        "t": 1780,
        "front": "L1 tar én sykel og treffer i 90 % av tilfellene. Hovedminnet tar 100 ekstra sykler. Hvorfor blir snittet 11 og ikke 10,9?",
        "back": "Alle oppslag bruker én sykel i L1, også bommene. Dermed blir snittet $1+0{,}10\\cdot100=11$ sykler."
      },
      {
        "topic": "6",
        "t": 2047,
        "front": "L1 treffer på 90 %, og L2 treffer på 60 % av resten. Hvor mange av alle forespørslene stopper i L2?",
        "back": "Bare 10 % når L2. Dermed stopper $0{,}10\\cdot0{,}60=0{,}06$, altså 6 %, der. De resterende 4 % går til hovedminnet."
      },
      {
        "topic": "6",
        "t": 2369,
        "front": "L1, L2 og minne tar henholdsvis 1, 10 og 100 sykler per nivå. Lokale bomrater er 5 % og 30 %. Hva blir gjennomsnittet?",
        "back": "Alle betaler for L1, 5 % for L2 og 1,5 % for hovedminnet. Snittet blir $1+0{,}05\\cdot10+0{,}015\\cdot100=3$ sykler."
      },
      {
        "topic": "6",
        "t": 2556,
        "front": "Hvordan kan blokkvis matrisemultiplikasjon gi færre bom?",
        "back": "Regn på mindre delmatriser som får plass i hurtigbufferen. Da blir det færre andre oppslag mellom to bruk av samme verdi, slik at den oftere ligger der ennå."
      }
    ],
    "examTips": [
      {
        "t": 1780,
        "text": "En klassisk feil er å utelate tiden for oppslaget i hurtigbufferen når forespørselen går videre til minnet."
      },
      {
        "t": 2300,
        "text": "Sjekk om oppgaven oppgir treffrate eller bomrate. Foreleseren anbefaler å regne om til treffrater først hvis du bruker den metoden."
      },
      {
        "t": 2401,
        "text": "Foreleseren kaller beregning av gjennomsnittlig minnelatens med flere nivåer en klassisk eksamensoppgave."
      }
    ]
  },
  "f11-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Undersøkelse og gjesteforelesning"
      },
      {
        "t": 96,
        "title": "Hvorfor trenger vi virtuelt minne?"
      },
      {
        "t": 282,
        "title": "Grensen mellom maskinvare og programvare"
      },
      {
        "t": 474,
        "title": "Virtuelle adresser og fysisk plassering"
      },
      {
        "t": 641,
        "title": "Sider og sidetabeller"
      },
      {
        "t": 826,
        "title": "Sidenummer og sideforskyvning"
      },
      {
        "t": 985,
        "title": "Fysisk minne til prosess A"
      },
      {
        "t": 1173,
        "title": "TLB og kostnaden ved bom"
      },
      {
        "t": 1391,
        "title": "Datasti for en fullassosiativ TLB"
      },
      {
        "t": 2058,
        "title": "Parallelle oppslag i TLB og hurtigbuffer"
      },
      {
        "t": 2289,
        "title": "Privilegier, systemkall og kontekstbytte"
      },
      {
        "t": 2549,
        "title": "Sidefeil og vekselområde"
      }
    ],
    "moments": [
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 504,
        "what": "Stakk og haug får virtuelle adresser uavhengig av fysisk plassering"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 859,
        "what": "Sider på 4 KiB gir tolv uendrede adressebiter"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 1047,
        "what": "Prosess A får virtuell side 0 på fysisk side 3"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 1269,
        "what": "TLB-bom gjør dataoppslaget avhengig av sidetabelloppslaget"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 1679,
        "what": "Fire parallelle taggsammenligninger kombineres med gyldighetsbiter"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 1930,
        "what": "Valgt fysisk sidenummer fyller bit 29 til 12"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 2088,
        "what": "Indeks innenfor sideforskyvningen muliggjør parallelle oppslag"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2188,
        "what": "Doblet assosiativitet sparer én indeksbit ved uendret kapasitet"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 2383,
        "what": "Systemkall overfører kontroll til privilegert operativsystemkode"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 2474,
        "what": "Prosessens tilstand lagres for senere gjenopptakelse"
      }
    ],
    "cards": [
      {
        "topic": "6",
        "t": 641,
        "front": "Hva er avveiningen ved valg av sidestørrelse?",
        "back": "Små sider gir mange sideoppføringer å holde styr på. Store sider kan gi mye ubrukt plass i hver tildelt side."
      },
      {
        "topic": "6",
        "t": 889,
        "front": "Hvilken del av en 32-bits virtuell byteadresse oversettes når sidene er 4 KiB?",
        "back": "Hver side har $2^{12}$ byte. Bit 11–0 er forskyvningen og beholdes. Bit 31–12 utgjør det virtuelle sidenummeret som oversettes."
      },
      {
        "topic": "6",
        "t": 1269,
        "front": "Hvorfor kan en TLB-bom koste mye selv om siden ligger i hovedminnet?",
        "back": "Oversettelsen må finnes i sidetabellen. I den enkle modellen må dette oppslaget fullføres før den fysiske adressen kan brukes til å hente dataene."
      },
      {
        "topic": "6",
        "t": 1679,
        "front": "Hvordan oppdager en fullassosiativ TLB med fire oppføringer et treff?",
        "back": "Det virtuelle sidenummeret sammenlignes med alle fire taggene parallelt. Hver likhet må kombineres med oppføringens gyldighetsbit. ELLER av de fire resultatene gir treffsignalet."
      },
      {
        "topic": "6",
        "t": 1930,
        "front": "Hvor mange bit må TLB-en levere til en 30-bits fysisk adresse med sider på 4 KiB?",
        "back": "$30-12=18$ bit til det fysiske sidenummeret. De tolv laveste bitene kommer direkte fra den virtuelle adressen."
      },
      {
        "topic": "6",
        "t": 2088,
        "front": "Når kan hurtigbufferen velge sett mens TLB-en oversetter adressen?",
        "back": "Når alle indeksbitene ligger i sideforskyvningen. De er uendret ved oversettelse, så settets tagger kan leses mens TLB-en finner det fysiske sidenummeret."
      },
      {
        "topic": "6",
        "t": 2321,
        "front": "Hvorfor må operativsystemet beskytte sidetabellen mot skriving fra brukermodus?",
        "back": "Et program som selv kunne endre oversettelsene, kunne gitt seg tilgang til fysiske sider som tilhører andre prosesser eller operativsystemet."
      },
      {
        "topic": "6",
        "t": 2474,
        "front": "Hvorfor trenger ikke operativsystemet kopiere hele prosessminnet ved et kontekstbytte?",
        "back": "Minnesidene kan ligge i ro så lenge de er beskyttet. Operativsystemet må bevare blant annet programtelleren, registerverdiene og informasjonen om hvilke sider prosessen bruker."
      }
    ],
    "examTips": []
  },
  "f11-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Sidefeil under en load-instruksjon"
      },
      {
        "t": 167,
        "title": "Presise unntak og kostbare kontekstbytter"
      },
      {
        "t": 357,
        "title": "Ny side eller ulovlig tilgang?"
      },
      {
        "t": 486,
        "title": "Virtuelle maskiner og hypervisorer"
      },
      {
        "t": 680,
        "title": "Fra én prosessor til flere"
      },
      {
        "t": 967,
        "title": "Effektgrensen og flere kjerner"
      },
      {
        "t": 1243,
        "title": "Uavhengige kjøringer og dataavhengigheter"
      },
      {
        "t": 1336,
        "title": "Amdahls lov og skalering"
      },
      {
        "t": 1604,
        "title": "Flynns taksonomi"
      },
      {
        "t": 1820,
        "title": "Fireveis SIMD og forgreninger"
      },
      {
        "t": 1974,
        "title": "Arbeidsfordeling i heterogene systemer"
      },
      {
        "t": 2343,
        "title": "Prosessortypene i M1 Pro"
      }
    ],
    "moments": [
      {
        "topic": "5",
        "goal": "T5.2",
        "t": 36,
        "what": "Et presist unntak lar prosessen prøve samme load på nytt"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 68,
        "what": "Operativsystemet henter siden og oppdaterer oversettelsen"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 357,
        "what": "Manglende allokering skilles fra ulovlig minnetilgang"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 522,
        "what": "Hypervisoren gir flere operativsystemer hver sin virtuelle maskin"
      },
      {
        "topic": "1",
        "goal": "T1.4",
        "t": 1121,
        "what": "Flere kjerner krever parallell programvare for å utnyttes"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 1336,
        "what": "Den sekvensielle delen står fast fra to til åtte prosessorer"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 1433,
        "what": "Fast og voksende problemstørrelse gir ulike former for skalering"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 1699,
        "what": "Uavhengige instruksjonsstrømmer i MIMD sammenlignes med SIMD"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 1820,
        "what": "Én SIMD-instruksjon styrer fire uavhengige addisjoner"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 2443,
        "what": "GPU og domenespesifikk akselerator gir ulik programmerbarhet"
      }
    ],
    "cards": [
      {
        "topic": "5",
        "t": 36,
        "front": "Hvor skal den lagrede programtelleren peke etter en sidefeil i en load-instruksjon?",
        "back": "På selve load-instruksjonen. Ved et presist unntak er tidligere instruksjoner fullført, mens denne og senere instruksjoner ikke har endret den synlige tilstanden. Da kan lastingen prøves igjen."
      },
      {
        "topic": "6",
        "t": 104,
        "front": "Hva må skje før prosess A kan lese en side som ligger på disk?",
        "back": "Operativsystemet henter siden inn i fysisk minne og oppdaterer sidetabellen. I eksemplet oppdaterer det også TLB-en, gjenoppretter prosessens tilstand og lar den prøve instruksjonen igjen i brukermodus."
      },
      {
        "topic": "6",
        "t": 357,
        "front": "Hva kan en sidefeil bety hvis siden heller ikke finnes på disk?",
        "back": "En lovlig side kan mangle fordi den ennå ikke er opprettet. Da kan operativsystemet tildele den. Ved ulovlig tilgang kan operativsystemet avslutte prosessen."
      },
      {
        "topic": "6",
        "t": 522,
        "front": "Hvilken illusjon gir en hypervisor hvert gjesteoperativsystem?",
        "back": "Hvert operativsystem opplever at det har sin egen maskin. Hypervisoren fordeler de fysiske ressursene mellom de virtuelle maskinene."
      },
      {
        "topic": "7",
        "t": 1368,
        "front": "Hvorfor gir stadig flere prosessorer avtakende gevinst for en fast oppgave?",
        "back": "Den parallelle delen tar kortere tid, mens den sekvensielle delen tar like lang tid. Etter hvert dominerer den sekvensielle delen kjøretiden."
      },
      {
        "topic": "7",
        "t": 1433,
        "front": "Hva skjer med arbeidsmengden når antallet prosessorer dobles ved sterk og svak skalering?",
        "back": "Ved sterk skalering er den totale oppgaven den samme. Ved svak skalering dobles også arbeidsmengden, slik at arbeidet per prosessor holdes konstant."
      },
      {
        "topic": "7",
        "t": 1820,
        "front": "Hva skiller fireveis SIMD-addisjon fra fire uavhengige prosessorkjerner i MIMD?",
        "back": "SIMD henter og dekoder én felles addisjonsinstruksjon som brukes på fire uavhengige elementpar. I MIMD kan hver kjerne følge sin egen instruksjonsstrøm."
      },
      {
        "topic": "7",
        "t": 2127,
        "front": "Når passer en arbeidslast godt for SIMD, og når passer en CPU-kjerne bedre?",
        "back": "SIMD passer når mange uavhengige elementer skal behandles likt. Ved uregelmessige forgreninger kan mange SIMD-enheter stå ubrukte. En CPU-kjerne kan da utnytte parallellitet mellom enkeltinstruksjoner."
      }
    ],
    "examTips": []
  },
  "gjest-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Arm og Mali i Trondheim"
      },
      {
        "t": 373,
        "title": "Lav latenstid i CPU-kjerner"
      },
      {
        "t": 658,
        "title": "SIMD og energieffektive kjerner"
      },
      {
        "t": 817,
        "title": "Fra 3D-punkter til piksler"
      },
      {
        "t": 1006,
        "title": "Gjennomstrømming og Amdahls lov"
      },
      {
        "t": 1169,
        "title": "Mange tråder skjuler ventetid"
      },
      {
        "t": 1322,
        "title": "SIMT og forgreninger i en warp"
      },
      {
        "t": 1541,
        "title": "Spesialisert maskinvare i grafikkprosessorer"
      },
      {
        "t": 1696,
        "title": "Direkte gjengivelse og minnetrafikk"
      },
      {
        "t": 1912,
        "title": "Flisbasert gjengivelse på mobil"
      },
      {
        "t": 2162,
        "title": "Utsatt behandling av hjørnepunkter"
      },
      {
        "t": 2410,
        "title": "Avveininger mellom CPU og GPU"
      }
    ],
    "moments": [
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 496,
        "what": "Superskalare kjerner kjører uavhengige instruksjoner parallelt"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 658,
        "what": "Én SIMD-instruksjon behandler fire 32-bits tall"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 756,
        "what": "Store og små kjerner fordeler mobilens arbeidsoppgaver"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 909,
        "what": "Viser parallellitet per hjørnepunkt og per fragment"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 1097,
        "what": "Serielt arbeid setter en grense for gevinsten av flere kjerner"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 1260,
        "what": "Ti klare tråder holder regneenhetene opptatt mens 990 venter"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 1353,
        "what": "En warp deler instruksjonshenting mellom tråder med egne data"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 1476,
        "what": "Addisjon og subtraksjon i ulike grener krever maskering"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 1973,
        "what": "Lokal flislagring reduserer trafikken til hovedminnet"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 2195,
        "what": "Utsatt behandling av hjørnepunkter sparer båndbredde"
      }
    ],
    "cards": [
      {
        "topic": "7",
        "t": 658,
        "front": "Hvor mange 32-bits tall kan en 128-bits SIMD-operasjon behandle samtidig?",
        "back": "Fire. Den samme operasjonen utføres på alle fire tallene. Gevinsten avhenger av at prosessoren får data raskt nok."
      },
      {
        "topic": "7",
        "t": 1006,
        "front": "Hvorfor prioriterer en GPU gjennomstrømming når den tegner et bilde?",
        "back": "Brukeren trenger hele bildet. Det betyr mer hvor raskt alle trekantene behandles enn hvor raskt den første blir ferdig."
      },
      {
        "topic": "7",
        "t": 1260,
        "front": "Hvordan kan GPU-en i eksemplet holde ti enheter i arbeid når 990 av 1000 tråder venter på minnet?",
        "back": "Den velger de ti trådene som har arbeid klart. Slik skjules ventetiden uten at selve minneaksessene går raskere."
      },
      {
        "topic": "7",
        "t": 1353,
        "front": "Hva deler trådene i en warp ved SIMT, og hva har de hver for seg?",
        "back": "De deler instruksjonshentingen og utfører samme instruksjon. Hver tråd har egne registerverdier og kan arbeide på ulike data."
      },
      {
        "topic": "7",
        "t": 1476,
        "front": "Hva skjer når noen tråder i en warp skal addere og andre skal subtrahere i hver sin gren?",
        "back": "I eksemplet kjøres grenene etter tur. Trådene som ikke hører til den aktive grenen, maskeres ut. Hvis alle velger samme gren, unngår man denne oppdelingen."
      },
      {
        "topic": "7",
        "t": 1759,
        "front": "Hvorfor kan en ny piksel kreve lesing før skriving?",
        "back": "En dybdetest må avgjøre om det nye fragmentet er synlig. Ved delvis gjennomsiktighet må den gamle fargen også leses for å blande fargene."
      },
      {
        "topic": "7",
        "t": 1973,
        "front": "Hvordan sparer fliser på 16 × 16 piksler minnetrafikk på mobilen?",
        "back": "En flis er liten nok til å ligge på brikken. Dybdetester og fargeblanding kan gjøres lokalt før den ferdige flisen skrives til hovedminnet."
      },
      {
        "topic": "7",
        "t": 2195,
        "front": "Hva vinner og taper GPU-en ved å beregne bare posisjonene til hjørnepunktene først?",
        "back": "Mindre data må lagres mellom stegene, og usynlige trekanter kan forkastes tidlig. Senere beregninger kan måtte gjentas for punkter som brukes i flere fliser."
      }
    ],
    "examTips": []
  },
  "f12-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Øvingsgodkjenning og oppsummeringsforelesning"
      },
      {
        "t": 156,
        "title": "Hvorfor trenger vi flere CPU-kjerner?"
      },
      {
        "t": 415,
        "title": "Parallell summering av 500 elementer"
      },
      {
        "t": 634,
        "title": "OpenMP, delsummer og barrierer"
      },
      {
        "t": 820,
        "title": "Trådkostnader og oppvarming før måling"
      },
      {
        "t": 1164,
        "title": "Når minnebussen blir flaskehalsen"
      },
      {
        "t": 1331,
        "title": "Mer beregning per byte"
      },
      {
        "t": 1589,
        "title": "Flerkjerneprosessorer, delt og distribuert minne"
      },
      {
        "t": 1750,
        "title": "Fra private hurtigbuffere til delt LLC"
      },
      {
        "t": 2175,
        "title": "Ulike rekkefølger gir ulike resultater"
      },
      {
        "t": 2492,
        "title": "Kritiske seksjoner og LR/SC"
      },
      {
        "t": 2616,
        "title": "To kopier av samme adresse"
      }
    ],
    "moments": [
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 540,
        "what": "Ti tråder summerer 50 elementer hver"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 697,
        "what": "Gjensidig utelukkelse beskytter totalsummen før en barriere"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 1133,
        "what": "Oppvarming gir mer sammenlignbare ytelsesmålinger"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 1269,
        "what": "Flere kjerner kan mette den delte minnebussen"
      },
      {
        "topic": "7",
        "goal": "T7.1",
        "t": 1457,
        "what": "Mer beregning per hentet verdi øker gevinsten ved parallellisering"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 1682,
        "what": "Samme fysiske adresse sammenlignes i delt og distribuert minne"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 2028,
        "what": "En forespørsel rutes til riktig del av siste hurtigbuffernivå"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 2269,
        "what": "Rekkefølgen på to prosessers minneoperasjoner endrer registerverdiene"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 2555,
        "what": "En konkurrerende skriving får store-conditional til å feile"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 2648,
        "what": "Én kjerne ser 3 mens en annen fortsatt leser 4"
      }
    ],
    "cards": [
      {
        "topic": "7",
        "t": 571,
        "front": "Hvordan fordeles summeringen av 500 tall på ti tråder i eksemplet?",
        "back": "Hver tråd summerer 50 egne elementer i en privat akkumulator. Til slutt kombineres de ti delsummene. Dermed trenger ikke trådene å konkurrere om en felles sum for hvert element."
      },
      {
        "topic": "7",
        "t": 728,
        "front": "Hvorfor trengs en barriere når bare én tråd om gangen får oppdatere totalsummen?",
        "back": "Den kritiske seksjonen hindrer at oppdateringer overskriver hverandre. Barrieren sørger for at alle trådene har bidratt før resultatet skrives ut."
      },
      {
        "topic": "7",
        "t": 1133,
        "front": "Hvorfor kan første måling favorisere parallell kode hvis den sekvensielle varianten alltid kjøres først?",
        "back": "Den første kjøringen kan varme opp hurtigbuffere og andre strukturer som neste kjøring drar nytte av. Varm opp før sammenligning og gjenta målingene."
      },
      {
        "topic": "7",
        "t": 1269,
        "front": "Hvorfor kan ti kjerner summere en stor tabell omtrent like sakte som én?",
        "back": "Kjernene deler minnebussen. Hvis båndbredden allerede er brukt opp, kan flere regneenheter ikke få data raskere. Dette er foreleserens sannsynlige forklaring på målingen."
      },
      {
        "topic": "7",
        "t": 1457,
        "front": "Hvorfor økte den parallelle gevinsten da hver tabellverdi krevde mer beregning?",
        "back": "Mengden arbeid per hentet byte økte. Da ble prosessering en større del av kjøretiden, og flere kjerner kunne gjøre mer nyttig arbeid parallelt."
      },
      {
        "topic": "7",
        "t": 1682,
        "front": "Hva forteller fysisk adresse x om forskjellen mellom delt og distribuert minne?",
        "back": "Med delt adresserom viser x til samme sted fra begge prosessorer. Med separate adresserom kan x vise til ulike steder, og prosessorene kan utveksle data med meldinger."
      },
      {
        "topic": "7",
        "t": 2079,
        "front": "Hvordan kan en kjerne dra nytte av at en annen allerede har lest en adresse?",
        "back": "Etter bom i private L1 og L2 kan kjernen finne blokken i delt L3. Da slipper den å hente blokken fra DRAM igjen."
      },
      {
        "topic": "7",
        "t": 2555,
        "front": "Hva skjer hvis en annen kjerne skriver til samme ord mellom load-reserved og store-conditional?",
        "back": "Reservasjonen brytes. Store-conditional mislykkes uten å skrive verdien, og programmet kan prøve på nytt med en ny load-reserved."
      }
    ],
    "examTips": []
  },
  "f12-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Koherens når CPU-kjernene deler data"
      },
      {
        "t": 232,
        "title": "Minnekonsistens på tvers av adresser"
      },
      {
        "t": 326,
        "title": "Klynger og meldinger mellom noder"
      },
      {
        "t": 576,
        "title": "Uavhengige forespørsler i datasentre"
      },
      {
        "t": 798,
        "title": "Flere maskinvaretråder på én kjerne"
      },
      {
        "t": 962,
        "title": "Generelle prosessorer og spesialiserte akseleratorer"
      },
      {
        "t": 1311,
        "title": "TPU og systoliske matriser"
      },
      {
        "t": 1658,
        "title": "Programvarestøtte for akseleratorer"
      },
      {
        "t": 1811,
        "title": "SIMT, warper og trådblokker"
      },
      {
        "t": 2096,
        "title": "Forgreninger og maskering i en warp"
      },
      {
        "t": 2322,
        "title": "Roofline-modellen og aritmetisk intensitet"
      },
      {
        "t": 2603,
        "title": "Hvorfor kombinere ulike prosessortyper?"
      }
    ],
    "moments": [
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 44,
        "what": "Delt L3 holder oversikt over private kopier"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 139,
        "what": "CPU 1 leverer tilbake oppdatert x før CPU 2 leser"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 232,
        "what": "Kan skriving til B bli synlig før skriving til A?"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 421,
        "what": "Noder med separat minne utveksler meldinger over nettverket"
      },
      {
        "topic": "7",
        "goal": "T7.2",
        "t": 893,
        "what": "Tre former for flertråding sammenlignes etter når trådene bytter"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 1436,
        "what": "TPU-en har egne minner for vekter og aktiveringsverdier"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 1934,
        "what": "En annen warp kan kjøre mens den første venter"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 2225,
        "what": "Ulike veivalg innad i en warp gir inaktive tråder"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 2478,
        "what": "Skrått og flatt ytelsestak viser ulike flaskehalser"
      },
      {
        "topic": "7",
        "goal": "T7.3",
        "t": 2512,
        "what": "Fire FLOP per byte og fire GFLOP/s plasseres i Roofline-diagrammet"
      }
    ],
    "cards": [
      {
        "topic": "7",
        "t": 139,
        "front": "L3 har x = 4, men CPU 1 har skrevet x = 3 lokalt. Hvordan får CPU 2 riktig verdi i eksemplet?",
        "back": "L3-kontrolleren vet at CPU 1 har skriverett. Den ber CPU 2 prøve igjen og får CPU 1 til å levere tilbake den oppdaterte blokken. Neste oppslag gir 3."
      },
      {
        "topic": "7",
        "t": 232,
        "front": "Hva skiller koherens fra minnekonsistens i eksemplet med adressene A og B?",
        "back": "Koherens krever en felles rekkefølge på skrivinger til samme adresse. Konsistensmodellen avgjør blant annet om en annen kjerne kan se skrivingen til B før skrivingen til A når programmet skrev A først."
      },
      {
        "topic": "7",
        "t": 893,
        "front": "Når skifter en kjerne tråd ved grovkornet, finkornet og simultan flertråding?",
        "back": "Grovkornet flertråding bytter ved en lang ventetid, for eksempel en kostbar bom. Finkornet flertråding bytter hver sykel. Simultan flertråding kan starte instruksjoner fra flere tråder i samme sykel."
      },
      {
        "topic": "7",
        "t": 1098,
        "front": "Hvorfor kan en heltallsaddisjon koste langt mer energi enn selve regneoperasjonen?",
        "back": "En generell CPU må også hente og dekode instruksjonen, lese operander fra registerfilen og skrive tilbake resultatet."
      },
      {
        "topic": "7",
        "t": 1468,
        "front": "Hvordan utnytter en TPU et systolisk rutenett til matriseberegninger?",
        "back": "Regneenhetene ligger i et rutenett der data flyter mellom enhetene etter beregningens avhengigheter. Når mønsteret er konfigurert, trengs det lite instruksjonsstyring per regneoperasjon."
      },
      {
        "topic": "7",
        "t": 1934,
        "front": "Hvorfor trenger en GPU flere klare warper enn den kan kjøre samtidig?",
        "back": "Når én warp må vente på data, kan kjernen velge en annen som er klar. Slik skjules ventetid ved hjelp av parallelliteten programmet tilbyr."
      },
      {
        "topic": "7",
        "t": 2291,
        "front": "Hvorfor kan en forgrening være effektiv selv om noen GPU-tråder legger til én og andre setter verdien til null?",
        "back": "Hvis alle trådene i hver warp velger samme gren, kan hele gruppen jobbe samtidig. Ved ulike valg innenfor én warp må tråder maskeres bort mens den andre grenen kjøres."
      },
      {
        "topic": "7",
        "t": 2478,
        "front": "Hva begrenser ytelsen på den skrå og den flate delen av Roofline-modellen?",
        "back": "På den skrå delen begrenser minnebåndbredden ytelsen. Flere operasjoner per byte hever ytelsestaket. På den flate delen er regnekapasiteten begrensningen."
      }
    ],
    "examTips": [
      {
        "t": 326,
        "text": "For koherens og konsistens avgrenser foreleseren pensum til å kjenne problemene. Han går ikke inn på detaljene i de ulike protokollene."
      },
      {
        "t": 1028,
        "text": "Foreleseren fremhever det felles prinsippet bak GPU-er, vektorprosessorer og SIMD-instruksjoner som særlig viktig."
      }
    ]
  },
  "f13-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Eksamen og vurdering"
      },
      {
        "t": 254,
        "title": "Forberedelser og hjelpemidler"
      },
      {
        "t": 627,
        "title": "Sensorveiledning, begrunnelse og klage"
      },
      {
        "t": 996,
        "title": "Minneaksesser og kjøretid"
      },
      {
        "t": 1192,
        "title": "Treff og bom med ett nivå"
      },
      {
        "t": 1282,
        "title": "Gjennomsnittlig aksesstid med to nivåer"
      },
      {
        "t": 1539,
        "title": "Poeng for tallsvar og forklaring"
      },
      {
        "t": 1668,
        "title": "Hurtigbufferens indeks og tagg"
      },
      {
        "t": 1890,
        "title": "Adresseformat i direkte tilordnet hurtigbuffer"
      },
      {
        "t": 2212,
        "title": "Toveis og fireveis settassosiativ hurtigbuffer"
      },
      {
        "t": 2436,
        "title": "Virtuelle adresser og TLB"
      }
    ],
    "moments": [
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1124,
        "what": "Hvorfor også en bom koster et oppslag i hurtigbufferen"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1343,
        "what": "Summerer forsinkelsene langs veien til L2 og hovedminnet"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1375,
        "what": "Tolker lokal treffrate i L2 etter bom i L1"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1441,
        "what": "Vekter tre mulige aksesstider og får seks klokkesykler"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 1963,
        "what": "Regner ut antall linjer fra kapasitet og blokkstørrelse"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2118,
        "what": "Sekvensielle aksesser forklarer plasseringen av indeksbitene"
      },
      {
        "topic": "6",
        "goal": "T6.1",
        "t": 2276,
        "what": "Endrer adresseformatet når hver indeks får to plasser"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 2500,
        "what": "Operativsystemet styrer hvilke fysiske adresser prosessene får bruke"
      },
      {
        "topic": "6",
        "goal": "T6.3",
        "t": 2592,
        "what": "Slår opp sidetilordning og skrivetillatelse i TLB"
      }
    ],
    "cards": [
      {
        "topic": "6",
        "t": 1222,
        "front": "En hurtigbuffer treffer i 90 % av tilfellene. Oppslaget tar én syklus og hovedminnet ti ekstra. Hva blir gjennomsnittet?",
        "back": "Treff tar én syklus og bom tar elleve. Gjennomsnittet blir $0{,}9\\cdot1+0{,}1\\cdot11=2$ sykluser."
      },
      {
        "topic": "6",
        "t": 1375,
        "front": "L1 treffer på 90 % av forespørslene. L2 har lokal treffrate på 50 %. Hvor stor andel av alle forespørsler treffer i L2?",
        "back": "Bare 10 % når L2. Halvparten av disse treffer der, altså 5 % av alle forespørslene."
      },
      {
        "topic": "6",
        "t": 1441,
        "front": "L1, L2 og minnet tar henholdsvis 2, 15 og 50 sykluser per oppslag. Hva blir snittet ved lokale treffrater på 90 % og 50 %?",
        "back": "De tre mulige veiene tar 2, 17 og 67 sykluser. Vektet snitt blir $0{,}9\\cdot2+0{,}05\\cdot17+0{,}05\\cdot67=6$ sykluser."
      },
      {
        "topic": "6",
        "t": 1963,
        "front": "Hvordan deles en 32-bits byteadresse opp for en direkte tilordnet hurtigbuffer på 256 KiB med 64 byte per blokk?",
        "back": "Det er $2^{18}/2^6=2^{12}$ linjer. Fra høyeste til laveste bit får vi 14 bit tagg, 12 bit indeks og 6 bit blokkforskyvning."
      },
      {
        "topic": "6",
        "t": 2118,
        "front": "Hvorfor legges indeksen rett over blokkforskyvningen?",
        "back": "Disse bitene endres raskest når vi går fra blokk til blokk. Ved sekvensiell lesing bruker vi dermed alle indeksene før vi kommer tilbake til den første."
      },
      {
        "topic": "6",
        "t": 2373,
        "front": "Hva blir adresseformatet med fire veier, 256 KiB, 64 byte per blokk og 32-bits byteadresser?",
        "back": "4096 linjer fordeles på 1024 sett. Det gir 10 indeksbit. Blokkforskyvningen er fortsatt 6 bit, så taggen får 16 bit."
      },
      {
        "topic": "6",
        "t": 2592,
        "front": "Hva kan prosessoren finne ut ved et TLB-treff før en skriveoperasjon?",
        "back": "Den finner hvilken fysisk sideramme den virtuelle siden er tilordnet, og om prosessen har lov til å skrive til siden."
      }
    ],
    "examTips": [
      {
        "t": 157,
        "text": "Eksamen skal dekke pensum bredt og også prøve hvor godt du forstår stoffet."
      },
      {
        "t": 254,
        "text": "Øv på tidligere oppgaver så de enkle delene går raskt. RISC-V-referansekortet følger med, så du trenger ikke pugge instruksjonsformatene."
      },
      {
        "t": 315,
        "text": "En ordliste følger med eksamen. Foreleseren anbefaler å ta med en tillatt kalkulator."
      },
      {
        "t": 441,
        "text": "Prøv å forklare hvorfor løsningene fungerer før du eventuelt pugger for å spare tid."
      },
      {
        "t": 471,
        "text": "Bruk eksamener fra og med ordinær eksamen høsten 2024. Konten sommeren 2024 hadde et annet pensum."
      },
      {
        "t": 596,
        "text": "Foreleseren sikter mot en vanskeligere eksamen enn året før for å skille bedre mellom de beste besvarelsene."
      },
      {
        "t": 627,
        "text": "Sensorveiledningen legges ut dagen etter eksamen. Begrunn alternative løsninger på forumet slik at sensorene kan vurdere dem."
      },
      {
        "t": 779,
        "text": "Poengoversikten kommer på Canvas. Sammenlign den med besvarelsen og sensorveiledningen før du vurderer å klage."
      },
      {
        "t": 1282,
        "text": "Gjennomsnittlig aksesstid er en gjenganger på eksamen. Øv på å lese tabeller med flere nivåer av hurtigbuffer."
      },
      {
        "t": 1570,
        "text": "Tallsvar og begrunnelse kan gi separate poeng. I eksemplet gir tallet to poeng og metoden fire, også ved en ren regnefeil."
      },
      {
        "t": 2373,
        "text": "Øv på å tegne hurtigbufferen og regne ut adressefeltene selv for ulike antall veier."
      }
    ]
  },
  "f13-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Multiplikasjon med skift og addisjon"
      },
      {
        "t": 215,
        "title": "Divisjon og avhengige delresultater"
      },
      {
        "t": 437,
        "title": "CPI, sykeltid og maskinvarekostnad"
      },
      {
        "t": 682,
        "title": "Kontrollord for add i enkeltsykelprosessoren"
      },
      {
        "t": 918,
        "title": "Bitbredder og uønskede minneaksesser"
      },
      {
        "t": 1073,
        "title": "Kontrollsignaler gjennom samlebåndet"
      },
      {
        "t": 1320,
        "title": "Mangelfulle datastier på eksamen"
      },
      {
        "t": 1410,
        "title": "Les-bruk-farer og videresending"
      },
      {
        "t": 1640,
        "title": "Faredeteksjon og bobler"
      },
      {
        "t": 1799,
        "title": "Presise unntak og omstart"
      },
      {
        "t": 2036,
        "title": "Registerfarer og utføring utenfor rekkefølge"
      },
      {
        "t": 2315,
        "title": "Felles prinsipper og eksamensforberedelser"
      }
    ],
    "moments": [
      {
        "topic": "3",
        "goal": "T3.3",
        "t": 185,
        "what": "Uavhengige delprodukter kan summeres i et tre"
      },
      {
        "topic": "1",
        "goal": "T1.3",
        "t": 529,
        "what": "Sammenligner CPI og sykeltid for tre prosessortyper"
      },
      {
        "topic": "4",
        "goal": "T4.1",
        "t": 622,
        "what": "Gjenbruk av maskinvare reduserer arealet i flersykelprosessoren"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 788,
        "what": "Følger registeroperandene til ALU-en og velger kontrollsignalene for add"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 951,
        "what": "Forklarer hvorfor MemRead ikke kan være likegyldig"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1165,
        "what": "Følger kontrollsignaler fra dekoding til steget der de brukes"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1447,
        "what": "Viser hvorfor and må vente på x2 fra minnet"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1640,
        "what": "Faredeteksjonsenheten oppdager en avhengighet og setter inn en boble"
      },
      {
        "topic": "5",
        "goal": "T5.2",
        "t": 1860,
        "what": "Trekker grensen mellom fullførte og forkastede instruksjoner ved unntak"
      },
      {
        "topic": "5",
        "goal": "T5.3",
        "t": 2247,
        "what": "Fullføring i programrekkefølge gjør presise unntak mulig"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 374,
        "front": "Hvorfor er det vanskeligere å parallellisere enkel divisjon enn multiplikasjon?",
        "back": "Delproduktene i en multiplikasjon kan beregnes uavhengig. Ved divisjon avgjør en prøvesubtraksjon hvilken rest neste steg skal bruke."
      },
      {
        "topic": "1",
        "t": 560,
        "front": "Hvorfor kan et femstegs samlebånd slå en enkeltsykelprosessor når begge i beste fall har CPI lik én?",
        "back": "Samlebåndet deler arbeidet i korte steg som overlapper. Det kan dermed fullføre én instruksjon per syklus med kortere sykeltid når samlebåndet er fylt."
      },
      {
        "topic": "3",
        "t": 854,
        "front": "Hvordan skal resultatet av `add` skrives tilbake i enkeltsykelprosessoren?",
        "back": "Velg ALU-resultatet med `MemToReg = 0` og aktiver `RegWrite = 1`. Både `MemRead` og `MemWrite` skal være 0."
      },
      {
        "topic": "3",
        "t": 951,
        "front": "Hvorfor er `MemRead = X` feil for `add` selv om vi ignorerer minnedataene?",
        "back": "Et utilsiktet oppslag kan endre innholdet i hurtigbufferen. Et forsøk på å lese en beskyttet side kan også utløse et unntak."
      },
      {
        "topic": "5",
        "t": 1447,
        "front": "Hvorfor må `and` vente én syklus når forrige instruksjon laster x2 som `and` skal bruke?",
        "back": "Lastingen leverer x2 først ved slutten av syklus 4. ALU-en trenger operanden tidligere i samme syklus. Etter én ventesyklus kan verdien videresendes fra samlebåndsregisteret til ALU-en."
      },
      {
        "topic": "5",
        "t": 1576,
        "front": "Hvordan kan en instruksjon lese en ny registerverdi i samme syklus som den skrives?",
        "back": "I registerfila i eksemplet skjer skriving i første halvdel av syklusen og lesing i andre halvdel."
      },
      {
        "topic": "5",
        "t": 1929,
        "front": "Hva forteller `scause` og `sepc` operativsystemet når en lasteinstruksjon gir et sideunntak?",
        "back": "`scause` angir årsaken. `sepc` inneholder adressen til lasteinstruksjonen, slik at den kan kjøres på nytt når problemet er løst."
      },
      {
        "topic": "5",
        "t": 2282,
        "front": "Hvordan samarbeider registeromdøping og en reorder buffer ved presise unntak?",
        "back": "Registeromdøping holder foreløpige verdier atskilt fra de fullførte. En reorder buffer holder styr på programrekkefølgen slik at eldre instruksjoner kan fullføres og yngre resultater forkastes."
      }
    ],
    "examTips": [
      {
        "t": 30,
        "text": "Enkel multiplikasjon og divisjon er pensum og kan prøves på eksamen."
      },
      {
        "t": 123,
        "text": "Detaljene i den optimaliserte multiplikasjonsenheten ligger i utkanten av pensum. Prioriter prinsippene i den enkle varianten."
      },
      {
        "t": 341,
        "text": "Regn på papir først og følg deretter bitmønstrene gjennom maskinvaren."
      },
      {
        "t": 374,
        "text": "Avanserte divisjonsteknikker med oppslagstabeller ligger utenfor pensum."
      },
      {
        "t": 918,
        "text": "Sjekk bitbredden på hvert kontrollsignal. Mange overser at flere signaler i flersykelprosessoren trenger mer enn én bit."
      },
      {
        "t": 1041,
        "text": "En vanlig oppgave er å sette opp kontrollordet for en gitt instruksjon ut fra en tegning av mikroarkitekturen."
      },
      {
        "t": 1320,
        "text": "Bruk tegningen slik den er gitt. Den kan med vilje mangle håndtering av en fare. Forklar konsekvensen før du eventuelt foreslår en forbedring."
      },
      {
        "t": 2438,
        "text": "Øv på å begrunne hvorfor hvert kontrollsignal har akkurat den verdien det har."
      }
    ]
  },
  "e1-1": {
    "chapters": [
      {
        "t": 60,
        "title": "Kombinatorisk logikk og abstraksjonsnivåer"
      },
      {
        "t": 286,
        "title": "Binære og heksadesimale tall"
      },
      {
        "t": 421,
        "title": "Posisjonsverdier i tre tallsystemer"
      },
      {
        "t": 742,
        "title": "Fire bit per heksadesimalt siffer"
      },
      {
        "t": 1056,
        "title": "Overflyt med fire bit"
      },
      {
        "t": 1148,
        "title": "Negative tall i toerkomplement"
      },
      {
        "t": 1529,
        "title": "Tolkning med og uten fortegn"
      },
      {
        "t": 1620,
        "title": "Fortegnsskifte ved invertering og addisjon"
      },
      {
        "t": 1888,
        "title": "Fortegnsutvidelse fra fire til seks bit"
      },
      {
        "t": 2177,
        "title": "Porter og digitale signaler"
      },
      {
        "t": 2331,
        "title": "Kombinatorisk og sekvensiell logikk"
      },
      {
        "t": 2421,
        "title": "Sannhetstabeller og likegyldige innganger"
      }
    ],
    "moments": [
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 544,
        "what": "Binært 1010 regnes om til desimalt 10"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 638,
        "what": "Heksadesimalt 0F9 regnes om med posisjonsverdier"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 928,
        "what": "F og 9 blir hver sin gruppe på fire bit"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 1087,
        "what": "Overflyt når et firebitsregister uten fortegn inneholder 0xF"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 1276,
        "what": "Negativ vekt på øverste bit skiller 0110 fra 1110"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 1692,
        "what": "Fra 2 til −2 ved å invertere og legge til én"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 1758,
        "what": "Hvorfor summen av et tall og bitinversen er −1"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 2114,
        "what": "Fortegnsutvidelse bevarer verdien ved å kopiere øverste bit"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 2331,
        "what": "Tidligere inngangsverdier skiller sekvensiell logikk fra kombinatorisk logikk"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 2454,
        "what": "Sannhetstabellen viser alle fire kombinasjoner av to innganger"
      }
    ],
    "cards": [
      {
        "topic": "2",
        "t": 638,
        "front": "Hva er `0x0F9` i titallssystemet?",
        "back": "F står for 15. Posisjonene fra høyre har vektene 1, 16 og 256. Verdien er $0\\cdot256+15\\cdot16+9=249$."
      },
      {
        "topic": "2",
        "t": 958,
        "front": "Hvordan skriver du `0xF9` binært uten å gå via titallssystemet?",
        "back": "Hvert heksadesimale siffer tilsvarer fire bit fordi $16=2^4$. F blir `1111` og 9 blir `1001`. Sett dem sammen til `11111001`."
      },
      {
        "topic": "2",
        "t": 1308,
        "front": "Hva betyr `1110` med og uten fortegn på fire bit?",
        "back": "I toerkomplement har det øverste bitet vekt $-8$, så verdien er $-8+4+2=-2$. Uten fortegn er verdien $8+4+2=14$. Tolkningen avgjør hva bitmønsteret betyr."
      },
      {
        "topic": "2",
        "t": 1692,
        "front": "Hvordan finner du −2 fra `0010` i firebits toerkomplement?",
        "back": "Inverter alle bitene til `1101` og legg til 1. Resultatet er `1110`. Inverteringen alene gir −3."
      },
      {
        "topic": "2",
        "t": 1758,
        "front": "Hvorfor må du legge til 1 etter å ha invertert bitene for å skifte fortegn?",
        "back": "Hvert bit og dets inverse summerer seg til 1. Dermed er $x+\\overline{x}=-1$ i toerkomplement. Det gir $-x=\\overline{x}+1$ når resultatet kan representeres."
      },
      {
        "topic": "2",
        "t": 2114,
        "front": "Hvordan utvider du `1110` og `0010` fra fire til seks bit uten å endre verdien i toerkomplement?",
        "back": "Kopier det mest signifikante bitet to ganger foran resten. `1110` blir `111110` og er fortsatt −2. `0010` blir `000010` og er fortsatt 2."
      },
      {
        "topic": "3",
        "t": 2331,
        "front": "Hvordan skiller kombinatorisk logikk seg fra sekvensiell logikk?",
        "back": "Utgangene i en kombinatorisk krets bestemmes av de aktuelle inngangene alene. I en sekvensiell krets kan lagret tilstand fra tidligere også påvirke utgangene."
      },
      {
        "topic": "3",
        "t": 2515,
        "front": "Når kan du skrive X i en inngangskolonne i en sannhetstabell?",
        "back": "Når utgangen blir den samme for begge verdiene av inngangen med de andre inngangene som angitt. For en AND-port gir for eksempel $A=0$ alltid utgang 0, så B kan stå som X på den raden."
      }
    ],
    "examTips": []
  },
  "e1-2": {
    "chapters": [
      {
        "t": 0,
        "title": "Multiplekser og «don’t care»"
      },
      {
        "t": 125,
        "title": "Boolsk algebra"
      },
      {
        "t": 387,
        "title": "Sannhetstabell for negert ELLER"
      },
      {
        "t": 548,
        "title": "Porter og negasjon i kretsdiagrammer"
      },
      {
        "t": 640,
        "title": "Fra silisium til brikke"
      },
      {
        "t": 890,
        "title": "CMOS-inverter og effektforbruk"
      },
      {
        "t": 1121,
        "title": "Ulike beskrivelser av samme krets"
      },
      {
        "t": 1247,
        "title": "Sum av produkter"
      },
      {
        "t": 1433,
        "title": "Oppgaver om boolske uttrykk"
      },
      {
        "t": 1777,
        "title": "Dekoderen"
      },
      {
        "t": 1870,
        "title": "Busser og utvalg av bit"
      },
      {
        "t": 2088,
        "title": "Oppsummering av heltall og logikk"
      }
    ],
    "moments": [
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 32,
        "what": "Velgesignalet avgjør hvilken inngang multiplekseren kopierer"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 480,
        "what": "Sannhetstabellen bygges ved å negere ELLER-kolonnen"
      },
      {
        "topic": "1",
        "goal": "T1.2",
        "t": 670,
        "what": "Fra mønstre på silisiumskiven til ferdig innpakket brikke"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 988,
        "what": "PMOS og NMOS trekker utgangen mot hvert sitt spenningsnivå"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 1247,
        "what": "Radene med utgang 1 gir hvert sitt produktledd"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 1342,
        "what": "Uvesentlige innganger reduserer multiplekserens uttrykk til to ledd"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 1556,
        "what": "Ledningene følges port for port til et boolsk uttrykk"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 1807,
        "what": "Tre inngangsbit velger én aktiv dekoderutgang"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 1994,
        "what": "Bit 4 til 0 hentes ut fra en 32-bits buss"
      }
    ],
    "cards": [
      {
        "topic": "3",
        "t": 63,
        "front": "Når kan en inngang markeres som «don’t care»?",
        "back": "Når begge verdiene gir samme utgang for den aktuelle kombinasjonen av de andre inngangene. I en multiplekser gjelder det inngangen som ikke er valgt."
      },
      {
        "topic": "3",
        "t": 511,
        "front": "Hva blir utgangen for $\\overline{A+B}$ i rekkefølgen 00, 01, 10, 11?",
        "back": "1, 0, 0, 0. ELLER gir 0 bare når begge inngangene er 0. Negasjonen snur alle resultatene."
      },
      {
        "topic": "3",
        "t": 579,
        "front": "Hva betyr en liten sirkel på en portinngang eller -utgang?",
        "back": "Signaler på dette punktet inverteres. En sirkel på en inngang negerer bare den inngangen, mens en sirkel på utgangen negerer hele resultatet."
      },
      {
        "topic": "3",
        "t": 988,
        "front": "Hvorfor gir en CMOS-inverter 0 ut når inngangen er 1?",
        "back": "NMOS leder og kobler utgangen til jord. PMOS sperrer forbindelsen til høy spenning."
      },
      {
        "topic": "3",
        "t": 1279,
        "front": "Hvilket produktledd gir raden $S=0,A=1,B=0$ når utgangen er 1?",
        "back": "$\\overline S A\\overline B$. Innganger med verdi 0 negeres. Produktleddet blir dermed 1 akkurat for denne raden."
      },
      {
        "topic": "3",
        "t": 1342,
        "front": "Hvordan beskrives en multiplekser som velger A ved S = 0 og B ved S = 1?",
        "back": "$C=\\overline S A+SB$. B er uten betydning i første ledd og A i andre."
      },
      {
        "topic": "3",
        "t": 1807,
        "front": "Hva gjør en dekoder med tre inngangsbit når inngangen er 010?",
        "back": "Binært 010 er 2. Utgang 2 blir høy, og de sju andre blir lave."
      },
      {
        "topic": "3",
        "t": 1934,
        "front": "Hvordan kan én multiplekser velge mellom to 32-bits busser?",
        "back": "Den tilsvarer 32 ettbitsmultipleksere med felles velgesignal. Hver velger mellom bitene på samme plass i de to bussene."
      }
    ],
    "examTips": [
      {
        "t": 1372,
        "text": "På eksamen kan du miste poeng både ved feil bruk av «don’t care» og ved å la være å bruke det når det gir en forenkling."
      }
    ]
  },
  "e2-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Sekvensiell logikk i prosessoren"
      },
      {
        "t": 194,
        "title": "Minne gjennom tilbakekobling"
      },
      {
        "t": 295,
        "title": "Hold, sett og nullstill SR-låsen"
      },
      {
        "t": 646,
        "title": "Ulovlig inngang på SR-låsen"
      },
      {
        "t": 798,
        "title": "Nivåstyring og flankestyring"
      },
      {
        "t": 891,
        "title": "D-lås med lav og høy klokke"
      },
      {
        "t": 1280,
        "title": "D-vippens signaler over tid"
      },
      {
        "t": 1663,
        "title": "Samme puls gjennom lås og vippe"
      },
      {
        "t": 1882,
        "title": "Stabile signaler og kritisk sti"
      },
      {
        "t": 2045,
        "title": "Fire D-vipper blir et register"
      },
      {
        "t": 2240,
        "title": "Skrivekontroll med multiplekser"
      },
      {
        "t": 2431,
        "title": "Alternative plasseringer av multiplekseren"
      }
    ],
    "moments": [
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 227,
        "what": "Tilbakekobling gir en krets minne om tidligere innganger"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 388,
        "what": "To krysskoblede NOR-porter holder en lagret verdi"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 677,
        "what": "Samtidig sett og nullstill tvinger begge utgangene lave"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 1052,
        "what": "Høy klokke lar D bestemme neste verdi på Q"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 1476,
        "what": "En kort puls når den første låsen, men forsvinner før flanken"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 1790,
        "what": "Nivåstyrt lås og flankestyrt vippe reagerer ulikt på samme signal"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 1982,
        "what": "Største forsinkelse mellom sekvensielle elementer begrenser klokkefrekvensen"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 2075,
        "what": "Fire D-vipper lagrer hvert sitt bit i et register"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 2303,
        "what": "Multiplekseren velger mellom nye data og tilbakekoblet registerverdi"
      }
    ],
    "cards": [
      {
        "topic": "4",
        "t": 227,
        "front": "Hvorfor kan en sekvensiell krets gi ulike svar på de samme inngangsverdiene?",
        "back": "Utgangen kan også avhenge av lagret tilstand. Tilbakekobling gjør at tidligere inngangsverdier kan påvirke resultatet."
      },
      {
        "topic": "4",
        "t": 295,
        "front": "Hvordan holder, setter og nullstiller du en NOR-basert SR-lås?",
        "back": "Med $(S,R)=(0,0)$ beholdes verdien. $(1,0)$ setter Q til 1, og $(0,1)$ setter Q til 0."
      },
      {
        "topic": "4",
        "t": 707,
        "front": "Hvorfor er $(S,R)=(1,1)$ ulovlig på en NOR-basert SR-lås?",
        "back": "Begge NOR-portene gir 0. Dermed er ikke $Q$ og $\\overline Q$ lenger hverandres motsetninger."
      },
      {
        "topic": "4",
        "t": 1052,
        "front": "Hva skjer når D endres på en D-lås som er åpen ved høy klokke?",
        "back": "Så lenge klokken er høy, følger Q inngangen D. Ved lav klokke holder låsen den siste verdien."
      },
      {
        "topic": "4",
        "t": 1531,
        "front": "Hvorfor kan en kort puls på D forsvinne i en D-vippe som reagerer på fallende flanke?",
        "back": "Den første låsen kan følge pulsen mens klokken er høy. Hvis D er tilbake på 0 før den fallende flanken, overføres 0 til utgangen."
      },
      {
        "topic": "4",
        "t": 2013,
        "front": "Hvorfor øker ikke nødvendigvis maksimal klokkefrekvens når du gjør én signalvei raskere?",
        "back": "Signalveien med størst forsinkelse mellom sekvensielle elementer bestemmer minste klokkeperiode. En annen vei kan allerede være like treg eller bli den nye kritiske stien."
      },
      {
        "topic": "4",
        "t": 2075,
        "front": "Hvordan bygger du et firebitsregister av D-vipper?",
        "back": "Bruk fire vipper med felles klokke. Koble ett inngangsbit til hver D-inngang og samle de fire Q-utgangene i en buss."
      },
      {
        "topic": "4",
        "t": 2337,
        "front": "Hvordan kan et register beholde verdien når skrivesignalet er 0, selv om klokken går?",
        "back": "En multiplekser foran hver D-inngang velger den gamle Q-verdien ved 0 og det nye databitet ved 1. Dermed lagrer vippene samme verdi på nytt når skriving er deaktivert."
      }
    ],
    "examTips": [
      {
        "t": 2529,
        "text": "På spørsmål om multiplekseren kan plasseres utenfor registeret på eksamen, godtar foreleseren ulike kretsløsninger som gir riktig funksjon. Effektiviteten kan variere."
      }
    ]
  },
  "e2-2": {
    "chapters": [
      {
        "t": 0,
        "title": "To leseporter i registerfilen"
      },
      {
        "t": 168,
        "title": "Dekoder og skrivesignal"
      },
      {
        "t": 360,
        "title": "Skriving deaktivert for x30"
      },
      {
        "t": 429,
        "title": "Registernumre fra maskinkoden"
      },
      {
        "t": 557,
        "title": "Tilstandsmaskiner i maskinvare"
      },
      {
        "t": 649,
        "title": "Trafikklys ved veiarbeid"
      },
      {
        "t": 875,
        "title": "To bit koder fire tilstander"
      },
      {
        "t": 937,
        "title": "Tilstandsregister, teller og byttesignal"
      },
      {
        "t": 1160,
        "title": "Sannhetstabeller for tilstand og lys"
      },
      {
        "t": 1315,
        "title": "Porter for de grønne lysene"
      },
      {
        "t": 1508,
        "title": "Byggeklossene i prosessoren"
      }
    ],
    "moments": [
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 60,
        "what": "To multipleksere leser x1 og x30 samtidig"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 230,
        "what": "Dekoderen velger x1 for skriving av verdien 15"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 393,
        "what": "Lavt skrivesignal blokkerer alle registeroppdateringer"
      },
      {
        "topic": "3",
        "goal": "T3.1",
        "t": 462,
        "what": "Fem instruksjonsbit kobles direkte til registerfilen"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 619,
        "what": "Et register lagrer tilstanden mens kombinatorisk logikk beregner overganger"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 778,
        "what": "To ventetilstander lar veien tømmes før kjøreretningen skifter"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 906,
        "what": "Fire trafikklystilstander får hver sin binærkode"
      },
      {
        "topic": "4",
        "goal": "T4.2",
        "t": 1192,
        "what": "Pilene i tilstandsdiagrammet omsettes til en sannhetstabell"
      },
      {
        "topic": "3",
        "goal": "T3.2",
        "t": 1441,
        "what": "Invertere og OG-porter gir grønt lys i riktig retning"
      }
    ],
    "cards": [
      {
        "topic": "4",
        "t": 30,
        "front": "Hvorfor har registerfilen to lesemultipleksere i enkeltsykelprosessoren?",
        "back": "En R-type-instruksjon kan trenge to kildeoperander i samme klokkesyklus. Hver multiplekser velger ett register uavhengig av den andre."
      },
      {
        "topic": "4",
        "t": 327,
        "front": "Alle registrene får 15 på datainngangen. Hvorfor endres bare x1?",
        "back": "Dekoderen aktiverer bare linjen for x1. Med felles skrivesignal satt til 1 får bare x1 aktivert skriving på stigende klokkeflanke."
      },
      {
        "topic": "4",
        "t": 393,
        "front": "Hva skjer med x30 når skriveadressen er 30, data er 42 og RegWrite er 0?",
        "back": "x30 beholder verdien. Hver dekoderutgang kombineres med RegWrite i en OG-port, så alle lokale skrivesignaler blir 0."
      },
      {
        "topic": "4",
        "t": 619,
        "front": "Hvilke deler av en tilstandsmaskin husker og beregner tilstand?",
        "back": "Et register husker nåværende tilstand. Kombinatorisk logikk bruker denne tilstanden og inngangssignalene til å beregne verdien registeret skal lagre ved neste aktive flanke."
      },
      {
        "topic": "4",
        "t": 778,
        "front": "Hvorfor har trafikklyskontrolleren to ventetilstander når begge viser rødt i begge retninger?",
        "back": "Veien må tømmes før retningen skifter. De to tilstandene husker hvilken retning som skal få grønt neste gang."
      },
      {
        "topic": "4",
        "t": 1224,
        "front": "Hva skjer med trafikklyskontrolleren i tilstand 01 når bytt er 0 eller 1?",
        "back": "Ved 0 blir kontrolleren i 01 med rødt begge veier. Ved 1 går den til 10, som gir grønt til høyre."
      },
      {
        "topic": "4",
        "t": 1441,
        "front": "Hvordan får du de to grønne lysene fra tilstandsbitene $T_1T_0$?",
        "back": "Venstre får grønt i 00, altså $G_V=\\overline{T_1}\\,\\overline{T_0}$. Høyre får grønt i 10, altså $G_H=T_1\\overline{T_0}$. Begge kan bruke samme inverterte $T_0$."
      }
    ],
    "examTips": []
  },
  "o1-1": {
    "chapters": [
      {
        "t": 30,
        "title": "Introduksjon til øvingsforelesningene"
      },
      {
        "t": 244,
        "title": "Obligatoriske øvinger og semesterplan"
      },
      {
        "t": 433,
        "title": "Teorioppgaver i INGInious"
      },
      {
        "t": 620,
        "title": "Registerfelt i en add-instruksjon"
      },
      {
        "t": 774,
        "title": "Praktiske øvinger med RV32"
      },
      {
        "t": 1020,
        "title": "Saltider, forum og veiledning"
      },
      {
        "t": 1363,
        "title": "Stegvis kjøring i Ripes"
      },
      {
        "t": 1637,
        "title": "Pseudoinstruksjoner og registeraliaser"
      },
      {
        "t": 1851,
        "title": "Nullregisteret, li og mv"
      },
      {
        "t": 2018,
        "title": "Utskrift med systemkall"
      },
      {
        "t": 2111,
        "title": "Løkker, nedtelling og betingede hopp"
      },
      {
        "t": 2486,
        "title": "Funksjonskall med identitet og add1"
      }
    ],
    "moments": [
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 651,
        "what": "Finner rd, rs1 og rs2 i add"
      },
      {
        "topic": "5",
        "goal": "T5.1",
        "t": 1486,
        "what": "Flere instruksjoner vises samtidig i samlebåndet i Ripes"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1547,
        "what": "Laster konstanten 6 i a1 og leser registeret x11"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1667,
        "what": "Oversetter li til addi med nullregisteret"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1987,
        "what": "Kopierer et register ved å legge til null"
      },
      {
        "topic": "2",
        "goal": "T2.4",
        "t": 2049,
        "what": "Velger heltallsutskrift med a7 og ecall i Ripes"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 2324,
        "what": "Erstatter ubetinget hopp med bne for å avslutte nedtellingen"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 2426,
        "what": "Bytter operandene for å uttrykke større enn med blt"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2577,
        "what": "Følger call og ret gjennom identitetsfunksjonen"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2638,
        "what": "Bruker a0 som både argument og returverdi i add1"
      }
    ],
    "cards": [
      {
        "topic": "2",
        "t": 651,
        "front": "Hva er registerfeltene i `add x3, x8, x21`?",
        "back": "Målregisteret `rd` er x3, og kildene `rs1` og `rs2` er x8 og x21. Med fem bit per felt blir det henholdsvis `00011`, `01000` og `10101`."
      },
      {
        "topic": "2",
        "t": 1577,
        "front": "Hvorfor viser Ripes `0x00000014` etter `li a3, 20`?",
        "back": "Registeret vises heksadesimalt. $1\\cdot16+4=20$ i titallsystemet."
      },
      {
        "topic": "2",
        "t": 1851,
        "front": "Hvorfor kan `li a1, 6` oversettes til `addi x11, x0, 6`?",
        "back": "`a1` er et alias for x11. Siden x0 alltid leses som null, blir summen 6. Assembleren kan derfor bruke en eksisterende instruksjon."
      },
      {
        "topic": "2",
        "t": 1987,
        "front": "Hvordan kan `mv a0, a3` utføres med `addi`?",
        "back": "`addi a0, a3, 0` kopierer verdien fordi addisjon med null lar den være uendret."
      },
      {
        "topic": "2",
        "t": 2172,
        "front": "Hvordan skriver du ut et linjeskift med `ecall` i Ripes?",
        "back": "Legg tegnkoden 10 i `a0` og tjenestenummeret 11 for tegnutskrift i `a7`. Utfør deretter `ecall`."
      },
      {
        "topic": "2",
        "t": 2362,
        "front": "En løkke skriver ut t0 og trekker så fra én. Hvorfor stopper `bne t0, zero, loop` ved utskriften 1 når telleren starter på 20?",
        "back": "Etter utskriften av 1 blir telleren 0, så hoppet tas ikke. Med `bge t0, zero, loop` får løkka også skrevet ut 0."
      },
      {
        "topic": "2",
        "t": 2426,
        "front": "Hvordan uttrykkes `bgt t0, t1, mål` med en basisinstruksjon?",
        "back": "`blt t1, t0, mål` tester det samme ved å bytte om operandene."
      },
      {
        "topic": "2",
        "t": 2638,
        "front": "Hva ligger i a0 etter `call add1` når a0 var 30 og funksjonen utfører `addi a0, a0, 1` og `ret`?",
        "back": "Verdien er 31. Funksjonen tar imot argumentet i a0, øker det og returnerer svaret i samme register."
      }
    ],
    "examTips": [
      {
        "t": 403,
        "text": "Prioriter å forstå begrunnelsene for designvalg. Mange konvensjoner er oppgitt i vedlegg eller oppgavetekst."
      },
      {
        "t": 494,
        "text": "De teoretiske øvingene ligner mest på eksamensoppgavene. Løs dem selv."
      },
      {
        "t": 651,
        "text": "Referansekortet på eksamen viser operandrekkefølgen for blant annet add."
      },
      {
        "t": 2486,
        "text": "Bruk referansekortet under øvingene. Det blir vanskelig å tolke alt for første gang på eksamen."
      }
    ]
  },
  "o2-1": {
    "chapters": [
      {
        "t": 0,
        "title": "Øvingsplan og hjelp med Ripes"
      },
      {
        "t": 214,
        "title": "Tre grupper RISC-V-instruksjoner"
      },
      {
        "t": 398,
        "title": "Add og addi i registerfila"
      },
      {
        "t": 553,
        "title": "Registeraliaser og returadressen"
      },
      {
        "t": 674,
        "title": "Lasting, lagring og ordstørrelse"
      },
      {
        "t": 922,
        "title": "Adresseberegning med lw"
      },
      {
        "t": 1237,
        "title": "Adresser og verdier i registre"
      },
      {
        "t": 1327,
        "title": "Lagring med sw og ordjustering"
      },
      {
        "t": 1615,
        "title": "Instruksjonsadresser og relative hopp"
      },
      {
        "t": 1864,
        "title": "Hopp over lange avstander"
      },
      {
        "t": 2018,
        "title": "Dataseksjoner og tabeller i Ripes"
      },
      {
        "t": 2505,
        "title": "Summering med en løkke"
      }
    ],
    "moments": [
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 244,
        "what": "Grupperer instruksjoner etter beregning, minne og kontrollflyt"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 491,
        "what": "Sammenligner add og addi med konkrete registerverdier"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 644,
        "what": "Aliaset ra minner om å beskytte returadressen"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 830,
        "what": "Viser hvorfor fortegnet betyr noe ved lasting av en byte"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 922,
        "what": "Tolker lw med grunnadresse i x14 og åtte byte forskyvning"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1359,
        "what": "Skiller verdiregister fra adresseregister i sw"
      },
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 1551,
        "what": "Gjenkjenner ordjusterte adresser fra siste heksadesimale siffer"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 1738,
        "what": "Regner om hopp på minus åtte byte til to instruksjoner"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 2294,
        "what": "Henter de tre første ordene i en tabell med lw"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 2541,
        "what": "Summerer ord og flytter pekeren til neste element"
      }
    ],
    "cards": [
      {
        "topic": "2",
        "t": 491,
        "front": "x13 inneholder 5 og x14 inneholder 31. Hva gir `add x11, x13, x14` og `addi x11, x13, 78`?",
        "back": "`add` summerer de to registerverdiene og gir 36. `addi` bruker konstanten 78 som andre operand og gir 83."
      },
      {
        "topic": "2",
        "t": 830,
        "front": "Hvordan fyller `lb` og `lbu` et 32-bits register når den innleste byten har øverste bit satt?",
        "back": "`lb` fortegnsutvider og fyller de øverste 24 bitene med enere. `lbu` nullutvider og fyller dem med nuller."
      },
      {
        "topic": "2",
        "t": 1147,
        "front": "Hvor mange ord frem i en tabell går `lw x9, 8(x14)` når x14 peker på første ord?",
        "back": "To ord frem, til det tredje elementet. Forskyvningen måles i byte, og hvert ord er fire byte."
      },
      {
        "topic": "2",
        "t": 1359,
        "front": "Hva lagres hvor med `sw x9, 8(x14)`?",
        "back": "Innholdet i x9 skrives som et ord til adressen som er verdien i x14 pluss åtte byte. Registeret i parentes gir grunnadressen."
      },
      {
        "topic": "2",
        "t": 1551,
        "front": "Hvordan ser du om en heksadesimal adresse er delelig på fire?",
        "back": "Siste siffer må være 0, 4, 8 eller C. Da er begge de laveste bitene null."
      },
      {
        "topic": "2",
        "t": 1738,
        "front": "Hvor lander et tatt `bne` med forskyvning −8 fra adressen `0x14`?",
        "back": "På `0x0C`. Forskyvningen regnes fra adressen til selve hoppinstruksjonen. I eksemplet er det to instruksjoner bakover."
      },
      {
        "topic": "2",
        "t": 2234,
        "front": "Hva er forskjellen mellom `la a0, mine_tall` og `lw t0, 0(a0)` når tabellen starter med 4?",
        "back": "`la` legger adressen til tabellen i a0. Deretter leser `lw` ordet på adressen og legger verdien 4 i t0."
      },
      {
        "topic": "2",
        "t": 2541,
        "front": "Hvorfor øker summeringsløkka a0 med fire, men t0 med innholdet i t1?",
        "back": "a0 er en byteadresse og må flyttes ett ord frem. t0 er summen og skal økes med selve tallet som nettopp ble lastet i t1. Løkka avsluttes når a0 når sluttadressen i a1."
      }
    ],
    "examTips": [
      {
        "t": 244,
        "text": "RISC-V-referansekortet blir delt ut på eksamen. Det viser også instruksjonene for multiplikasjon og divisjon."
      },
      {
        "t": 335,
        "text": "Manuell koding av instruksjoner til bitmønstre er en vanlig eksamensoppgave. Øv på å plassere feltene ved hjelp av referansekortet."
      }
    ]
  },
  "o3-1": {
    "chapters": [
      {
        "t": 60,
        "title": "Funksjonskall og øvingsplan"
      },
      {
        "t": 277,
        "title": "Betingede hopp og fortegn"
      },
      {
        "t": 460,
        "title": "Kontrollflyt i min"
      },
      {
        "t": 617,
        "title": "Ubetingede hopp med jal og jalr"
      },
      {
        "t": 711,
        "title": "Avgrensning til intervallet 1–10"
      },
      {
        "t": 899,
        "title": "Call, ret og returadressen"
      },
      {
        "t": 1407,
        "title": "Nøstede kall fra main via median"
      },
      {
        "t": 1634,
        "title": "Kopiering av returadressen"
      },
      {
        "t": 1756,
        "title": "Stakken og stakkpekeren"
      },
      {
        "t": 2064,
        "title": "Lagre og gjenopprette ra"
      },
      {
        "t": 2255,
        "title": "Bevarte registre og kallkonvensjonen"
      },
      {
        "t": 2473,
        "title": "Midlertidig lagring og riktige forskyvninger"
      }
    ],
    "moments": [
      {
        "topic": "2",
        "goal": "T2.2",
        "t": 307,
        "what": "Tolker samme bitmønster med og uten fortegn"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 399,
        "what": "Bytter operandene for å uttrykke mindre enn eller lik"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 491,
        "what": "Tegner begge veiene gjennom min med blt og mv"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 804,
        "what": "Viser når et ubetinget hopp til done er nødvendig"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1189,
        "what": "Følger returadressen gjennom to kall til min"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1565,
        "what": "Overskrevet ra gjør at median aldri returnerer til main"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2098,
        "what": "Reserverer plass til returadressen og lagrer den med sw"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2192,
        "what": "Gjenoppretter ra og sp før ret"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2377,
        "what": "Sammenligner t0 med registre som bevares over funksjonskall"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 2608,
        "what": "Plasserer fire registre i en stakkramme på 16 byte"
      }
    ],
    "cards": [
      {
        "topic": "2",
        "t": 307,
        "front": "Hvordan tolkes 32 enere ved sammenligning med og uten fortegn?",
        "back": "Med fortegn i toerkomplement er verdien $-1$. Uten fortegn er den $2^{32}-1$. Valget av sammenligningsinstruksjon kan derfor avgjøre om hoppet tas."
      },
      {
        "topic": "2",
        "t": 521,
        "front": "Hvordan finner `blt a0, a1, done` etterfulgt av `mv a0, a1` det minste tallet når `done` står ved `ret`?",
        "back": "Er a0 minst, hoppes kopieringen over. Ellers kopieres a1 til a0. Begge veier ender ved `ret` med minimumsverdien i a0."
      },
      {
        "topic": "2",
        "t": 647,
        "front": "Hvordan kan `jal` brukes til å hoppe uten å beholde en returadresse?",
        "back": "Velg x0 som målregister for lenken. Skriving til x0 ignoreres, så `jal x0, mål` utfører bare hoppet."
      },
      {
        "topic": "2",
        "t": 1189,
        "front": "Hvorfor lagres adressen etter kallet i ra?",
        "back": "`ret` hopper til adressen i ra. Kjøringen skal fortsette etter kallet. Pekte ra på selve kallet, ville funksjonen blitt kalt på nytt."
      },
      {
        "topic": "2",
        "t": 1565,
        "front": "Hvorfor kan `median` bli stående i en løkke etter å ha kalt `min`?",
        "back": "`call min` erstatter returadressen til `main` med en adresse inne i `median`. Uten gjenoppretting hopper `ret` tilbake inn i `median` hver gang."
      },
      {
        "topic": "2",
        "t": 2192,
        "front": "Returadressen ligger på `0(sp)` i øvingens forenklede stakkramme på fire byte. Hvordan avsluttes funksjonen?",
        "back": "Kjør `lw ra, 0(sp)`, deretter `addi sp, sp, 4` og til slutt `ret`. Les kopien før du frigjør plassen."
      },
      {
        "topic": "2",
        "t": 2377,
        "front": "Kan du regne med at t0 og s0 beholder verdiene sine gjennom et funksjonskall?",
        "back": "Den kalte funksjonen kan overskrive t0 fritt. Bruker den s0, må den gjenopprette innholdet før retur. Kalleren må selv sikre en verdi i t0 som trengs senere."
      },
      {
        "topic": "2",
        "t": 2608,
        "front": "Hvilke ord kan du bruke etter `addi sp, sp, -16`, og hvorfor er `16(sp)` feil?",
        "back": "De fire ordene starter på `0(sp)`, `4(sp)`, `8(sp)` og `12(sp)`. Adressen `16(sp)` er den gamle stakkpekeren og ligger utenfor den nye rammen."
      }
    ],
    "examTips": [
      {
        "t": 277,
        "text": "Referansekortet som følger med eksamen, viser både betingede og ubetingede hopp."
      },
      {
        "t": 1971,
        "text": "Forstå hvordan sp skiller opptatt fra ledig plass. Foreleseren sier at nøyaktig hvilken byte som markerer grensen, ikke er poenget med testen."
      }
    ]
  },
  "o4-1": {
    "chapters": [
      {
        "t": 30,
        "title": "Funksjonskall og ABI"
      },
      {
        "t": 180,
        "title": "Returadresser i nøstede funksjonskall"
      },
      {
        "t": 399,
        "title": "Stakkpekeren og ledig plass"
      },
      {
        "t": 556,
        "title": "Lagring av ra på stakken"
      },
      {
        "t": 616,
        "title": "Byteforskyvninger i minneinstruksjoner"
      },
      {
        "t": 744,
        "title": "Gjenoppretting og frigjøring av stakkplass"
      },
      {
        "t": 811,
        "title": "Hvilke registre bevares ved kall?"
      },
      {
        "t": 935,
        "title": "Summen av to funksjonsresultater"
      },
      {
        "t": 1158,
        "title": "Prolog og epilog for to registre"
      },
      {
        "t": 1497,
        "title": "Assemblyforståelse på eksamen"
      },
      {
        "t": 1620,
        "title": "Løvfunksjoner og kallkonvensjoner"
      },
      {
        "t": 1740,
        "title": "Rekursive kall, løkker og stakkbruk"
      }
    ],
    "moments": [
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 274,
        "what": "Følger ra når median kaller min"
      },
      {
        "topic": "2",
        "goal": "T2.1",
        "t": 683,
        "what": "Regner ut ordadresser med grunnadresse 0xF000"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 774,
        "what": "Forklarer hvorfor frigjort stakkplass fortsatt kan inneholde gamle verdier"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 843,
        "what": "Sammenligner garantiene for a0, t0 og s0 etter et kall"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1029,
        "what": "Bevarer resultatet fra func1 i s0 mens func2 kjører"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1093,
        "what": "Viser hvordan main selv kan bryte kallkonvensjonen"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1250,
        "what": "Fordeler to registerkopier på ulike forskyvninger fra sp"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1372,
        "what": "Gjenoppretter ra og s0 før stakkrammen frigjøres"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1680,
        "what": "Forklarer når en løvfunksjon kan klare seg uten stakk"
      },
      {
        "topic": "2",
        "goal": "T2.3",
        "t": 1800,
        "what": "Viser hvorfor rekursive kall avslører feil i registerlagringen"
      }
    ],
    "cards": [
      {
        "topic": "2",
        "t": 683,
        "front": "Hva er adressene til de tre første ordene når a0 peker på `0xF000`?",
        "back": "`0(a0)`, `4(a0)` og `8(a0)` gir henholdsvis `0xF000`, `0xF004` og `0xF008`. Forskyvningen måles i byte."
      },
      {
        "topic": "2",
        "t": 774,
        "front": "Må funksjonen nullstille kopien av ra når den frigjør stakkplassen?",
        "back": "Nei. Etter at ra er gjenopprettet, holder det å flytte sp tilbake. Kopien kan fortsatt ligge i minnet, men plassen kan nå brukes av andre."
      },
      {
        "topic": "2",
        "t": 875,
        "front": "Før et kall er s0 lik 6. Hva vet du om s0, a0 og t0 etter retur hvis funksjonen følger kallkonvensjonen?",
        "back": "s0 er fortsatt 6. Verken a0 eller t0 er garantert å inneholde sin gamle verdi. a0 brukes blant annet til å returnere et resultat."
      },
      {
        "topic": "2",
        "t": 1029,
        "front": "Hvordan kan du summere resultatene fra `func1` og `func2` når begge returnerer i a0?",
        "back": "Ta vare på opprinnelig s0 og ra. Etter `call func1` kopierer du a0 til s0. Kjør `call func2` og deretter `add a0, s0, a0`. Gjenopprett s0 og ra før retur."
      },
      {
        "topic": "2",
        "t": 1093,
        "front": "Hvorfor må main ta vare på sin opprinnelige s0 selv om func2 bevarer s0?",
        "back": "`func2` bevarer verdien som `main` ga den. `main` har selv en kaller som forventer å få tilbake den verdien s0 hadde før `main` startet."
      },
      {
        "topic": "2",
        "t": 1557,
        "front": "Når skal sp flyttes i forhold til lagring og lasting i en vanlig prolog og epilog?",
        "back": "Senk sp før registerkopiene skrives til den nye rammen. Les kopiene tilbake med de samme forskyvningene før sp økes til den opprinnelige verdien."
      },
      {
        "topic": "2",
        "t": 1680,
        "front": "Hvorfor kan en enkel løvfunksjon ofte hoppe over lagring av ra?",
        "back": "Den kaller ingen andre funksjoner, så ingen nye kall overskriver ra. Hvis den lar ra være i fred, kan den returnere direkte med `ret`."
      },
      {
        "topic": "2",
        "t": 1800,
        "front": "Hvorfor hjelper det lite å velge et sjelden brukt register som s7 for å unngå lagring ved rekursjon?",
        "back": "Neste kall kjører samme kode og bruker dermed også s7. Hvert kall må bevare den forrige verdien, slik at flere aktive kall kan bruke samme register uten å ødelegge for hverandre."
      }
    ],
    "examTips": [
      {
        "t": 462,
        "text": "Referansekortet viser både registernumre og aliaser. Du trenger ikke pugge koblingen mellom dem."
      },
      {
        "t": 811,
        "text": "Bruk kolonnen for bevarte registre på referansekortet for å avgjøre hvilke verdier som må være uendret etter retur."
      },
      {
        "t": 1527,
        "text": "Foreleseren sier at du ikke skal skrive et helt assemblyprogram på eksamen. Du kan bli bedt om å forklare gitt kode og forutsi hva den gjør."
      },
      {
        "t": 1557,
        "text": "Øv på rekkefølgen i prolog og epilog og på forskyvninger fra sp. Du trenger ikke kunne gjengi hele mønsteret fra hukommelsen."
      }
    ]
  }
}
