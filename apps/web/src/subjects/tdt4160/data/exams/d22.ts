import type { Exam, Figure } from '../types'

const krets: Figure = {
  src: '4-krets.webp',
  alt: 'Kombinatorisk krets med fire NAND-porter og en inverter, innganger A og B og utganger C og D',
  w: 515,
  h: 226,
  scale: 0.68,
  text: String.raw`A og B går inn i en NAND-port med utgang N. A og N går inn i en annen NAND-port, og B og N går inn i en tredje. Utgangene fra de to siste går inn i en fjerde NAND-port som gir C. N går også gjennom en inverter som gir D.`,
}

const aluText = String.raw`Figuren viser en ALU for 2-bits ord, med bit 1 som mest signifikante bit. Begge bittrinn har samme oppbygning.

- For hvert bittrinn i går Ai og ENAi gjennom en AND-port, og resultatet går gjennom en XOR-port med INVAi. Kall resultatet a. Bi og ENBi går gjennom en AND-port og gir b.
- Fire AND-porter, med de nødvendige inverterne på inngangene, dekoder F1 og F0 til de fire valgsignalene under. Bare ett valgsignal er 1 om gangen.
- De tre logiske grenene beregner a AND b, a OR b og NOT b med én port hver. Adderingsgrenen beregner først p = a XOR b og deretter s = p XOR innkommende mente. En AND-port per gren slipper resultatet gjennom når grenen er valgt. En felles OR-port gir Ri.
- Utgående mente beregnes av to AND-porter fulgt av en OR-port. Den ene AND-porten får a, b og valgsignalet for addisjon. Den andre får p, innkommende mente og samme valgsignal. W er innkommende mente til bit 0. Mente fra bit 0 går inn til bit 1, og mente ut fra bit 1 er M.

| F1 | F0 | Valgt gren |
|---|---|---|
| 0 | 0 | AND |
| 1 | 0 | OR |
| 0 | 1 | NOT b |
| 1 | 1 | Addisjon |`

const alu = (scale: number, extra = ''): Figure => ({
  src: '6-alu.webp',
  alt: '2-bits ALU med inngangene INVA, A, ENA, B og ENB per bit, F0 og F1, mente inn W og utgangene R0, R1 og M',
  w: 1800,
  h: 2864,
  scale,
  text: aluText + extra,
})

const exam: Exam = {
  id: 'd22',
  title: 'Ordinær eksamen 2022',
  date: '2022-12-07',
  relevance: 3,
  about: 'Fritekst og tabeller, 97 p: digitallogikk, 2-bits ALU, cache, buss, Uff3-datasti og ARM. Vedlegg: utdrag fra Uff3-instruksjonssettet (står under oppgave 10) og ARM-referansekortet.',
  cover: String.raw`Institutt for datateknologi og informatikk

**Eksamensoppgave i TDT4160 – Datamaskiner og digitalteknikk**

**Eksamensdato:** 7. desember 2022

**Eksamenstid (fra-til):** 09.00-13.00

**Hjelpemiddelkode/Tillatte hjelpemidler:** D

**Faglig kontakt møter i eksamenslokalet:** Ja. Runde starter 10:30.

**ANNEN INFORMASJON:**

Skaff deg overblikk over oppgavesettet før du begynner på besvarelsen din.

Les oppgavene nøye, gjør dine egne antagelser og presiser i besvarelsen hvilke forutsetninger du har lagt til grunn i tolkning/avgrensing av oppgaven. Faglig kontaktperson skal kun kontaktes dersom det er direkte feil eller mangler i oppgavesettet. Henvend deg til en eksamensvakt hvis du ønsker å kontakte faglærer. Noter gjerne spørsmålet ditt på forhånd.

**Vekting av oppgavene:** Som gitt av oppgavetekst.

**Varslinger:** Hvis det oppstår behov for å gi beskjeder til kandidatene underveis i eksamen (f.eks. ved feil i oppgavesettet), vil dette bli gjort via varslinger i Inspera. Et varsel vil dukke opp som en dialogboks på skjermen. Du kan finne igjen varselet ved å klikke på bjella øverst til høyre.

**Trekk fra/avbrutt eksamen:** Blir du syk under eksamen, eller av andre grunner ønsker å levere blankt/avbryte eksamen, gå til «hamburgermenyen» i øvre høyre hjørne og velg «Lever blankt». Dette kan ikke angres selv om prøven fremdeles er åpen.

**Tilgang til besvarelse:** Etter eksamen finner du besvarelsen din i arkivet i Inspera. Merk at det kan ta én virkedag før eventuelle håndtegninger vil være tilgjengelige i arkivet.

**Vedlegg:** Utdrag fra instruksjonssettet til UFF 3 (til oppgave 10) og ARM and Thumb-2 Instruction Set Quick Reference Card (til oppgave 11).`,
  links: {
    questions: 'https://ntnu.instructure.com/courses/24542/files/1098889',
    solution: 'https://ntnu.instructure.com/courses/24542/files/1098890',
    attachment: 'https://ntnu.instructure.com/courses/24542/files/1098893',
  },
  sections: [
    {
      num: '1',
      title: 'Ymse oppvarming',
      points: 12,
      problems: [
        {
          id: '1.1',
          topic: '2',
          kind: 'svar',
          q: String.raw`Anta at integeren 0xBADDF00D er lagret i et byteadressert lager (minne) i big-endian-format. Integeren blir så lest ut av en «little-endian»-prosessor og brukt i et program – hvilken verdi har integeren?`,
          fields: [
            { label: 'Svar', answer: '0x0DF0DDBA' },
          ],
          explain: String.raw`Fra lav til høy adresse ligger bytene BA, DD, F0 og 0D. En little-endian-prosessor tolker byten på laveste adresse som minst signifikant.`,
        },
        {
          id: '1.2',
          topic: '3',
          kind: 'svar',
          q: String.raw`Hvor mange ord kan du adressere med en 20-bits adressebuss?`,
          fields: [
            { label: 'Svar (ord)', answer: '1 048 576' },
          ],
          explain: String.raw`Hver av de 20 linjene kan ha to verdier. Oppgaven forutsetter her ett adresserbart ord per bitmønster.`,
        },
        {
          id: '1.3',
          topic: '3',
          kind: 'forklar',
          q: String.raw`Hva er rollen til instruksjonsdekodingsstadiet i en datamaskin? Trenger alle datamaskiner en instruksjonsdekoder?`,
          answer: String.raw`Dekodingsstadiet bestemmer instruksjonstypen og hvilke ressurser og operander instruksjonen trenger. En maskin med bare én instruksjon uten operander kan klare seg uten en instruksjonsdekoder.`,
          explain: String.raw`Når alle instruksjoner innebærer samme operasjon med de samme ressursene, kan styringen være fast.`,
        },
        {
          id: '1.4',
          topic: '7',
          kind: 'forklar',
          q: String.raw`En prosessor har 512 kjerner som hver har en separat L1-cache og et 8 GB stort hovedminne. Du skal skrive en flertrådet applikasjon som skal prosessere et 128 GB stort datasett. Det finnes ikke noe operativsystem.

Du deler opp datasettet slik at 4 kjerner jobber med samme del (kjerne 0, 1, 2 og 3 jobber med den første GB-en med data, 4, 5, 6, 7 med den andre, etc.). Etter at programmet er ferdigkjørt, er resultatet åpenbart fullt av feil.

Hvilke antagelser om minnehierarkiet kan du ha gjort som har ført til problemer?`,
          answer: String.raw`Du kan ha antatt at de private L1-hurtigbufferne er koherente, slik at de fire kjernene ser hverandres oppdateringer. Datasettet er også større enn hovedminnet, så programmet kan ikke anta at hele datasettet er tilgjengelig i RAM samtidig.`,
          explain: String.raw`Sensorveiledningen vektlegger koherens og samtidige tilganger til de samme dataene. Synkronisering og minnebarrierer kan ordne tilgangene. På maskinvare uten koherens kan programmet i tillegg trenge eksplisitt vedlikehold av hurtigbufferne eller en arbeidsdeling som unngår delte skrivbare blokker.`,
        },
      ],
    },
    {
      num: '2',
      title: 'Digitallogikk',
      points: 8,
      figures: [
        {
          src: '2-vipper.webp',
          alt: 'To D-flip-flopper med AND-, inverter- og OR-port, og tidsdiagram for input og clk med intervallene A–H under out',
          w: 1101,
          h: 872,
          text: String.raw`To D-flip-flopper har felles klokke og reagerer på stigende flanke. Kall utgangene deres Q1 og Q2 fra venstre mot høyre. Første D-inngang får input AND out. Q1 går gjennom en inverter til andre D-inngang. out er OR av invertert Q1 og Q2. Q-strek-utgangene er ikke koblet til noe.

Under kretsen er et tidsdiagram for input og clk, og raden out har bokstavene A–H. A–H markerer intervallene rett etter de åtte første stigende flankene. input er først 0, går til 1 mens klokka er høy i B, faller til 0 mens klokka er høy i D og går til 1 igjen mens klokka er høy i F.

| Intervall etter flanken | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| input ved flanken | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |`,
        },
      ],
      problems: [
        {
          id: '2.1',
          topic: '4',
          kind: 'svar',
          q: String.raw`For hver av bokstavene A, B, C, D, E, F, G og H i figuren under (out), skriv tilstanden til out-signalet.

Antagelser:
Starttilstanden til de positivt flankestyrte flip-flop-ene er 0.`,
          fields: [
            { label: 'A', answer: '1' },
            { label: 'B', answer: '1' },
            { label: 'C', answer: '1' },
            { label: 'D', answer: '0' },
            { label: 'E', answer: '1' },
            { label: 'F', answer: '1' },
            { label: 'G', answer: '1' },
            { label: 'H', answer: '0' },
          ],
          explain: String.raw`Beregn begge D-inngangene fra tilstanden før flanken. Etter flanken er out 0 bare når (Q1, Q2) er (1, 0).`,
        },
        {
          id: '2.2',
          topic: '4',
          kind: 'svar',
          q: String.raw`Anta at flip-flop-ene i figuren over er del av en tilstandsmaskin. Hvor mange unike tilstander går denne tilstandsmaskinen gjennom i løpet av tidsperioden som er vist over?`,
          fields: [
            { label: 'Svar', answer: '4' },
          ],
          explain: String.raw`Tilstandene (Q1, Q2) før første flanke og deretter etter A–H er 00, 01, 01, 11, 10, 00, 01, 11, 10. Alle de fire mulige kombinasjonene forekommer.`,
        },
      ],
    },
    {
      num: '3',
      title: 'Digitallogikk 2',
      context: String.raw`I figuren ser du en SR-lås med S-inngangen lik 0, R-inngangen lik 0, «not Q» lik 1 (symbolet Q med strek) og Q lik 0.`,
      points: 5,
      figures: [
        {
          src: '3-sr-las.webp',
          alt: 'SR-lås av to krysskoblete NOR-porter med S = 0, R = 0, Q-strek = 1 og Q = 0',
          w: 840,
          h: 730,
          scale: 0.56,
          text: String.raw`To krysskoblete NOR-porter danner låsen. Den øvre tar S (0) og Q (0) og gir «not Q» (1). Den nedre tar R (0) og «not Q» (1) og gir Q (0).`,
        },
      ],
      problems: [
        {
          id: '3.1',
          topic: '4',
          kind: 'forklar',
          q: String.raw`Forklar i korte trekk hva som skjer når vi setter S-inngangen til 1 og tilbake til 0. Inkluder tilstandene til Q og «not Q» i forklaringen din.`,
          answer: String.raw`Låsen settes. Q blir 1 og «not Q» blir 0. Verdiene beholdes når S går tilbake til 0.`,
          explain: String.raw`S = 1 tvinger utgangen fra den øvre NOR-porten til 0. Da har den nedre porten to nuller inn og gir Q = 1. Tilbakekoblingen fra Q holder «not Q» på 0 når S slippes.`,
        },
        {
          id: '3.2',
          topic: '4',
          kind: 'forklar',
          q: String.raw`a) Forklar hva som skjer når vi etter dette setter R til 1 og tilbake til 0. Inkluder tilstandene til Q og «not Q» i forklaringen din.

b) Hva skjer om vi setter både R og S til 1?`,
          answer: String.raw`a) Låsen nullstilles. Q blir 0 og «not Q» blir 1, også etter at R går tilbake til 0.

b) Begge utgangene tvinges til 0. Dette er den forbudte inngangskombinasjonen, og sluttverdien er udefinert hvis begge inngangene slippes samtidig.`,
          explain: String.raw`R = 1 tvinger Q til 0, så øvre NOR får to nuller og gir 1. Med R = S = 1 tvinges begge NOR-utgangene til 0. Ved samtidig frigivelse avgjør portforsinkelsene hvilken side som vinner, og låsen kan bli metastabil.`,
        },
      ],
    },
    {
      num: '4',
      title: 'Kombinatorisk krets',
      figures: [krets],
      problems: [
        {
          id: '4.1',
          points: 5,
          topic: '3',
          kind: 'svar',
          q: String.raw`Fyll inn sannhetstabellen for kretsen over. Bruk 1 for sann og 0 for ikke sann.`,
          fields: [
            { row: 'A = 0, B = 0', label: 'C', answer: '0' },
            { row: 'A = 0, B = 0', label: 'D', answer: '0' },
            { row: 'A = 0, B = 1', label: 'C', answer: '1' },
            { row: 'A = 0, B = 1', label: 'D', answer: '0' },
            { row: 'A = 1, B = 0', label: 'C', answer: '1' },
            { row: 'A = 1, B = 0', label: 'D', answer: '0' },
            { row: 'A = 1, B = 1', label: 'C', answer: '0' },
            { row: 'A = 1, B = 1', label: 'D', answer: '1' },
          ],
          explain: String.raw`Inverteringen av NAND gir D = A AND B. De fire NAND-portene gir C = A XOR B.`,
        },
      ],
    },
    {
      num: '5',
      title: 'Kombinatorisk krets',
      figures: [krets],
      problems: [
        {
          id: '5.1',
          points: 4,
          topic: '3',
          kind: 'forklar',
          q: String.raw`Merk! Dette er samme krets som i forrige oppgave.

Hvilken funksjon har kretsen? Her er vi ikke ute etter en forklaring på de individuelle logiske portene – vi er ute etter en måte å tolke signalene C og D på, i sammenheng med inngangssignalene A og B – altså, hva gjør kretsen på et deskriptivt nivå?`,
          answer: String.raw`Kretsen teller antallet 1-ere i A og B, med D som mest signifikante bit og C som minst signifikante bit. Det er en halvadderer.`,
          explain: String.raw`Når A + B er 0, 1 eller 2, blir DC henholdsvis 00, 01 eller 10. C er sum og D er mente.`,
        },
      ],
    },
    {
      num: '6',
      title: '2-bit ALU 1',
      figures: [alu(0.44)],
      context: String.raw`Figuren over viser en ALU som jobber på 2 bits ord. Inngangene og utgangene har 0 og 1 lagt på for å indikere bit 0 og bit 1 i disse ordene. «Most significant bit» skal være bit 1.

W-inngangen er 0.

Operand A består av bits A1, A0 (A1 er MSB)

Operand B består av bits B1, B0 (B1 er MSB)`,
      problems: [
        {
          id: '6.1',
          points: 9,
          topic: '3',
          kind: 'svar',
          q: String.raw`I denne oppgaven skal du sette opp inngangene til ALU-en, og beregne resultatene av følgende instruksjoner. Oversett instruksjonene så nøyaktig du får til.

Dersom en celle allerede er fylt ut, må du tilpasse resten av inngangene for at resultatet skal bli riktig.

1: A+B: A = 2, B = 3

2: (NOT A) OR B: A = 0, B = 1

3: A + (NOT B): A = 3, B = 0`,
          fields: [
            { row: '1', label: 'A1', answer: '1' },
            { row: '1', label: 'A0', answer: '0' },
            { row: '1', label: 'B1', answer: '1' },
            { row: '1', label: 'B0', answer: '1' },
            { row: '1', label: 'INVA1', answer: '0' },
            { row: '1', label: 'INVA0', answer: '0' },
            { row: '1', label: 'ENA1', answer: '1' },
            { row: '1', label: 'ENA0', answer: '1' },
            { row: '1', label: 'ENB1', answer: '1' },
            { row: '1', label: 'ENB0', answer: '1' },
            { row: '1', label: 'F1', answer: '1' },
            { row: '1', label: 'F0', answer: '1' },
            { row: '1', label: 'R1', answer: '0' },
            { row: '1', label: 'R0', answer: '1' },
            { row: '1', label: 'M', answer: '1' },
            { row: '2', label: 'A1', answer: '0' },
            { row: '2', label: 'A0', answer: '0' },
            { row: '2', label: 'B1', answer: '0' },
            { row: '2', label: 'B0', answer: '1' },
            { row: '2', label: 'INVA1', answer: '1', given: true },
            { row: '2', label: 'INVA0', answer: '1' },
            { row: '2', label: 'ENA1', answer: '1' },
            { row: '2', label: 'ENA0', answer: '1' },
            { row: '2', label: 'ENB1', answer: '1' },
            { row: '2', label: 'ENB0', answer: '1' },
            { row: '2', label: 'F1', answer: '1' },
            { row: '2', label: 'F0', answer: '0' },
            { row: '2', label: 'R1', answer: '1' },
            { row: '2', label: 'R0', answer: '1' },
            { row: '2', label: 'M', answer: '0' },
            { row: '3', label: 'A1', answer: '0' },
            { row: '3', label: 'A0', answer: '0' },
            { row: '3', label: 'B1', answer: '1' },
            { row: '3', label: 'B0', answer: '1' },
            { row: '3', label: 'INVA1', answer: '1' },
            { row: '3', label: 'INVA0', answer: '1' },
            { row: '3', label: 'ENA1', answer: '1' },
            { row: '3', label: 'ENA0', answer: '1' },
            { row: '3', label: 'ENB1', answer: '1' },
            { row: '3', label: 'ENB0', answer: '1' },
            { row: '3', label: 'F1', answer: '1' },
            { row: '3', label: 'F0', answer: '1' },
            { row: '3', label: 'R1', answer: '1' },
            { row: '3', label: 'R0', answer: '0' },
            { row: '3', label: 'M', answer: '1' },
          ],
          explain: String.raw`Rad 1 gir $2+3=5$. I rad 2 inverteres A, og OR gir 11 uten mente. Sensorveiledningens tabell oppgir F1:F0 = 01 for rad 2, men dekoderen i figuren velger OR med 10.

I rad 3 kan operandene bytte plass på inngangene, slik at inverteringen av den fysiske A-inngangen gjør opprinnelig B = 00 til 11. Da gir addisjonen $3+3=6$. Sensorveiledningen godtar alternative resonnementer om NOT B. Innstillingene i veiledningens rad 3 med B1 = B0 = 0 og begge INVA koblet ut gir $3+0$ i den viste kretsen.`,
        },
      ],
    },
    {
      num: '7',
      title: '2 bit ALU 2',
      figures: [alu(0.4, String.raw`

Figuren er den samme som i oppgave 6, men vist mye mindre i eksamen. Se oppgave 6 for full størrelse.`)],
      problems: [
        {
          id: '7.1',
          points: 3,
          topic: '3',
          kind: 'svar',
          q: String.raw`Anta at det tar 0 sekunder å propagere koblinger, og 1 ns å propagere en logisk port i denne figuren. Hva er den verst tenkelige kritiske stien i figuren?`,
          answer: String.raw`Fra A0 eller ENA0 via menteberegningen i bit 0 til R1. Åtte porter gir 8 ns.`,
          explain: String.raw`Stien går gjennom AND, XOR for INVA0, XOR som danner p for bit 0, AND og OR for mente ut fra bit 0, XOR for summen i bit 1, AND for adderingsvalget og til slutt OR for R1.`,
        },
      ],
      assumptions: { id: '7.2', q: String.raw`Om du gjorde noen antagelser du ønsker å fortelle sensor om i forrige oppgave, skriv dem gjerne ned her.` },
    },
    {
      num: '8',
      title: 'Cache',
      context: String.raw`Anta at vi har et minne og en direktemappet cache med følgende karakteristikker:

- Lageret er byteadresserbart.
- Minneadressene er 16 bits.
- Cachen har 8 rader (cachelinjer).
- Hver rad, eller cachelinje, har plass til 16 byte med data («blokker»).`,
      points: 10,
      problems: [
        {
          id: '8.1',
          topic: '6',
          kind: 'svar',
          q: String.raw`Hvor mange bits av adressen brukes til hhv. tag, index og «block offset»?`,
          fields: [
            { label: 'tag (bit)', answer: '9' },
            { label: 'index (bit)', answer: '3' },
            { label: 'block offset (bit)', answer: '4' },
          ],
          explain: String.raw`8 linjer krever $\log_2 8=3$ indeksbiter. 16 byte per linje krever $\log_2 16=4$ biter til blokkforskyvningen. De $16-3-4=9$ øvrige bitene er tag.`,
        },
        {
          id: '8.2',
          topic: '6',
          kind: 'svar',
          q: String.raw`De følgende adresseaksessene brukes til å slå opp i lager («minne»). Hurtigbufferen (cachen) er i utgangspunktet tom. For hver adresse skal du skrive tag, index og om det er en cachebom eller ikke. Skriv 0 for bom, og 1 for treff.

${'```'}
0010 1101 1011 0011
0000 0110 1111 1100
0010 1101 1011 1000
1010 1010 1010 1011
${'```'}

Fyll inn svaret på følgende måte: For hver adresse, skriv tag, index, block offset, bom/treff i cachen som er diskutert over. Del opp adressene som «vanlig»: de første n bitene til tag, de neste til index og til slutt antall block offset-bits.`,
          fields: [
            { row: '0010 1101 1011 0011', label: 'tag', answer: '001011011' },
            { row: '0010 1101 1011 0011', label: 'index', answer: '011' },
            { row: '0010 1101 1011 0011', label: 'block offset', answer: '0011' },
            { row: '0010 1101 1011 0011', label: 'bom/treff', answer: '0' },
            { row: '0000 0110 1111 1100', label: 'tag', answer: '000001101' },
            { row: '0000 0110 1111 1100', label: 'index', answer: '111' },
            { row: '0000 0110 1111 1100', label: 'block offset', answer: '1100' },
            { row: '0000 0110 1111 1100', label: 'bom/treff', answer: '0' },
            { row: '0010 1101 1011 1000', label: 'tag', answer: '001011011' },
            { row: '0010 1101 1011 1000', label: 'index', answer: '011' },
            { row: '0010 1101 1011 1000', label: 'block offset', answer: '1000' },
            { row: '0010 1101 1011 1000', label: 'bom/treff', answer: '1' },
            { row: '1010 1010 1010 1011', label: 'tag', answer: '101010101' },
            { row: '1010 1010 1010 1011', label: 'index', answer: '010' },
            { row: '1010 1010 1010 1011', label: 'block offset', answer: '1011' },
            { row: '1010 1010 1010 1011', label: 'bom/treff', answer: '0' },
          ],
          explain: String.raw`Del adressene i 9, 3 og 4 bit. Tredje tilgang treffer fordi første tilgang hentet blokken med samme indeks og tag, og andre tilgang brukte en annen linje. Siste blokkforskyvning er 1011. Sensorveiledningen har mistet ett siffer der.`,
        },
      ],
    },
    {
      num: '9',
      title: 'Buss',
      points: 6,
      figures: [
        {
          src: '9-buss.webp',
          alt: 'Arbiter med Bus request-linje fra fem I/O-enheter og Bus grant som går gjennom enhet 1 til 5 i kjede',
          w: 942,
          h: 266,
          scale: 0.94,
          text: String.raw`En boks merket Arbiter er koblet til fem I/O-enheter (I/O devices), nummerert 1 til 5. En felles Bus request-linje kobler alle fem enhetene til Arbiter, med pil inn mot Arbiter. Bus grant går fra Arbiter inn til enhet 1, fra enhet 1 til enhet 2 og videre på samme måte til enhet 5. Inne i enhet 1–4 er en stiplet bue fra Bus grant inn til Bus grant ut.`,
        },
      ],
      problems: [
        {
          id: '9.1',
          topic: '3',
          kind: 'svar',
          q: String.raw`Er bussarbitreringsmekanismen i denne figuren sentralisert?`,
          fields: [
            { label: 'Svar', answer: 'Ja' },
          ],
          explain: String.raw`Den sentrale arbitratoren gir tilgang gjennom Bus grant-signalet.`,
          outOfScope: 'Bussarbitrering etter opplegget i tidligere pensum.',
        },
        {
          id: '9.2',
          topic: '3',
          kind: 'forklar',
          q: String.raw`Hvordan spør I/O-enhetene («I/O devices») om tilgang til bussen?

Er det mulig for bussarbitreringsmekanismen å vite hvor mange som spør om bussen?

Hvordan blir I/O-enhetene prioritert i denne mekanismen?`,
          answer: String.raw`Enheten aktiverer den felles Bus request-linjen. Linjen forteller at minst én enhet spør om tilgang. Enheten nærmest arbitratoren i kjeden har høyest prioritet.`,
          explain: String.raw`Forespørslene kombineres på en felles linje (wired OR). Bus grant sendes gjennom enhetene i rekkefølge. Den første enheten i kjeden som har bedt om bussen, tar tilgangen.`,
          outOfScope: 'Bussarbitrering etter opplegget i tidligere pensum.',
        },
        {
          id: '9.3',
          topic: '3',
          kind: 'svar',
          q: String.raw`Hva kalles mekanismen i figuren?`,
          fields: [
            { label: 'Svar', answer: 'Daisy chaining' },
          ],
          explain: String.raw`Tildelingssignalet føres fra én enhet til den neste i en kjede.`,
          outOfScope: 'Bussarbitrering etter opplegget i tidligere pensum.',
        },
      ],
    },
    {
      num: '10',
      title: 'Uff3 mikroarkitektur',
      points: 25,
      figures: [
        {
          src: '10-uff3.webp',
          alt: 'Uff3: totrinns samlebånd med PC, instruksjonsminne, IR og PC_pl, registerbank, ALU, dataminne og kontrollsignaler i rødt',
          w: 1800,
          h: 1032,
          scale: 0.97,
          text: String.raw`Kontrollsignalene er tegnet i rødt: pc_sel, wr_addr_sel, reg_wr_enable, rb_sel, a_sel, b_sel, alu_func, mem_wr_enable og wr_reg_sel, og flagget Z ut fra OR-porten.

- PC adresserer instruksjonsminnet. Instruksjonsordet lagres i IR, og PC + 4 (fra «+4»-boksen) lagres i PC_pl i samme samlebåndsskille (det høye blå registeret).
- En adder får PC_pl og feltet IR[m:n]. Adderens utgang går til boksen X, og utgangen fra X går rundt til PC-multiplekserens inngang 1.
- Registerbankens utgang Ra_data går også til en OR-port merket [31:0] som reduserer alle 32 bit til signalet Z. Med porten tegnet slik er Z = 1 når Ra_data er ulik null.
- ALU-resultatet adresserer dataminnet. Rb_data går til dataminnets Wr_data. mem_wr_enable styrer skriving til dataminnet (WE), og reg_wr_enable styrer skriving til registerbanken (WE). alu_func velger ALU-operasjon.
- Ra_addr er koblet direkte til IR[20:16].

| Signal | Inngang 0 | Inngang 1 | Inngang 2 | Multiplekserens utgang |
|---|---|---|---|---|
| pc_sel | PC + 4 | Fra X | Ikke tilkoblet | Neste PC |
| rb_sel | IR[15:11] | IR[25:21] | | Rb_addr |
| wr_addr_sel | IR[25:21] | 0xF | | wr_addr |
| a_sel | Ra_data | Ikke tilkoblet | | ALU-inngang A |
| b_sel | Rb_data | IR[15:0] | | ALU-inngang B |
| wr_reg_sel | PC_pl | Rd_data fra dataminnet | ALU-resultat | wr_data |`,
        },
      ],
      context: String.raw`Du er innleid konsulent, og skal hjelpe til med ferdigstillingen av Uff3 – en 2-stegs samlebåndsarkitektur (pipeline). Dokumentasjonen av arkitekturen er noe mangelfull, og det er noen løse tråder her og der. Gjør de antagelsene du må for at oppgavene skal kunne løses.

Kontrollenheten er ikke synlig – de røde linjene kan du anta går til denne, og i noen av oppgavene under er det du som «spiller rollen» til denne enheten.

Merk at de fleste oppgavene kan løses uavhengig av hverandre.

## Vedlegg: Utdrag fra instruksjonssettet til UFF 3

**ADD Ra, konstant, Rc**

${'```'}
31    26 25   21 20   16 15   12 11          0
| 100110 |  Rc  |  Ra  |  Rb  |             |
${'```'}

Beskrivelse: Innholdet i register Ra er lagt til register Rb, og en 32 bits sum av operandene blir skrevet til Rc.

**CMPEQ Ra, konstant, Rc**

${'```'}
31    26 25   21 20   16 15                 0
| 100110 |  Rc  |  Ra  |      konstant      |
${'```'}

Beskrivelse: Dersom innholdet i Ra er lik **konstant** så skrives 0 til registeret Rc. Alle andre verdier skrevet til Rc tolkes som ikke lik.

**BF Ra, konstant, Rc**

${'```'}
31    26 25   21 20   16 15                 0
| 011100 |  Rc  |  Ra  |      konstant      |
${'```'}

Beskrivelse: Dersom Ra ikke inneholder verdien 0, så settes PC til PC + 4 + sign-extended **konstant** (branch taken). PC skrives til Rc.

**ALU-tabell**

| alu_func | Operasjon | Beskrivelse |
|---|---|---|
| 0x0 | 0 | Verdien 0 ut av alu. |
| 0x1 | A + B | Addisjon |
| 0x2 | A - B | Subtraksjon |
| 0x3 | A and B | Logisk AND |
| 0x4 | A or B | Logisk OR |
| 0x5 | A xor B | Logisk XOR |
| 0x6 | 0 if A == B else 1 | Spesialoperasjon for likhetssjekking |`,
      problems: [
        {
          id: '10.1',
          topic: '5',
          kind: 'svar',
          q: String.raw`Fortell hvordan kontrollsignalene må settes opp for å utføre instruksjonen **CMPEQ**, spesifisert i vedlegget.`,
          fields: [
            { label: 'pc_sel', answer: '0' },
            { label: 'a_sel', answer: '0' },
            { label: 'b_sel', answer: '1' },
            { label: 'alu_func', answer: '0x6' },
            { label: 'wr_addr_sel', answer: '0' },
            { label: 'reg_wr_enable', answer: '1' },
            { label: 'wr_reg_sel', answer: '2' },
            { label: 'mem_wr_enable', answer: '0' },
          ],
          explain: String.raw`Ra_data og konstantfeltet går til ALU-en. Resultatet går tilbake til Rc. PC velger vanlig videreføring, og dataminnet skal ikke skrives.

rb_sel påvirker ikke utfallet. Sensor godtar også alu_func = 0x2.`,
        },
        {
          id: '10.2',
          topic: '2',
          kind: 'forklar',
          q: String.raw`Dersom du ikke hadde spesialinstruksjonen for sammenligning, kunne du likevel utført CMPEQ slik ISA beskriver? I så fall hvordan?`,
          answer: String.raw`Ja, hvis du kan bruke en subtraksjon med samme operander og lagre differansen i Rc. Den blir 0 ved likhet og ulik 0 ellers.`,
          explain: String.raw`Det oppgitte ISA-utdraget inneholder ingen egen SUB-instruksjon. Sensor godtar et resonnement som bruker subtraksjon dersom den tilgjengeliggjøres gjennom det øvrige instruksjonssettet eller som ALU-valg for CMPEQ.`,
        },
        {
          id: '10.3',
          topic: '5',
          kind: 'forklar',
          q: String.raw`Et naturlig neste steg etter en sammenligning er å utføre et hopp basert på sammenligningen.

Forklar hvordan kontrollsignalene må settes opp for å utføre instruksjonen **BF.**

Anta at forrige instruksjon var mellom 2 ulike tall.

Anta at kontrollenheten (ikke vist) vil sjekke flagget Z for å sette opp kontrollsignalene riktig.`,
          answer: String.raw`${'```'}
pc_sel: 1
wr_addr_sel: 0
wr_reg_sel: 0
reg_wr_enable: 1
mem_wr_enable: 0
${'```'}`,
          explain: String.raw`Forrige CMPEQ skrev en verdi ulik null. Forutsatt at BF leser dette registeret som Ra, gir OR-porten Z = 1 og hoppet tas. PC_pl, som inneholder instruksjonens PC + 4, skrives til Rc. ALU- og B-valgene påvirker ikke dette utfallet.`,
        },
        {
          id: '10.4',
          topic: '5',
          kind: 'svar',
          q: String.raw`Hva skal stå i stedet for [m:n] i figuren?`,
          fields: [
            { label: 'Svar', answer: '[15:0]' },
          ],
          explain: String.raw`I BF-formatet ligger hoppets forskyvning i de 16 minst signifikante bitene av instruksjonen.`,
        },
        {
          id: '10.5',
          topic: '5',
          kind: 'forklar',
          q: String.raw`Hva skjer i boksen merket med en X i figuren?`,
          answer: String.raw`Sensorveiledningen forventer fortegnsutvidelse til 32 bit.`,
          explain: String.raw`Konstantfeltet [15:0] er 16 bit. For å få PC + 4 + forskyvning må fortegnsbiten kopieres til de øvre 16 bitene før addisjonen. Figuren plasserer X etter adderen, men den tilsiktede fortegnsutvidelsen gjelder konstanten på inngangen.`,
        },
        {
          id: '10.6',
          topic: '5',
          kind: 'forklar',
          q: String.raw`Vurder instruksjonssekvensen:

${'```'}
CMPEQ(r5, 0x100, r1)
BF(r0, 0x12)
${'```'}

Finnes det noen arkitekturmessige problemer som hindrer oss i å utføre denne sekvensen korrekt, og hvordan kan den i så fall løses?`,
          answer: String.raw`Sensorveiledningen peker på datafare ved en tilsiktet RAW-avhengighet og på problemet med at instruksjoner kan være hentet fra feil sti ved hopp. Tiltakene er å vente på eller videresende sammenligningsresultatet der det trengs, og å forkaste feilaktig hentet instruksjon når hoppet tas.`,
          explain: String.raw`I sekvensen slik den står, skriver CMPEQ til r1, mens BF leser r0, og destinasjonsregisteret til BF mangler. For å hoppe på grunnlag av sammenligningen må BF lese r1 og ha et spesifisert Rc. En NOP eller en maskinvarestans kan gi registerverdien tid til å bli klar dersom skrivingen kommer etter lesingen. Tømming av samlebåndet håndterer kontrollfaren. Sensor godtar begrunnede antagelser om den ufullstendige BF-instruksjonen.`,
        },
        {
          id: '10.7',
          topic: '5',
          kind: 'forklar',
          q: String.raw`Det er et ønske om å implementere registerindirekte adressering på 1 sykel. BFREG. Hva må, om noe, endres i arkitekturen for å oppnå denne instruksjonen?

Instruksjonen ser slik ut:

**BFREG Ra, Rb, Rc**

Beskrivelse: Dersom Ra inneholder 0, sett PC til verdien lagret i Rb. Lagre (gammel) PC + 4 i Rc.`,
          answer: String.raw`Koble Rb_data til den ledige inngang 2 på PC-multiplekseren. Kontrollen velger den ved oppfylt hoppvilkår. PC_pl kan allerede skrives til Rc gjennom inngang 0 på wr_reg_sel.`,
          explain: String.raw`Datastien må hente registerinnholdet via Rb_data. Registerfeltet i IR er bare registernummeret. Sensorveiledningen godtar også en sti fra utgangen på wr_reg_sel til PC-multiplekseren hvis ALU-en kan sende B uendret gjennom. En slik delt sti må samtidig la Rc få PC + 4.`,
        },
        {
          id: '10.8',
          topic: '5',
          kind: 'forklar',
          q: String.raw`Ulike varianter av avbrudd («interrupts») må håndteres av arkitekturen. Spesialregisteret 0xF benyttes i den forbindelse. Hva kan være rollen til dette registeret?`,
          answer: String.raw`Register 0xF kan lagre PC-verdien som avbruddsrutinen skal returnere til.`,
          explain: String.raw`Kontrollenheten kan velge register 0xF med wr_addr_sel ved avbrudd. Ved retur brukes den lagrede adressen til å gjenoppta programmet. Sensorveiledningen godtar også begrunnede forslag om lagring av annen programtilstand.`,
        },
      ],
    },
    {
      num: '11',
      title: 'ARM assembly',
      figures: [
        {
          src: '11-minnekart.webp',
          alt: 'Minnekart med adresseområdene og tabeller med verdiene i Sensor Array 1 og 2',
          w: 707,
          h: 390,
          scale: 0.98,
          text: String.raw`| Address start | Address end | Description |
|---|---|---|
| 0x0001_0000 | 0x0003_FFFF | RAM |
| 0x1004_0000 | 0x1004_0FFF | ROM |
| 0x2000_2000 | 0x2000_201F | Sensor Array 1 |
| 0x2000_2020 | 0x2000_203F | Sensor Array 2 |
| 0x2000_5000 | 0x2000_5010 | GPIO |
| 0x3000_0000 | 0x3000_0100 | Display |

| Offset | Sensor Array 1 | Sensor Array 2 |
|---|---|---|
| 0x0 | 0x21 | 0xAD |
| 0x4 | 0x52 | 0xDE |
| 0x8 | 0x0F | 0xBE |
| 0xC | 0xF2 | 0xAD |
| 0x10 | 0x23 | 0x00 |
| 0x14 | 0x44 | 0xF0 |
| 0x18 | 0xA4 | 0xAF |
| 0x1C | 0xF0 | 0x0D |`,
        },
        {
          src: '11-kode.webp',
          alt: 'ARM-assemblykoden med løkka foo og den evige løkka bar',
          w: 511,
          h: 415,
          scale: 0.8,
          text: String.raw`${'```'}
    ldr r0, =0x20002000
    ldr r2, =0x30000000
    mov r1, #0x0
foo
    lsl r4, r1, #0x2
    ldr r3, [r0, r4]
    mvn r3, r3
    and r3, r3, #0xFF
    str r3, [r2, r4]

    add r1, r1, #0x1
    cmp r1, #0x4
    bne foo
bar
    b   bar
${'```'}

ARM-notasjon: LDR med =konstant laster konstanten, LDR med klammer leser et ord fra den angitte adressen, og STR lagrer et ord. STRB er bytevarianten av STR. LSL er logisk venstreskift og MVN er bitvis NOT. CMP setter flagg for BNE, som hopper ved ulikhet. B hopper alltid.`,
        },
      ],
      context: String.raw`Figuren over viser minnekartet for et byteadressert datamaskinsystem. I tillegg vises verdiene til de 2 korresponderende sensorene. Hver sensor har altså 8 verdier lagret, som kan leses ut med det riktige offsettet.

Displayet kan programmeres ved å skrive individuelle byte til det minnemappede byteadresserte grafikkminnet, som vist i minnekartet. Hver byte skrevet dukker opp som det tilsvarende heksadesimale symbolet i displayet som har plass til 32 symboler.

Programmet er skrevet i ARM-assembleren brukt i øvingene, og mot tilsvarende arkitektur.

{{figur:11-kode.webp}}`,
      points: 10,
      problems: [
        {
          id: '11.1',
          topic: '2',
          kind: 'svar',
          q: String.raw`Hva er verdien i Display-minnet etter at kodesnutten over har kjørt?`,
          fields: [
            { label: 'Forskyvning 0', answer: '0x000000DE' },
            { label: 'Forskyvning 4', answer: '0x000000AD' },
            { label: 'Forskyvning 8', answer: '0x000000F0' },
            { label: 'Forskyvning 12', answer: '0x0000000D' },
          ],
          explain: String.raw`Koden leser 0x21, 0x52, 0x0F og 0xF2 fra Sensor Array 1. MVN inverterer alle bit, og AND med 0xFF beholder den laveste byten. Ved little-endian ligger DE, AD, F0 og 0D hver på laveste adresse i sitt ord, med tre nullbyte etter hver verdi.

Sensorveiledningen oppgir DEADF0D eller DEADF00D.`,
          outOfScope: 'ARM-assembly. I dagens pensum brukes RISC-V.',
        },
        {
          id: '11.2',
          topic: '2',
          kind: 'forklar',
          q: String.raw`Hva er grunnen til at vi må kjøre instruksjonen LSL?`,
          answer: String.raw`For å gange indeksen med 4 og få riktig byteforskyvning ved lesing av sensorenes 32-bits ord.`,
          explain: String.raw`LSL med 2 gir forskyvningene 0, 4, 8 og 12 for indeksene 0 til 3.`,
          outOfScope: 'ARM-assembly. I dagens pensum brukes RISC-V.',
        },
        {
          id: '11.3',
          topic: '2',
          kind: 'forklar',
          q: String.raw`Ved å observere displayet ser du at programmereren har gjort noe muffens – kun ett av tegnene er synlige. Hva kan problemet være, og hvordan ville du løst det?`,
          answer: String.raw`Sensorveiledningen peker på at STR skriver hele ord, mens displayet forventer de fire verdiene i påfølgende byte. Pakk verdiene i ett ord med skift og OR, eller lagre én byte av gangen med STRB på adresse r2 + r1.`,
          explain: String.raw`Koden bruker r4 = 4 × r1 til både lesing og skriving. Det er riktig for sensorordene, men sprer tegnene i displayminnet. Ved little-endian gir det pakkede ordet 0x0DF0ADDE rekkefølgen DE, AD, F0, 0D på stigende adresser. Den oppgitte displaybeskrivelsen forklarer ikke i seg selv hvorfor nøyaktig ett tegn er synlig.`,
          outOfScope: 'ARM-assembly. I dagens pensum brukes RISC-V.',
        },
      ],
    },
  ],
}

export default exam
