import type { Topic } from '../types'

const topic: Topic = {
  id: '1',
  title: 'Introduksjon og ytelse',
  short: 'Du beskriver hvordan en datamaskin er bygd opp og regner på kjøretid, effekt og ytelsesforbedringer.',
  goals: [
    { id: 'T1.1', title: 'Datamaskintyper og de sju store ideene', items: ['Skille de sju datamaskintypene etter hva de er laget for.', 'Gjenkjenne de sju arkitekturidéene og bruke riktige desimale og binære prefikser.'] },
    { id: 'T1.2', title: 'Under overflaten', items: ['Forklare rollene til applikasjoner, operativsystem, kompilator og maskinens fem hoveddeler.', 'Forklare lagrede programmer og beskrive trinnene fra silisiumskive til ferdig brikke.'] },
    { id: 'T1.3', title: 'Ytelse', items: ['Velge mellom kjøretid og gjennomstrømning og regne CPU-tid med Iron Law.', 'Forklare hvordan spenning og frekvens påvirker energi og effekt, og hvorfor testprogramsamlinger brukes.'] },
    { id: 'T1.4', title: 'Parallelle datamaskiner', items: ['Forklare hvorfor flerkjerneprosessorer er vanlige og bruke Amdahls lov til å regne på akselerasjon.'] },
  ],
  notes: String.raw`## Datamaskiner og arkitekturidéer

Datamaskintypene i F1 dekker ulike bruksområder. Ultralaveffektsystemer kan leve lenge på lite energi. Innvevde systemer styrer gjerne en bestemt funksjon og kan ha krav til pris, størrelse eller responstid. Mobiltelefoner prioriterer batteri og ytelse innenfor lite plass. Bærbare balanserer batteri, vekt og allmenn bruk. Stasjonære kan bruke mer plass og strøm. Servere leverer tjenester til mange brukere og prioriterer kapasitet og tilgjengelighet. Datasentre og superdatamaskiner samler mange maskiner for tjenester eller store beregninger. (I bokas §1.1 møter du PC-er, servere, superdatamaskiner, innvevde datamaskiner, personlige mobilenheter (PMD, personal mobile device) og datasentre i stor skala (WSC, warehouse-scale computer) for skytjenester.)

De sju store idéene har hver en praktisk konsekvens. **Abstraksjon** lar for eksempel programmereren bruke ISA-en uten å vite hvordan ALU-en er koblet. **Gjør det vanlige tilfellet raskt** ved å prioritere arbeid som står for mye av kjøretiden. **Parallellitet** gjør flere operasjoner samtidig, mens **samlebånd** lar ulike steg behandle ulike instruksjoner samtidig. **Prediksjon** lar maskinen starte sannsynlig arbeid tidlig, for eksempel å hente instruksjoner etter en gren. **Minnehierarki** kombinerer små raske og større langsommere minner. **Redundans** gir pålitelighet, for eksempel ved å legge til bit som lar maskinen oppdage eller rette feil.

Skill mellom desimale prefikser som k, M og G ($10^3$, $10^6$, $10^9$) og binære prefikser som Ki, Mi og Gi ($2^{10}$, $2^{20}$, $2^{30}$). Én byte er åtte bit. En kapasitet på 2 MiB er $2\cdot2^{20}$ byte, mens 2 MB er $2\cdot10^6$ byte. Klokkefrekvens i GHz teller milliarder sykler per sekund.

## Under programmet

Applikasjonen gjør brukerens jobb. Systemprogramvare (systems software) omfatter operativsystem, kompilator, assembler og laster (loader). Kompilatoren oversetter høynivåkode, ofte via assembly, som assembleren gjør om til maskinkode. Lasteren gjør programmet klart til kjøring i minnet. Operativsystemet fordeler ressurser som CPU og minne, håndterer I/O og beskytter prosessene fra hverandre. ISA-en er grensesnittet som beskriver blant annet instruksjoner, registre og synlig oppførsel. Mikroarkitekturen bestemmer hvordan maskinvaren faktisk utfører instruksjonene.

De fem hoveddelene er inndata, utdata, minne, datasti og kontrollenhet. Datastien flytter og regner på data. Kontrollenheten bestemmer hvilke operasjoner og overføringer som skjer. Disse to delene utgjør prosessoren. I et lagret program ligger maskininstruksjonene i minnet sammen med data. Prosessoren henter neste instruksjon fra adressen i programtelleren (PC), dekoder den og utfører den. En gren kan endre adressen som hentes neste gang.

En integrert krets består av mange transistorer på en brikke. En sylinder av silisium skjæres i skiver (wafere). Flere prosesstrinn danner transistorer og forbindelser på skiven. Kretsene testes på skiven før den deles i enkeltbrikker. Brikker som består testen, monteres i kapsler, testes på nytt og leveres.

Utbytte (yield) er andelen brikker som virker. Anslå antall brikker per wafer ($B$) ved å dele waferarealet på brikkearealet. Anslaget ser bort fra ubrukt plass langs kanten. Multipliser $B$ med utbyttet for å få antall fungerende brikker, og del waferkostnaden på dette antallet. Bokas modell gir utbyttet $1/(1+DA)^N$, der $D$ er defekter per arealenhet, $A$ er brikkearealet og $N$ er en eksponent knyttet til antall kritiske prosesstrinn.

## Kjøretid og gjennomstrømning

| Mål | Hva du måler | Eksempel |
|---|---|---|
| Responstid | Tid fra start til ferdig resultat | Hvor lenge én bruker venter |
| Gjennomstrømning | Ferdige jobber per tidsenhet | Hvor mange forespørsler tjeneren kan gjøre ferdig per sekund |
| CPU-tid | Tid brukt av CPU på programmet | Antall utførte klokkesykler delt på klokkefrekvensen |

Målt veggklokketid kan også inneholde venting på I/O eller andre prosesser. CPU-tid deles i brukertid (user CPU time), når CPU-en kjører selve programmet, og systemtid (system CPU time), når CPU-en kjører operativsystemkode på vegne av programmet. For samme oppgave er ytelsen den inverse kjøretiden. Går kjøretiden fra 12 til 8 sekunder, er akselerasjonen $12/8=1{,}5$, altså 50 % høyere ytelse og omtrent 33 % kortere tid. En ekstra kjerne kan øke gjennomstrømningen ved å kjøre en uavhengig jobb samtidig, selv om den enkelte jobben bruker like lang tid.

En testprogramsamling (benchmark suite) bør ligne arbeidslasten du vil måle. SPEC lager slike samlinger. I SPECspeed er **SPECratio** referansemaskinens kjøretid delt på målt kjøretid for hvert program. Resultatene oppsummeres med geometrisk gjennomsnitt (geometric mean). For $n$ forholdstall tar du $n$-te rot av produktet.

## Iron Law

CPU-tid er antall **utførte** instruksjoner (instruction count, IC) ganger gjennomsnittlige sykler per instruksjon (CPI) ganger tid per sykel. Algoritme, programmeringsspråk og kompilator påvirker både IC og CPI ved å endre hvor mange og hvilke instruksjoner som kjøres. ISA-en påvirker IC og CPI og legger også føringer for klokkefrekvensen. I maskinvaren påvirker datastien CPI, og den kritiske stien begrenser hvor kort klokkeperioden kan være. En løkkekropp med fem instruksjoner som kjøres åtte ganger, bidrar med 40 utførte instruksjoner.

Med 75 % instruksjoner på én sykel og 25 % på fem blir CPI $0{,}75\cdot1+0{,}25\cdot5=2$. Ved $3\cdot10^8$ instruksjoner og 2 GHz blir det $6\cdot10^8$ sykler og 0,3 s CPU-tid. Hvis en endring reduserer CPI og samtidig senker frekvensen, beregner du produktet på nytt. Ved samme instruksjonstall faller tiden bare dersom CPI/frekvens faller. Vekt CPI med andelen **instruksjoner** i hver klasse. Vet du antallet per klasse, kan du summere sykler direkte.

Instruksjoner per klokkesykel (instructions per cycle, IPC) er $1/\mathrm{CPI}$. Når prosessoren i snitt fullfører mer enn én instruksjon per sykel, er CPI under 1. MIPS (million instructions per second) måler instruksjonsraten. Ulike ISA-er kan trenge ulikt antall instruksjoner for samme jobb, og MIPS varierer fra program til program også på samme maskin. Hvis en versjon utfører mange flere instruksjoner, kan MIPS øke samtidig som kjøretiden blir lengre.

## Energi, effekt og Amdahls lov

Effekt er energi per sekund. Dynamisk effekt (dynamic power) modelleres som $\tfrac12 CV^2f$, med klokkefrekvens $f$ når $C$ er den effektive kapasitive lasten som tar høyde for svitsjeaktivitet. Ved fast $C$ og $V$ halverer en halvering av frekvensen den dynamiske effekten. Hvis jobben trenger like mange sykler, dobles kjøretiden og den dynamiske energien for jobben blir den samme. Lavere spenning sparer dynamisk energi kvadratisk. Strømmen i ampere følger $I=P/V$ for gitt forsyningsspenning.

Lekkasjestrøm begrenset hvor mye spenningen kunne senkes videre. Dermed traff videre frekvensøkning **effektveggen** (power wall), der effekt og varme setter grenser. Flere kjerner ble en måte å øke kapasiteten på når arbeidet kan fordeles.

I Amdahls lov er $f$ andelen av **opprinnelig tid** som blir raskere, og $s$ er forbedringsfaktoren for den delen. Kan 75 % av tiden kjøres tre ganger raskere, blir ny tid $0{,}25+0{,}75/3=0{,}50$ av gammel tid, altså en akselerasjon på 2. De siste 25 % setter en øvre grense på 4. Ved ideell parallellisering på $n$ kjerner setter du $s=n$ for den parallelle delen. Synkronisering og kommunikasjon kan gjøre den faktiske gevinsten mindre.

Øv på ytelsesregning med kont 2026 oppgave 5.5 og ordinær 2024 oppgave 5.4.`,
  formulas: [
    { name: 'Iron Law', tex: String.raw`T_{\mathrm{CPU}}=\mathrm{IC}\cdot\mathrm{CPI}\cdot T_{\mathrm{clk}}=\frac{\mathrm{IC}\cdot\mathrm{CPI}}{f}` },
    { name: 'Vektet CPI', tex: String.raw`\mathrm{CPI}=\frac{\sum_i N_i\,\mathrm{CPI}_i}{\sum_i N_i}` },
    { name: 'Ytelse og akselerasjon', tex: String.raw`Y=\frac{1}{T},\qquad S=\frac{T_{\text{gammel}}}{T_{\text{ny}}}` },
    { name: 'Amdahls lov', tex: String.raw`S=\frac{1}{(1-f)+f/s}` },
    { name: 'Energi og effekt', tex: String.raw`P_{\mathrm{snitt}}=\frac{E}{T},\quad P=VI,\quad P_{\mathrm{dyn}}=\frac12 CV^2f` },
    { name: 'Brikker per wafer og utbytte', tex: String.raw`B\approx\frac{A_{\mathrm{wafer}}}{A},\qquad Y_{\mathrm{utbytte}}=\frac{1}{(1+DA)^N}` },
    { name: 'Kostnad per fungerende brikke', tex: String.raw`K_{\mathrm{brikke}}=\frac{K_{\mathrm{wafer}}}{B\cdot Y_{\mathrm{utbytte}}}` },
    { name: 'MIPS', tex: String.raw`\mathrm{MIPS}=\frac{\mathrm{IC}}{T_{\mathrm{CPU}}\cdot10^6}=\frac{f}{\mathrm{CPI}\cdot10^6}` },
  ],
  pitfalls: [
    'Regn med dynamisk instruksjonstall. Ta med også kontrollinstruksjonene som utføres i løkka.',
    'Gi CPI-påslag bare for hendelsene som utløser dem, og bruk den nye frekvensen når du regner ny CPU-tid.',
    'Skill mellom prosent høyere ytelse og prosent kortere kjøretid.',
    'Bruk andelen av gammel kjøretid i Amdahls lov. En instruksjonsandel gir samme tall bare hvis den også svarer til tidsandelen.',
    'Gjør om sykler, GHz, ns og ps eksplisitt før du sammenligner tider.',
    'Bruk kjøretid for samme jobb når du sammenligner ytelse. Høyere MIPS kan følge av at maskinen utfører flere instruksjoner på lengre tid.',
    'Lav last kan fortsatt gi betydelig effektforbruk, blant annet på grunn av lekkasje og deler av systemet som fortsatt er på.',
    'Ytelse og energieffektivitet henger sammen. Kortere kjøretid kan spare energi for hele maskinen selv om effekten øker mens jobben kjører.',
  ],
  questions: [
    { id: 'mib', q: 'Hvor mange byte er 3 MiB?', a: '3 × 2²⁰ = 3 145 728 byte.' },
    { id: 'typer', q: 'Nevn én viktig begrensning i et ultralaveffektsystem og ett vanlig mål for en server.', a: 'Ultralaveffektsystemet har et stramt energibudsjett. En server prioriterer ofte gjennomstrømning eller tilgjengelighet.' },
    { id: 'ideer', q: 'Hvilke arkitekturidéer brukes av et hurtigbuffer og en grenprediktor?', a: 'Minnehierarki og lokalitet gjør vanlige minneaksesser raske. Grenprediksjon bruker prediksjon for å hente sannsynlige instruksjoner tidlig.' },
    { id: 'lagret', q: 'Hva betyr prinsippet om lagrede programmer?', a: 'Programinstruksjoner er representert som bit i minnet og hentes ved hjelp av PC, på samme maskin som også lagrer og behandler data.' },
    { id: 'brikke', q: 'Hva gjøres med en mønstret wafer før og etter at den deles i brikker?', a: 'Kretsene testes på waferen. Etter oppdeling monteres fungerende brikker i kapsler og testes igjen.' },
    { id: 'ressurser', q: 'Hvem fordeler minnet mellom prosesser, og hvem oversetter C-koden til maskininstruksjoner?', a: 'Operativsystemet fordeler og beskytter minnet. Kompilatoren oversetter C, ofte via assembly.' },
    { id: 'gjennomstromning', q: 'To identiske kjerner fullfører hver én jobb på 4 s og kan jobbe samtidig. Hva er responstid og idealisert samlet gjennomstrømning?', a: '4 s per jobb og 2/4 = 0,5 jobber/s.' },
    { id: 'cpu-tid', q: 'Et program kjører 240 millioner instruksjoner ved CPI 1,5 og 1,8 GHz. Hva er CPU-tiden?', a: '240 × 10⁶ × 1,5 / (1,8 × 10⁹) = 0,20 s.' },
    { id: 'cpi', q: 'Et program kjører 120 instruksjoner på én sykel hver og 30 instruksjoner på fire sykler hver. Hva er CPI?', a: '(120 × 1 + 30 × 4)/150 = 1,6.' },
    { id: 'frekvensbytte', q: 'Samme instruksjonstall kjøres først med CPI 2,4 ved 3 GHz og så med CPI 1,4 ved 2 GHz. Hva er akselerasjonen?', a: '(2,4/3)/(1,4/2) = 8/7 ≈ 1,14.' },
    { id: 'energi', q: 'En jobb bruker konstant 6 W i 5 sekunder. Hvor mye energi går med?', a: '6 J/s × 5 s = 30 J.' },
    { id: 'spenning', q: 'Spenningen skaleres med 0,9 og frekvensen med 0,8. Hva blir forholdet mellom ny og gammel dynamisk effekt ved lik effektiv kapasitiv last?', a: '0,9² × 0,8 = 0,648, altså 64,8 % av opprinnelig effekt.' },
    { id: 'amdahl', q: '60 % av kjøretiden akselereres med en faktor på 3. Hva er samlet akselerasjon?', a: 'Ny tid er 0,4 + 0,6/3 = 0,6 av gammel tid. Akselerasjonen er 1/0,6 ≈ 1,67.' },
    { id: 'benchmark', q: 'Hvorfor bør du sammenligne maskiner med en testprogramsamling som ligner den reelle arbeidslasten?', a: 'Instruksjonsmiks, minnebruk og parallellitet varierer mellom programmer. Rangeringen kan derfor avhenge av jobben som måles.' },
    { id: 'mips', q: String.raw`A bruker 900 millioner instruksjoner og 3 s CPU-tid på en jobb. B bruker 360 millioner instruksjoner og 2 s på samme jobb. Hvem har høyest MIPS, og hvem blir først ferdig målt i CPU-tid?`, a: String.raw`A har $900/3=300$ MIPS, og B har $360/2=180$ MIPS. B bruker bare 2 s og er dermed raskest.` },
  ],
  chapters: ['P&H 1.1–1.9', 'P&H 1.11'],
  lectures: ['F1 Introduksjon og ytelse', 'F2 Ytelse og instruksjoner 1'],
  exercises: ['Teoretisk øving 1'],
  bookProblems: ['1.1', '1.2', '1.3', '1.11', '1.6', '1.7', '1.9', '1.10', '1.16'],
}

export default topic
