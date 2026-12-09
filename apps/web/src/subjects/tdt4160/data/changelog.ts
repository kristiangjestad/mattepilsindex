export const changeKinds = ['rettet', 'lagt til', 'presisert', 'ny øving'] as const
type ChangeKind = (typeof changeKinds)[number]

export type ChangelogArea = {
  area: string
  link: string
  changes: {
    kind: ChangeKind
    title: string
    detail: string
    source: string
  }[]
}

type Release = {
  date: string
  title: string
  intro: string
  areas: ChangelogArea[]
}

// Nyeste utgivelse først.
export const releases: Release[] = [
  {
    date: '2026-12-09',
    title: 'Faktasjekk mot læreboka',
    intro: 'Vi har faktasjekket alle sju temaene, formelarket, oppgavetypene og drillen mot læreboka til Patterson og Hennessy (RISC-V-utgaven, 2. utgave).',
    areas: [
      {
        "area": "Tema 1 Introduksjon og ytelse",
        "link": "/tdt4160/tema/1",
        "changes": [
          {
            "kind": "presisert",
            "title": "Bokas datamaskintyper og systemprogramvare",
            "detail": "Du finner bokas datamaskinklasser ved siden av inndelingen fra F1. Avsnittet om systemprogramvare forklarer også hva kompilatoren, assembleren og lasteren gjør.",
            "source": "F1 s. 35 og P&H 1.1, 1.3"
          },
          {
            "kind": "lagt til",
            "title": "Utbytte og kostnad per brikke",
            "detail": "Regn ut hvor mange brikker som får plass på en wafer, hvor stor andel som virker og hva én fungerende brikke koster. Formlene dekker modellen som brukes i bokoppgave 1.11.",
            "source": "P&H 1.5 s. 26–28 og oppgave 1.11"
          },
          {
            "kind": "presisert",
            "title": "Brukertid, systemtid og SPEC",
            "detail": "CPU-tiden deles i tid brukt i programmet og tid operativsystemet bruker på vegne av det. Du kan også se hvordan SPECspeed regner ut og oppsummerer forholdstallene for testprogrammene.",
            "source": "P&H 1.6 s. 32 og 1.9 s. 46–48"
          },
          {
            "kind": "presisert",
            "title": "Hva påvirker Iron Law?",
            "detail": "Algoritme, språk og kompilator påvirker både instruksjonstall og CPI, og ISA-en kan i tillegg påvirke klokkefrekvensen. Du ser også hvorfor IPC over 1 gir CPI under 1.",
            "source": "P&H 1.6 s. 39"
          },
          {
            "kind": "rettet",
            "title": "Dynamisk effekt og effektveggen",
            "detail": "Formelen for dynamisk effekt viser faktoren ½ og forklarer hva den effektive kapasitive lasten omfatter. Begrenset spenningsskalering og varme forklarer overgangen til flere kjerner.",
            "source": "P&H 1.7 s. 41–42 og 1.8 s. 43"
          },
          {
            "kind": "presisert",
            "title": "Andel og kjernetall i Amdahls lov",
            "detail": "Andelen av opprinnelig kjøretid som forbedres skrives f, og forbedringsfaktoren skrives s. Ved ideell parallellisering setter du s lik antall kjerner n.",
            "source": "P&H 1.11 s. 51"
          },
          {
            "kind": "lagt til",
            "title": "Fallgruver ved MIPS og effekt",
            "detail": "Et kontrollspørsmål viser hvordan høyere MIPS kan gi lengre kjøretid. Fallgruvene forklarer også hvorfor lav last kan gi betydelig effektforbruk, og hvordan kjøretid påvirker energibruken.",
            "source": "P&H 1.11 s. 51–53"
          }
        ]
      },
      {
        "area": "Tema 2 Instruksjonssett",
        "link": "/tdt4160/tema/2",
        "changes": [
          {
            "kind": "lagt til",
            "title": "Byteadresser, byteorden og lagrede programmer",
            "detail": "Du ser hvordan instruksjoner ligger som tall i minnet, og hvilken byte som ligger på lavest adresse i et flerbytetall med little-endian byteorden.",
            "source": "P&H 2.3 s. 75–76 og 2.5 s. 94"
          },
          {
            "kind": "presisert",
            "title": "De tre designprinsippene i RV32I",
            "detail": "Tre operander i aritmetiske instruksjoner viser regelmessighet. Felles feltplasseringer gjør ulike formater med samme instruksjonslengde enklere å dekode.",
            "source": "P&H 2.2, 2.3 og 2.5"
          },
          {
            "kind": "lagt til",
            "title": "Fortegnsutvidelse og fortegn-tallverdi",
            "detail": "Bitvektene forklarer hvorfor fortegnsutvidelse bevarer heltallsverdien. Et kort eksempel viser hvordan du leser fortegn-tallverdi i bokoppgavene 3.7 og 3.8.",
            "source": "P&H 2.4 og oppgave 3.7–3.8"
          },
          {
            "kind": "presisert",
            "title": "Seks steg i et funksjonskall og reglene for ra",
            "detail": "Du kan følge et kall fra argumenter til retur og se hva en stakkramme brukes til. Eksamenskortet behandler ra som kaller-lagret.",
            "source": "P&H 2.8 s. 104–113, fig. 2.11 og 2.14, og eksamenskortet"
          },
          {
            "kind": "presisert",
            "title": "Minnekartet fra reservert område til stakk",
            "detail": "Minnekartet viser områdene i adresseorden, hvor sp starter og hvor gp peker når det brukes.",
            "source": "P&H 2.8 s. 110–112, fig. 2.13"
          },
          {
            "kind": "presisert",
            "title": "Absolutte og PC-relative lange hopp",
            "detail": "Du kan bruke lui med jalr for et absolutt hopp. Den PC-relative varianten med auipc og jalr brukes av call.",
            "source": "P&H 2.10 og eksamenskortet"
          },
          {
            "kind": "lagt til",
            "title": "Veien fra assembly til kjørbart program",
            "detail": "Du ser hva assembleren legger i objektfilen og hvordan lenkeren retter adressereferanser. Avsnittet forklarer når bibliotekskode kobles til ved statisk og dynamisk lenking.",
            "source": "P&H 2.12"
          }
        ]
      },
      {
        "area": "Tema 3 Enkeltsykelprosessor",
        "link": "/tdt4160/tema/3",
        "changes": [
          {
            "kind": "rettet",
            "title": "Kontrollordet følger boka og formelarket",
            "detail": "Tabellen og kontrollspørsmålet for lw bruker samme signalrekkefølge som læreboka og formelarket.",
            "source": "P&H 4.4, fig. 4.22"
          },
          {
            "kind": "presisert",
            "title": "Grenforskyvning i ImmGen",
            "detail": "Notatene og forklaringen i datastiøvelsen presiserer hvor omregningen fra halvord til byte skjer. Boka gjør skiftet i ImmGen, mens modellen i øvelsen viser en egen skiftblokk slik eldre eksamensfigurer gjør.",
            "source": "P&H 4.4, fig. 4.21 og ordinær 2023 oppgave 5"
          },
          {
            "kind": "lagt til",
            "title": "NOR, slt og overflyt i ALU-en",
            "detail": "Notatene viser hvordan Ainvert og Bnegate gir NOR, hvordan Set og Less brukes til slt, og hvor Overflow kommer fra.",
            "source": "P&H A.5, fig. A.5.9–A.5.12"
          },
          {
            "kind": "lagt til",
            "title": "Maskinvare og fortegn ved heltallsregning",
            "detail": "Gjennomgangen viser hvor multiplikatoren lagres i den forbedrede kretsen, hvordan raske multiplikatorer bruker parallelle addere, og hvordan divisoren plasseres i første divisjonsalgoritme. Den forklarer også fortegn for produkt, kvotient og rest.",
            "source": "P&H 3.3–3.4, fig. 3.5 og 3.7–3.9"
          },
          {
            "kind": "presisert",
            "title": "Eksponentbias og normalisering i flyttallsregning",
            "detail": "Ved multiplikasjon adderes de lagrede eksponentfeltene og bias trekkes fra én gang. Gjennomgangen viser også når addisjon og multiplikasjon sjekker eksponentgrensene og normaliserer på nytt etter avrunding.",
            "source": "P&H 3.5, fig. 3.14 og 3.16"
          },
          {
            "kind": "lagt til",
            "title": "Dobbel presisjon og avrundingsbit",
            "detail": "Notatene gir feltbreddene og verdiformelen for dobbel presisjon, med samme heltallsnotasjon for brøkfeltet F som i enkel presisjon og på formelarket. Guard, round og sticky viser hvordan avrundingen gjenkjenner et eksakt midtpunkt.",
            "source": "P&H 3.5"
          },
          {
            "kind": "lagt til",
            "title": "Fallgruver fra slutten av kapittel 3",
            "detail": "P&H 3.9–3.10 er med i pensumlista. Nye fallgruver viser forskjellen på aritmetisk høyreskift og divisjon av negative oddetall, og hvorfor gruppering har betydning ved flyttallsaddisjon.",
            "source": "P&H 3.9–3.10 og pensumlista i Canvas"
          }
        ]
      },
      {
        "area": "Tema 4 Flersykelprosessor",
        "link": "/tdt4160/tema/4",
        "changes": [
          {
            "kind": "presisert",
            "title": "Arbeid per sykel og skriving til mellomregistre",
            "detail": "Grensen for hva minnet, registerfila og ALU-en gjør per sykel forklarer plasseringen av mellomregistrene. A, B, MDR og ALUOut oppdateres hver sykel i bokas datasti.",
            "source": "P&H 4.5, fig. e4.5.3–e4.5.4"
          },
          {
            "kind": "lagt til",
            "title": "Bokas tilstandsnumre og Moore- og Mealy-maskiner",
            "detail": "Læringsmålet viser til den komplette datastien, og notatene kobler stegene til tilstandsnumrene 0–8. Du får også forskjellen på Moore og Mealy, og hvor mange tilstander et register med n bit kan kode.",
            "source": "P&H 4.5, fig. e4.5.4 og e4.5.12, og A.10"
          },
          {
            "kind": "lagt til",
            "title": "Alternative PC-sykler på kont 2026",
            "detail": "For R-type godtok sensor å regne ut og lagre PC + 4 i sykel 2 eller 4. Notatet forklarer at kontrollsignalene må passe med tidsplanen du bruker.",
            "source": "Kontinuasjonseksamen 2026, oppgave 4.1–4.2"
          },
          {
            "kind": "presisert",
            "title": "Forbudt SR-inngang og synkende flanke på D-vippa",
            "detail": "Begge NOR-utgangene blir 0 når S og R er 1, og tilstanden etter samtidig slipp er ukjent. D-vippeforklaringen viser hvordan master og slave styres for å fange D på synkende flanke.",
            "source": "P&H A.8, fig. A.8.1 og A.8.4"
          },
          {
            "kind": "lagt til",
            "title": "Skriving til registerfila i boka og E2",
            "detail": "Notatene viser hvordan boka kobler Write og dekoderutgangen til klokkeinngangen på registeret. Forelesningens løsning bruker en mux for å velge mellom ny og lagret verdi.",
            "source": "P&H A.8, fig. A.8.9, og E2 Sekvensiell logikk"
          },
          {
            "kind": "lagt til",
            "title": "Klokkeskevhet i periode- og holdkrav",
            "detail": "Formelen for minste klokkeperiode tar høyde for når samme flanke når ulike registre. Notatene viser også hvordan en forsinket flanke ved mottakeren kan bidra til holdbrudd.",
            "source": "P&H A.11, fig. A.11.2"
          }
        ]
      },
      {
        "area": "Tema 5 Samlebåndsprosessorer",
        "link": "/tdt4160/tema/5",
        "changes": [
          {
            "kind": "presisert",
            "title": "Grenstraff i ID, EX og MEM",
            "detail": "Feilprediksjon koster én, to eller tre sykler når riktig PC velges i henholdsvis ID, EX eller MEM. I bokoppgave 4.28.1 bestemmes utfallet i ID og brukes i EX, så straffen er to sykler.",
            "source": "P&H 4.9 s. 326–329, fig. 4.64 og oppg. 4.28.1, k26 oppg. 5"
          },
          {
            "kind": "rettet",
            "title": "Presise unntak og håndtererens inngangsadresse",
            "detail": "SEPC lagrer adressen til instruksjonen som utløste unntaket. Notatene forklarer tømmesignalene og hvordan et felles inngangspunkt med SCAUSE skiller seg fra vektorert håndtering.",
            "source": "P&H 4.10 s. 334–336, fig. 4.67 og oppg. 4.30"
          },
          {
            "kind": "lagt til",
            "title": "VLIW-pakker og statisk flerutstedelse",
            "detail": "Notatene forklarer de to plassene i en pakke, når du må bruke nop, og når et ALU- eller lastresultat kan brukes. Løkkeutrulling gir kompilatoren flere instruksjoner å fylle pakkene med.",
            "source": "P&H 4.11 s. 342–347 og oppg. 4.31"
          },
          {
            "kind": "presisert",
            "title": "Avhengigheter og registeromdøping",
            "detail": "Tabellen kobler ekte dataavhengighet, antiavhengighet og utgangsavhengighet til RAW-, WAR- og WAW-farer. Du får også se hvorfor det enkle femstegs samlebåndet unngår WAR og WAW, og hvordan omdøping håndterer navneavhengigheter ved utføring ut av rekkefølge.",
            "source": "P&H 4.11 s. 348–350 og 4.12 s. 358"
          },
          {
            "kind": "lagt til",
            "title": "Dynamisk planlegging og spekulasjon",
            "detail": "Bokas modell viser hvor instruksjoner venter på operander, og hvordan omordningsbufferen gjør resultater gjeldende i rekkefølge. Spekulasjonsdelen dekker også antakelser om minneadresser og når unntak kan meldes.",
            "source": "P&H 4.11 s. 341–342 og 348–349, fig. 4.73"
          },
          {
            "kind": "lagt til",
            "title": "Samlebåndsvennlig instruksjonssett og ytelse",
            "detail": "Du får se hvilke RISC-V-valg som forenkler datastien, og hvorfor instruksjonssett og teknologi påvirker samlebåndet. Notatene knytter samlebånd til klokkeperiode og flerutstedelse til CPI.",
            "source": "P&H 4.6 s. 287 og 4.15–4.16 s. 365–367"
          },
          {
            "kind": "ny øving",
            "title": "Kontrollspørsmål om VLIW-pakker",
            "detail": "Prøv å plassere en ALU-instruksjon og en lagring som trenger resultatet i en toutstedende VLIW-modell.",
            "source": "P&H 4.11 s. 342–344"
          }
        ]
      },
      {
        "area": "Tema 6 Minnesystemet",
        "link": "/tdt4160/tema/6",
        "changes": [
          {
            "kind": "rettet",
            "title": "Skrivebom ved gjennomskriving",
            "detail": "Ifølge boka er det vanligst å hente blokka ved skrivebom også ved gjennomskriving. En skriving må vente hvis skrivebufferen er full.",
            "source": "P&H 5.3 s. 408–409, forelesning 9"
          },
          {
            "kind": "presisert",
            "title": "Blokkstørrelse og bomrater",
            "detail": "Større blokker kan utnytte romlig lokalitet, men er dyrere å hente og kan øke bomraten hvis få blokker får plass. Du får også skillet mellom lokal og global bomrate og kilden til de tre bomtypene.",
            "source": "P&H 5.3 fig. 5.11, 5.4 og 5.8"
          },
          {
            "kind": "presisert",
            "title": "Hvilken blokk kastes ut med LRU?",
            "detail": "Med LRU kastes blokka som er minst nylig brukt ut. Et kontrollspørsmål sammenligner dette med FIFO, som kaster ut blokka som ble lastet inn først.",
            "source": "P&H 5.4"
          },
          {
            "kind": "lagt til",
            "title": "Aksesstid, pris og DRAM-oppslag",
            "detail": "Tabellen sammenligner størrelsesordener for aksesstid og relativ pris per bit for SRAM, DRAM, flash og disk. Notatene viser også hvordan en DRAM-rad friskes opp og hvordan en kolonne velges.",
            "source": "P&H 5.2 s. 392–393 og A.9 fig. A.9.5–A.9.6"
          },
          {
            "kind": "lagt til",
            "title": "Sidetabeller, sidefeil og prosessisolasjon",
            "detail": "Lær hvorfor virtuelt minne bruker store sider, fri plassering og tilbakeskriving, og hvordan sidetabeller og TLB holder rede på oversettelser. Du får også maskinvarekravene for prosessisolasjon og navnet VMM for hypervisoren.",
            "source": "P&H 5.6–5.7, særlig s. 443–450 og 458–459"
          },
          {
            "kind": "ny øving",
            "title": "Tre oppslag i én minneaksess",
            "detail": "Et kontrollspørsmål lar deg forklare hvilke kombinasjoner av TLB-treff, gyldig sidetabelloppføring og hurtigbuffertreff som kan forekomme.",
            "source": "P&H 5.7 fig. 5.32"
          }
        ]
      },
      {
        "area": "Tema 7 Parallelle datamaskiner",
        "link": "/tdt4160/tema/7",
        "changes": [
          {
            "kind": "lagt til",
            "title": "Tre former for maskinvare-multitråding",
            "detail": "Sammenlikn når finkornet, grovkornet og samtidig multitråding utsteder fra ulike tråder, og hvilke fordeler og ulemper hver variant har.",
            "source": "P&H 6.4 s. 534–537, fig. 6.5"
          },
          {
            "kind": "ny øving",
            "title": "Trådvalg når én tråd stopper",
            "detail": "Et kontrollspørsmål lar deg bruke de tre variantene av maskinvare-multitråding på ulike utstedelsessituasjoner.",
            "source": "P&H 6.4 fig. 6.5"
          },
          {
            "kind": "presisert",
            "title": "Vektor, multimedia-SIMD og GPU",
            "detail": "Se hvordan vektorlengde, baner og minneaksesser skiller løsningene, og hvordan GPU-en bruker warps til å skjule ventetid. Flynn-forklaringen viser hvor både SIMD-svaret fra k25 og bokas MIMD-klassifisering passer.",
            "source": "P&H 6.3 s. 531–532 og 6.6 s. 542–545, k25 oppgave 5.1"
          },
          {
            "kind": "presisert",
            "title": "Delt minne, meldingsutveksling og klynger",
            "detail": "Se hvordan UMA og NUMA kan ha samme adresserom med ulike tilgangstider. Teksten forklarer avveiningene ved å dele data direkte eller sende meldinger mellom selvstendige noder.",
            "source": "P&H 6.5 s. 537–538 og 6.8 s. 552–554"
          },
          {
            "kind": "lagt til",
            "title": "Synkronisering og koherens mellom kjerner",
            "detail": "Lær hvordan lr.w og sc.w kan brukes til atomisk ombytting og låsing, og hva et datakappløp er. Se også hvilke garantier koherens gir, hvordan protokollene finner kopier, og hvorfor falsk deling gir trafikk.",
            "source": "P&H 2.11 s. 128–130 og 5.10 s. 476–479"
          },
          {
            "kind": "presisert",
            "title": "Knepunkt og ytelsestak i roofline",
            "detail": "Knepunktet viser hvor mange operasjoner per byte som kreves for å nå toppytelsen. Lavere tak viser mulige begrensninger i regnearbeidet eller minnetrafikken.",
            "source": "P&H 6.11 s. 564–570"
          },
          {
            "kind": "lagt til",
            "title": "En akselerator for bildefiltrering",
            "detail": "Et bildefilter viser hvordan et domenespesifikt språk, enkle SIMD-baner, smale tallformater og eget lokalt minne passer sammen.",
            "source": "P&H 6.7 s. 549–550"
          },
          {
            "kind": "presisert",
            "title": "Parallell andel og kjernetall i Amdahls lov",
            "detail": "Formlene bruker f for parallell andel av kjøretiden på én kjerne og n for antall kjerner. Ved ideell fordeling er forbedringsfaktoren s lik n.",
            "source": "P&H 6.2"
          },
          {
            "kind": "presisert",
            "title": "Skalering og forgrening i parallell kode",
            "detail": "Svak skalering knyttes til problemstørrelsen og til om datasettet fortsatt får plass i hurtigbufferet. Teksten forklarer også SPMD, reduksjon, strip mining og hvordan forgrening kan redusere nyttig SIMD-ytelse.",
            "source": "P&H 6.2 s. 525, 6.3 s. 527–530 og 6.5 s. 539"
          }
        ]
      },
      {
        "area": "Formelark",
        "link": "/tdt4160/formelark",
        "changes": [
          {
            "kind": "rettet",
            "title": "RV32-skift og kontrollsignaler",
            "detail": "Formelarket viser sju funksjonsbit og fem bit til skiftmengden, med bit 30 satt for srai. Tabellen for enkeltsykel bruker lw og sw og viser også hvordan datastien kan utvides med addi.",
            "source": "P&H 2.6, 2.10 og 4.4, fig. 4.22"
          },
          {
            "kind": "presisert",
            "title": "Grenavvik og 32-bits konstanter",
            "detail": "Se hvilke byteavvik SB og UJ kan kode, når nullbiten settes inn og hvordan bit 11 påvirker kombinasjonen av lui og addi.",
            "source": "P&H 2.10 og 4.3–4.4, fig. 4.9 og 4.18"
          },
          {
            "kind": "presisert",
            "title": "IEEE 754 i enkel og dobbel presisjon",
            "detail": "Formlene bruker F som heltallsverdien i brøkfeltet, slik som i tema 3. De viser hvordan F, den implisitte enerbiten og eksponentfeltet gir verdien for normale tall.",
            "source": "P&H 3.5, fig. 3.13"
          },
          {
            "kind": "presisert",
            "title": "Amdahls lov på formelarket",
            "detail": "Formelarket bruker samme symboler som temaene og oppgavetypene: forbedret andel f, forbedringsfaktor s og antall kjerner n.",
            "source": "P&H 1.11 og 6.2"
          },
          {
            "kind": "lagt til",
            "title": "Lagring til hurtigbuffer og sidetabell",
            "detail": "Regn ut samlet lagring for data, tag og gyldighetsbit per linje, og størrelsen på en flat sidetabell.",
            "source": "P&H 5.3 og 5.7"
          }
        ]
      },
      {
        "area": "Oppgavetyper",
        "link": "/tdt4160",
        "changes": [
          {
            "kind": "presisert",
            "title": "Blokkstørrelse og lagring i hurtigbufferet",
            "detail": "Metoden viser hvordan du går fra ord til byte og hvilke bit som teller når eksamen spør om samlet lagring.",
            "source": "P&H 5.3 s. 403–404"
          },
          {
            "kind": "presisert",
            "title": "Antall runder i den første divisjonsalgoritmen",
            "detail": "Den første divisjonsalgoritmen bruker n + 1 runder, som gir 33 for 32-bits divisjon.",
            "source": "P&H 3.4 s. 201–202"
          },
          {
            "kind": "presisert",
            "title": "GPU i Flynns taksonomi",
            "detail": "Se hvorfor boka beskriver GPU-en som MIMD av SIMD-prosessorer, og hvorfor k25-fasiten også gir uttelling for en faglig begrunnet klassifisering.",
            "source": "P&H 6.6 s. 544 og k25 5.1"
          },
          {
            "kind": "presisert",
            "title": "Flerutstedelse og registre ved unntak",
            "detail": "Metoden skiller dynamisk superskalar fra statisk flerutstedelse som VLIW, og forklarer hva SEPC og SCAUSE lagrer.",
            "source": "P&H 4.10–4.11"
          },
          {
            "kind": "lagt til",
            "title": "Fra høynivåkode til RISC-V-assembly",
            "detail": "Øv på å velge registre, beregne adressen til et tabellelement og oversette løkkas test og hopp.",
            "source": "P&H 2.3 og 2.7"
          },
          {
            "kind": "lagt til",
            "title": "Klokkeperiode og kjøretid med samlebånd",
            "detail": "Sammenlign klokkeperiodene, tell syklene til siste instruksjon er ferdig og regn ut ytelsesfaktoren.",
            "source": "P&H 4.6 og k22 1.5"
          },
          {
            "kind": "lagt til",
            "title": "CPU-tid og CPI med minnestopp",
            "detail": "Ytelsesmetoden viser hvordan bomrate og bomstraff gir stoppsykler som påvirker kjøretid og effektiv CPI. Amdahl-steget bruker samme symboler som temaene og formelarket.",
            "source": "P&H 5.4 s. 413–414 og k22 9.1"
          }
        ]
      },
      {
        "area": "Drill",
        "link": "/tdt4160/ov",
        "changes": [
          {
            "kind": "rettet",
            "title": "Immediate-felt i S, SB og UJ",
            "detail": "Kodeøvelsen ber om konstantbitene slik de ligger i instruksjonsordet. Forklaringen viser plasseringen av bitene, og oppgaveteksten presiserer at gren- og hoppavvik i assembly er i byte.",
            "source": "P&H 4.4, fig. 4.16 og 4.18"
          },
          {
            "kind": "presisert",
            "title": "Lokale rater og latens i AMAT",
            "detail": "Oppgaven sier uttrykkelig at raten for nivå 2 gjelder aksessene som når dit, og at latens legges til på hvert nivå som sjekkes.",
            "source": "P&H 5.4"
          },
          {
            "kind": "ny øving",
            "title": "CPU-tid og Amdahls lov",
            "detail": "Regn ut CPU-tiden fra instruksjoner, CPI og frekvens, eller finn ytelsesfaktoren når bare en del av programmet blir raskere.",
            "source": "P&H 1.6 og 1.11"
          },
          {
            "kind": "ny øving",
            "title": "Fortegnsutvidelse og overflyt",
            "detail": "Tallsystemdrillen lar deg utvide bitmønstre med fortegn og avgjøre om en sum får plass i toerkomplement med gitt bredde.",
            "source": "P&H 2.4 og 3.2"
          },
          {
            "kind": "ny øving",
            "title": "Treff og bom i hurtigbufferet",
            "detail": "Spor lesinger i et tomt direktetilordnet eller toveis hurtigbuffer. Ved LRU i et fullt sett kastes blokka som er minst nylig brukt ut.",
            "source": "P&H 5.3–5.4"
          }
        ]
      }
    ],
  },
]
