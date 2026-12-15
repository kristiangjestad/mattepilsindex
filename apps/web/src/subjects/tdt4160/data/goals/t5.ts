import type { Goal } from './types'

export const goalsT5: Goal[] = [
  {
    id: 'T5.1',
    title: 'Samlebåndsprosessor med 5 steg',
    topic: '5',
    chapters: '4.6–4.9',
    book: ['4.16', '4.17', '4.18', '4.22', '4.23', '4.24', '4.25', '4.27', '4.28.1', '4.28.2'],
    slides: ['f7:7-38', 'f8:3-38', 'f13:39-48'],
    exam: ['k26:5', 'd25:6', 'k25:3', 'd24:4', 'k24:3', 'd23:4', 'k23:4', 'd22:10', 'k22:10'],
    points: [
      {
        id: 'sammenligning',
        text: 'Beskrive fordeler og ulemper ved samlebåndsprosessoren sammenlignet med flersykel- og enkeltsykelprosessoren.',
        answer: String.raw`Samlebånd jobber på opptil fem instruksjoner samtidig (instruksjonsnivåparallellitet). Ideelt CPI ≈ 1 som enkeltsykel, men med kort klokkeperiode som flersykel. Kostnad: samlebåndsregistre, farer som må håndteres (videresending, stans, prediksjon) og mer kompleks kontroll. Gjennomstrømning øker, latensen for én instruksjon gjør det ikke.`,
        said: String.raw`Klesvask-analogien (F7 foil 11) og tabellen CPI / sykeltid / areal / kompleksitet (F7 foil 12, igjen i F13 foil 34).`,
        slides: ['f7:10-13', 'f13:34'],
      },
      {
        id: 'oppstart-balanse',
        text: 'Forklare hvordan oppstartskostnad og balanse mellom stegene påvirker ytelse.',
        answer: String.raw`Det tar n − 1 sykler å fylle et n-stegs samlebånd: N instruksjoner tar N + n − 1 sykler. Klokkeperioden bestemmes av det tregeste steget (+ registeroverhead), så ubalanserte steg kaster bort tid i de raske stegene. Ideell speedup = antall steg, bare med like lange steg og mange instruksjoner.`,
        said: String.raw`Quizen hans: 96 instruksjoner i 5-stegs samlebånd gir 96 + 4 = 100 sykler (F7 foil 15–16).`,
        slides: ['f7:14-17'],
      },
      {
        id: 'farer',
        text: 'Beskrive forskjellen mellom avhengigheter og farer og gjengi de tre hovedgruppene av farer.',
        answer: String.raw`En **avhengighet** er en egenskap ved programmet (en instruksjon trenger resultatet til en annen). En **fare** oppstår når samlebåndet ville gitt feil resultat eller ikke kan fortsette på grunn av avhengigheten. **Strukturfare**: to instruksjoner trenger samme enhet. **Datafare**: en operand er ikke ferdig. **Kontrollfare**: neste PC er ikke kjent (forgrening).`,
        said: String.raw`Han kjørte programmet addi t1 / addi t2 / add s0, t1, t2 i Ripes uten fareteknikk og viste at det ga feil svar (F7 foil 18, 27).`,
        slides: ['f7:18', 'f7:27'],
      },
      {
        id: 'strategier',
        text: 'Kjenne til de fire overordnede strategiene for å håndtere farer (unngåelse, videresending, stans og prediksjon).',
        answer: String.raw`**Unngå** ressurskonflikter (egne instruksjons- og dataminner, skriv registerfil i første halvdel og les i andre). **Videresend** resultatet fra EX/MEM eller MEM/WB direkte til ALU. **Stans** (boble) når verdien ikke finnes ennå. **Prediker** forgreninger og fjern instruksjonene hvis det var feil.`,
        slides: ['f7:19-23', 'f8:4'],
      },
      {
        id: 'figur-443',
        text: 'Forklare den grunnleggende mikroarkitekturen til 5-stegs samlebåndet (gjengi og forklare figur 4.43).',
        answer: String.raw`Enkeltsykel-datastien delt i IF, ID, EX, MEM og WB med samlebåndsregistrene IF/ID, ID/EX, EX/MEM og MEM/WB. Alt en instruksjon trenger senere, følger med i registrene, også rd. Registerfila skrives i første halvdel av sykelen og leses i andre.`,
        said: String.raw`«Forskjellen er samlebåndsregistrene, vi har de samme enhetene» (F7 foil 29). Tilbakekoblingene (PC-mux og tilbakeskriving) er det som lager kontroll- og datafarer (foil 26).`,
        slides: ['f7:26-29'],
      },
      {
        id: 'kontroll',
        text: 'Forklare hvordan kontroll implementeres i 5-stegs samlebåndet.',
        answer: String.raw`Samme kontrollenhet som i enkeltsykel, plassert i ID. Kontrollordet følger instruksjonen gjennom samlebåndsregistrene og deles i EX-signaler (ALUSrc, ALUOp), MEM-signaler (Branch, MemRead, MemWrite) og WB-signaler (RegWrite, MemtoReg), som brukes opp etter hvert.`,
        said: String.raw`Eksempelet hans følger kontrollsignalene for R-type, lw og beq gjennom stegene (F7 foil 30–36), og F13 foil 37 setter add i enkeltsykel og samlebånd ved siden av hverandre.`,
        slides: ['f7:28', 'f7:30-36', 'f13:37'],
        exam: ['k25:3', 'd24:4'],
      },
      {
        id: 'videresending-stans',
        text: 'Forklare hvordan videresending og stans håndterer datafarer og analysere hvordan de påvirker ytelsen.',
        answer: String.raw`Videresendingsenheten sammenligner rs1/rs2 i ID/EX med rd i EX/MEM og MEM/WB (RegWrite = 1, rd ≠ x0) og styrer ALU-muxene. EX/MEM har prioritet (nyeste verdi). **Les-bruk-fare**: en lw som etterfølges av en instruksjon som bruker verdien, kan ikke videresendes «tilbake i tid». Faredeteksjonen i ID ser MemRead i ID/EX og rd = rs i IF/ID, nuller kontrollsignalene (boble) og holder PC og IF/ID. Koster én sykel. Uten videresending: opptil to stanssykler per avhengighet.`,
        said: String.raw`Les-bruk var ønsket i ønskereprisen (G6, F13 foil 39–48), med stans-eksempelet lw x3, 0(x1) / add x4, x3, x2 sykel for sykel. Tell sykler og tegn samlebåndsdiagram: samlebåndsoppgaven har kommet i alle sett med dagens pensum.`,
        slides: ['f8:7-25', 'f13:40-48'],
        exam: ['k26:5', 'd25:6', 'k25:3', 'd24:4'],
      },
      {
        id: 'kontrollfarer',
        text: 'Forklare hvordan kontrollfarer håndteres med stans og prediksjon og analysere hvordan strategiene påvirker ytelsen.',
        answer: String.raw`Stans til forgreningen er avgjort: koster sykler på hver forgrening. Prediker «ikke tatt» og hent videre: ved feil fjernes (flush) instruksjonene som er hentet. Flytt sammenligningen og måladdereren til ID, så straffen blir én sykel. Dynamisk prediksjon (1- eller 2-bits teller per forgrening) treffer bedre i løkker. Straff per instruksjon = andel forgreninger · feilrate · straff.`,
        said: String.raw`Han brukte Menti om forgrening og ytelse (F8 foil 29) og viste fjerning av instruksjoner steg for steg (foil 32–37).`,
        slides: ['f8:28-38'],
        exam: ['d25:6'],
      },
    ],
  },
  {
    id: 'T5.2',
    title: 'Unntak og avbrudd',
    topic: '5',
    chapters: '4.10–4.11',
    book: ['4.30'],
    slides: ['f8:39-44', 'f13:49-52', 'f13:57'],
    exam: ['d22:10'],
    points: [
      {
        id: 'begreper',
        text: 'Forklare begrepene unntak og avbrudd, inkludert presise unntak.',
        answer: String.raw`**Unntak** (exception) kommer fra prosessoren selv: ukjent instruksjon, overflyt, sidefeil, systemkall. **Avbrudd** (interrupt) kommer utenfra, fra I/O. **Presist unntak**: tilstanden er som om alle instruksjoner før har fullført og ingen etter har startet, så programmet kan startes igjen der unntaket skjedde.`,
        said: String.raw`«Høres det kjent ut? Det er veldig likt et vanlig funksjonskall», men applikasjonen er ikke involvert: prosessoren og OS samarbeider (F13 foil 50). Presise unntak er det som gjør virtuelt minne mulig.`,
        slides: ['f8:41-43', 'f13:50-51'],
      },
      {
        id: 'implementere',
        text: 'Beskrive hvordan presise unntak kan implementeres i 5-stegs samlebåndet.',
        answer: String.raw`1. Lagre adressen til instruksjonen i SEPC.
2. Lagre årsaken i SCAUSE (eller hopp til en vektorisert adresse per årsak).
3. Fjern (flush) instruksjonen og alle etter den: nuller kontrollsignalene i IF, ID og EX.
4. Hopp til OS-ets håndterer på en fast adresse (ny inngang på PC-muxen).

Ekstra maskinvare: SEPC- og SCAUSE-registre, en ekstra PC-kilde og flush-signaler.`,
        said: String.raw`Ønskereprise G6: «Hvilken ekstra maskinvare som trengs til unntaksbehandling, og hva de gjør» (F13 foil 49–52).`,
        slides: ['f8:44', 'f13:52'],
      },
      {
        id: 'ooo',
        text: 'Kjenne til prinsippene bak presise unntak i prosessorer som utfører instruksjoner ut av rekkefølge.',
        answer: String.raw`Instruksjonene utføres ut av rekkefølge, men **reorder bufferen** (ROB) fullfører (committer) dem i programrekkefølge. Et unntak tas først når instruksjonen er eldst i ROB, og alt yngre forkastes. Registeromdøping holder de spekulative verdiene unna den synlige tilstanden.`,
        said: String.raw`«ROB og register renaming samarbeider om å implementere presise unntak» (F13 foil 57).`,
        slides: ['f9:33', 'f13:56-57'],
      },
    ],
  },
  {
    id: 'T5.3',
    title: 'Prosessorer med høyere ytelse',
    topic: '5',
    chapters: '4.11',
    book: ['4.31'],
    slides: ['f9:4-33', 'f13:53-57'],
    exam: ['d25:8'],
    points: [
      {
        id: 'tid-rom',
        text: 'Beskrive hvordan en prosessor utnytter parallellitet i tid og i rom.',
        answer: String.raw`**I tid**: samlebånd, flere instruksjoner i ulike steg (dypere samlebånd = mer parallellitet, lite ekstra maskinvare). **I rom**: superskalar / multiple issue, flere instruksjoner i samme steg samtidig, med dupliserte enheter.`,
        slides: ['f9:8-9'],
      },
      {
        id: 'raw-waw-war',
        text: 'Gjenkjenne og beskrive RAW-, WAW- og WAR-farer og avhengighetene som skaper dem.',
        answer: String.raw`**RAW** (sann avhengighet): leser det en tidligere skriver. **WAW** (utavhengighet): to skriver samme register, den senere må vinne. **WAR** (antiavhengighet): skriver et register en tidligere ennå ikke har lest. WAW og WAR er navneavhengigheter: de finnes bare fordi registrene er få, og blir farer først når instruksjoner kan fullføre ut av rekkefølge (f.eks. mul 3 sykler, sub 1 sykel).`,
        said: String.raw`Ønsket i ønskereprisen (G7): «Beskrivelse og sammenligning av RAW, WAW, WAR» (F13 foil 53–55), med mul/sub-eksempelet for WAW.`,
        slides: ['f9:10-11', 'f13:54-55'],
        exam: ['d25:8'],
      },
      {
        id: 'renaming',
        text: 'Forstå hvordan registeromdøping («register renaming») fjerner WAW- og WAR-farer.',
        answer: String.raw`Hver skriving får et nytt fysisk register (fra et større sett enn de 32 arkitektoniske), og senere lesinger peker til riktig versjon. Da forsvinner navnekonfliktene, og bare RAW gjenstår.`,
        said: String.raw`Merket TDT4255 på foilen: prinsippet holder, detaljene er senere emner.`,
        slides: ['f9:12-13'],
      },
      {
        id: 'statisk',
        text: 'Kjenne til fordeler og ulemper med «static multi-issue»-prosessorer.',
        answer: String.raw`Kompilatoren pakker uavhengige instruksjoner i en instruksjonspakke (VLIW) som utføres samtidig. Fordel: enkel og energieffektiv maskinvare. Ulemper: kompilatoren må finne parallelliteten uten å kjenne kjøretidsverdier (cache-bom, forgreninger), tomme plasser (nop) gir større kode, og koden er bundet til én maskinvaregenerasjon.`,
        slides: ['f9:14-15'],
      },
      {
        id: 'dynamisk',
        text: 'Kjenne til prinsippene bak prosessorer som utfører instruksjoner ut av rekkefølge («dynamic multi-issue»).',
        answer: String.raw`IF → ID → Rename → Dispatch til issue-buffere per funksjonell enhet → en instruksjon utføres så snart operandene er klare (dynamic issue) → resultatene går i ROB → commit i rekkefølge. Skjuler latens (cache-bom, lange operasjoner) ved å kjøre uavhengige instruksjoner forbi.`,
        said: String.raw`Han gikk gjennom et eksempel sykel for sykel (F9 foil 22–32) og tegnet strukturen igjen i F13 foil 56.`,
        slides: ['f9:19-32', 'f13:56'],
      },
      {
        id: 'spekulasjon',
        text: 'Forklare begrepet «speculation».',
        answer: String.raw`Prosessoren utfører instruksjoner før den vet om de skal utføres (etter en predikert forgrening, eller før tidligere instruksjoner vet om de får unntak). Var gjetningen feil, forkastes resultatene. Krever at instruksjoner kan fjernes helt fram til commit.`,
        slides: ['f9:33'],
      },
    ],
  },
]
