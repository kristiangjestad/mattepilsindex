import type { Topic } from '../types'

const topic: Topic = {
  id: '7',
  title: 'Parallelle datamaskiner',
  short: 'Parallelle datamaskiner bruker flere utføringsenheter for å øke ytelsen innenfor grensene som settes av avhengigheter og dataflytting.',
  goals: [
    {
      id: 'T7.1',
      title: 'Ytelse og Flynns taksonomi',
      items: [
        'Forklare hvorfor uavhengige jobber er lettere å parallellisere enn ett program, og bruke Amdahls lov og sterk og svak skalering.',
        'Klassifisere maskiner etter instruksjons- og datastrømmer og gi eksempler på SISD, SIMD og MIMD.',
        'Bruke operasjonsintensitet og roofline til å finne ytelsesgrensen på en gitt maskin.',
      ],
    },
    {
      id: 'T7.2',
      title: 'Multiprosessorer',
      items: [
        'Beskrive organiseringen av flerkjerneprosessorer og av multiprosessorer med delt eller distribuert minne.',
        'Skille finkornet, grovkornet og samtidig maskinvare-multitråding og forklare når de skjuler ventetid.',
        'Forklare behovet for synkronisering, hurtigbufferkoherens og minnekonsistens og skissere løsningene.',
      ],
    },
    {
      id: 'T7.3',
      title: 'Akseleratorer',
      items: [
        'Forklare hvordan GPU-er organiseres og programmeres, og sammenlikne dem med vektorprosessorer og SIMD-instruksjoner.',
        'Forklare hvorfor heterogene systemer kombinerer CPU, GPU og domenespesifikke akseleratorer, og hvor effektivitetsgevinsten kommer fra.',
      ],
    },
  ],
  notes: String.raw`
## Flynns taksonomi

Klassifiser på to akser. Tell uavhengige instruksjonsstrømmer, og se om de opererer på én eller flere datastrømmer. Oppgi hvilket nivå du klassifiserer. Én instruksjonsstrøm kan fortsatt ha flere instruksjoner i et samlebånd.

| Klasse | Instruksjonsstrømmer | Datastrømmer | Eksempel eller tolkning |
|---|---|---|---|
| SISD | Én | Én | En skalar kjerne som kjører én instruksjonsstrøm. |
| SIMD | Én | Flere | En vektoraddisjon som summerer flere uavhengige elementpar. |
| MISD | Flere | Én | Flere ulike instruksjonsstrømmer behandler samme datastrøm. Klassen er uvanlig. |
| MIMD | Flere | Flere | Flere kjerner kjører uavhengige tråder på egne data. |

SIMD fordeler kostnaden ved instruksjonshenting og dekoding på flere dataelementer. Ved en forgrening kan hver vei kjøres etter tur med de andre banene maskert. Hvis $n$ veier har like mye instruksjonsarbeid og alle må kjøres, blir den nyttige ytelsen omtrent $1/n$ av toppen. Et system kan bestå av MIMD-kjerner med SIMD-enheter inni hver kjerne.

Med **SPMD** (single program, multiple data) kjører flere tråder samme program på hver sin del av dataene og kan følge ulike grener. En **reduksjon** (reduction) kombinerer delresultater til én verdi, for eksempel ved å summere delsummer i et tre. Ved **strip mining** deles en løkke i bolker som passer vektorlengden, med en kortere vektor for en eventuell rest.

## Maskinvare-multitråding

Med maskinvare-multitråding (hardware multithreading) deler flere tråder utføringsenhetene i én kjerne. Hver tråd har egen PC og egne registre.

- **Finkornet** (fine-grained) veksler mellom klare tråder fra syklus til syklus og kan skjule både korte og lange stopp. En tråd som kjører uten stopp, får færre utstedelsessykluser.
- **Grovkornet** (coarse-grained) bytter først ved lange stopp, for eksempel ved bom på siste hurtigbuffernivå. En tråd som har arbeid klart, får fortsette, mens gjenoppfylling av samlebåndet ved bytte gjør korte stopp lite lønnsomme å skjule.
- **Samtidig multitråding** (simultaneous multithreading, SMT) kan utstede instruksjoner fra flere tråder i samme syklus. Det kan fylle ellers ledige utstedelsesplasser, men trådene kan konkurrere om de samme utføringsenhetene og hurtigbufferet.

## Amdahls lov og skalering

Uavhengige jobber kan fordeles direkte på tilgjengelige kjerner. Inne i ett program må parallelt arbeid utnyttes uten å bryte dataavhengigheter. Tråder kan måtte utveksle data, synkronisere eller vente på at den tregeste blir ferdig. Avhengigheter, ujevn arbeidsfordeling og kommunikasjonskostnad kan derfor begrense gevinsten.

Ved **sterk skalering** holdes problemet fast. La $f$ være andelen av kjøretiden på én kjerne som kan parallelliseres. I Amdahls lov er forbedringsfaktoren $s=n$ for den delen ved ideell fordeling på $n$ kjerner. Ny tid relativt til én kjerne blir $(1-f)+f/n$. Speedup er den inverse. Med 10 % seriell tid og seks kjerner får vi $0{,}10+0{,}90/6=0{,}25$ av opprinnelig tid, altså $4\times$ speedup. Selv med uendelig mange kjerner er grensen $10\times$ i modellen. Modellen antar perfekt fordeling av den parallelle delen uten ekstra kostnad.

Ved **svak skalering** vokser problemstørrelsen proporsjonalt med antall kjerner. Sammenlikn for eksempel én kjerne med én del av et rutenett og åtte kjerner med åtte like store deler. Ideelt holder kjøretiden seg lik. Den kan øke med mer kommunikasjon eller hvis det større datasettet slutter å få plass i den delte hurtigbufferen. Oppgi problemstørrelse sammen med antall kjerner.

## Delt minne, distribuert minne og synkronisering

I en flerkjerneprosessor har kjernene ofte egne små hurtigbuffere for raske lokale oppslag og et større delt siste nivå som kan fordele kapasitet mellom kjernene. Med **delt minne** kommuniserer tråder via laster og lagringer i et felles adresserom. Ved **UMA** (uniform memory access) har kjernene omtrent lik tilgangstid til hovedminnet. Ved **NUMA** (nonuniform memory access) deler kjernene fortsatt adresserom, men nært minne er raskere enn fjernt minne. NUMA kan skaleres til større systemer, og plasseringen av data og tråder påvirker ytelsen.

I delt minne er det lett å dele datastrukturer, og minneforbindelsen har ofte lav latens. Det krever synkronisering og kan gi skjult koherenstrafikk. **Distribuert minne** betyr her private adresserom og eksplisitt meldingsutveksling (message passing). Det gjør trafikken synlig, men programmet må fordele data og angi meldingene. En **klynge** (cluster) med selvstendige noder er lett å utvide, og feil kan isoleres til en node. Nodene har gjerne delt minne internt og svakere kommunikasjonsytelse over nettverket mellom nodene.

- **Synkronisering** styrer når tråder får gå videre. Tilganger fra ulike tråder til samme adresse uten innbyrdes ordning, med minst én skriving, gir et datakappløp (data race). To tråder kan dermed lese samme tellerverdi og miste én oppdatering. En atomisk økning eller en lås beskytter oppdateringen. I en spinnlås (spinlock) prøver tråden på nytt til den får låsen. Ved en barriere (barrier) venter trådene til alle har nådd samme punkt.
- **Atomisk ombytting** (atomic exchange) lagrer en ny verdi og gir tilbake den gamle i én udelelig operasjon, for eksempel ved låsing. I RISC-V kan du bruke lr.w (load-reserved) for å lese og reservere, og sc.w (store-conditional) for å prøve å skrive. Hvis en annen kjerne har skrevet til adressen i mellomtiden, feiler sc.w uten å lagre. Resultat 0 betyr suksess, og en annen verdi betyr at du må prøve på nytt.
- **Hurtigbufferkoherens** gjelder én adresse. En prosessor leser sin egen skriving hvis ingen annen skriving kommer imellom. Andres skriving blir etter hvert synlig, og alle prosessorer ser skrivingene til adressen i samme rekkefølge. Ved ugyldiggjøring får skriveren enerett til å skrive blokka, og andre kopier kastes.
- Med **snooping** lytter alle hurtigbuffere til utsendte forespørsler. En **katalogbasert protokoll** (directory-based protocol) holder oversikt over kopiene per blokk og kan sende meldingene bare til dem som trenger det. **Falsk deling** (false sharing) oppstår når kjerner bruker ulike ord i samme blokk og skriving fra én kjerne ugyldiggjør andres kopier. Å legge ordene i hver sin blokk kan fjerne denne trafikken.
- **Minnekonsistens** angir hvilke synlige rekkefølger som er tillatt på tvers av adresser. En produsent som skriver data og setter et klarflagg, må bruke synkronisering som sørger for at en konsument som ser flagget, også kan se dataene. Rekkefølge kan sikres på de aktuelle stedene med minnebarrierer eller synkroniseringsprimitiver med passende ordningsgarantier.

## Roofline og operasjonsintensitet

**Operasjonsintensitet** (arithmetic intensity) er antall operasjoner per byte overført over minnegrensen du analyserer. I en DRAM-roofline teller du trafikken til og fra DRAM. Gjenbruk fra hurtigbuffer kan derfor gi høyere intensitet uten å øke regnearbeidet. Bruk samme definisjon av en operasjon i intensiteten og maskinens maksimale ytelse, for eksempel FLOP når toppytelsen er i FLOP/s.

Multipliser minnebåndbredde med intensitet for å finne hvor mye beregning minnet kan forsyne per sekund. **Roofline** gir den laveste av denne verdien og regneenhetenes toppytelse. Skjæringspunktet (ridge point) er toppytelse delt på båndbredde. Jo lenger til høyre kneet ligger, desto mer regnearbeid trengs per byte for å nå toppytelsen. Med $960$ GFLOP/s og $120$ GB/s ligger kneet ved $8$ FLOP/B. Ved $3$ FLOP/B er programmet minnebundet med tak $360$ GFLOP/s. Ved $10$ FLOP/B er taket $960$ GFLOP/s og programmet er beregningsbundet i modellen.

Lavere tak (ceilings) kan vise hva som holder ytelsen under taklinja. På regnesiden kan en ubalansert blanding av flyttallsoperasjoner, lite instruksjonsnivåparallellitet (ILP) eller lite bruk av SIMD senke taket. På minnesiden kan forhåndshenting (prefetching) holde flere forespørsler i gang. Minneaffinitet (memory affinity) øker andelen lokale aksesser ved å plassere tråder nær dataene de bruker.

## GPU og domenespesifikke akseleratorer

En **heterogen datamaskin** kombinerer prosesseringselementer med ulike egenskaper. CPU-en håndterer generell kontrollflyt og oppgaver med begrenset parallellitet. En GPU prioriterer gjennomstrømning. Verten starter en kjernefunksjon (kernel) over et rutenett (grid) av trådblokker (thread blocks). Programmereren skriver kode for én logisk tråd, og trådindeksen velger gjerne dataelementet. Maskinvaren kjører gruppene innen en trådblokk som **tråder av SIMD-instruksjoner** (warps), der én instruksjon utstedes til de aktive banene. Modellen kalles også SIMT (single instruction, multiple threads).

| Type | Hvor mye arbeid én instruksjon gjør | Hvordan data behandles |
|---|---|---|
| Multimedia-SIMD | Fast bredde gitt av instruksjonen. | Pakker flere elementer i ett register. |
| Vektor | Et register angir vektorlengden. Samme binærkode kan tilpasse seg en annen maksimal lengde. | Parallelle vektorbaner (lanes) behandler elementene. Minneaksesser kan være sammenhengende, med fast steg (stride) eller indeksert lesing og skriving (gather/scatter). |
| GPU | Aktive tråder i én warp får samme instruksjon. | Banene behandler hver sin tråds data, også ved indekserte aksesser. GPU-en skjuler ventetid primært ved å kjøre andre klare warps mens data hentes. Store hurtigbuffere er mindre sentrale for dette. |

Boka klassifiserer hele GPU-en som MIMD fordi de multitrådede SIMD-prosessorene kan kjøre uavhengige instruksjonsstrømmer. I k25 oppgave 5.1 gir fasiten SIMD som eksempelsvar fordi hver slik strøm jobber på flere datastrømmer. Fasiten gir også uttelling for andre godt begrunnede svar.

En **domenespesifikk akselerator** (domain-specific accelerator, DSA) kan for eksempel være bygd for bildefiltrering. Programmereren beskriver filteret i et domenespesifikt språk (domain-specific language, DSL). Når alle pikslene behandles likt, holder det med én instruksjonsstrøm over mange enkle SIMD-baner. Smale heltall gir plass til flere regneenheter hvis filteret tåler det. Kompilatoren kan gjenbruke pikselrader ved å legge dem i eget lokalt minne i stedet for en hurtigbuffer. Se P&H 6.7.

Øv på k25 oppgave 5 om Flynn, flerkjerneutfordringer og akseleratorer, og d25 oppgave 8.2 om SIMD og forgrening.
`,
  formulas: [
    { name: 'Speedup og parallell effektivitet', tex: String.raw`S_n=\frac{T_1}{T_n},\qquad E_n=\frac{S_n}{n}` },
    { name: 'Amdahl med forbedret andel f og forbedringsfaktor s', tex: String.raw`S=\frac{1}{(1-f)+f/s}` },
    { name: 'Amdahl med parallell andel f og n kjerner', tex: String.raw`S_n=\frac{1}{(1-f)+f/n},\qquad S_{\infty}=\frac{1}{1-f}\quad(f<1)` },
    { name: 'Operasjonsintensitet', tex: String.raw`I=\frac{N_{\mathrm{operasjoner}}}{N_{\mathrm{byte}}}` },
    { name: 'Roofline og knepunkt', tex: String.raw`P\le\min(P_{\mathrm{topp}},B\,I),\qquad I_{\mathrm{kne}}=\frac{P_{\mathrm{topp}}}{B}` },
  ],
  pitfalls: [
    'Tell instruksjons- og datastrømmer og begrunn nivået du klassifiserer. En GPU-gruppe har typisk én instruksjonsstrøm for flere datastrømmer (k25 5.1).',
    'Oppgi både forskjell, gevinst og utfordring når det spørres om SIMD. Forklar hvordan divergens fører til maskering (d25 8.2).',
    'Knytt en konkret flerkjerneutfordring til riktig mekanisme. Atomisk låsing, koherens og konsistens løser ulike problemer (k25 5.2).',
    'Forklar hvordan hver valgt DSA-strategi sparer for eksempel areal, energi eller minnetrafikk (k25 5.4).',
    'Bruk parallell andel av kjøretiden på én kjerne som f i Amdahls lov. I roofline må operasjoner og overførte byte gjelde det samme arbeidet.',
  ],
  questions: [
    { id: 'flynn', q: String.raw`Klassifiser én skalar instruksjonsstrøm, én vektoraddisjon over flere elementer og fire uavhengige CPU-tråder etter Flynn. Hva betyr MISD?`, a: String.raw`Henholdsvis SISD, SIMD og MIMD. MISD betyr flere instruksjonsstrømmer på én datastrøm.` },
    { id: 'simd-maske', q: String.raw`I åtte SIMD-baner går tre elementer til den ene grenen av en if og fem til den andre. Hvordan gir maskering riktig resultat, og hvor stor andel av toppytelsen får du i grenene hvis de er like lange?`, a: String.raw`Første vei kjøres med tre aktive baner, andre vei med de fem andre aktive. De maskerte banene oppdateres ikke i den aktuelle omgangen. For to like lange veier brukes $3+5=8$ av $2\cdot8=16$ mulige baneplasser, altså $1/2$ av toppen.` },
    { id: 'amdahl', q: String.raw`En oppgave tar 80 s på én kjerne. 20 % av tiden er seriell, og resten fordeles perfekt på åtte kjerner. Finn ny tid og speedup.`, a: String.raw`$80\cdot0{,}20+80\cdot0{,}80/8=16+8=24$ s. Speedup er $80/24=10/3\approx3{,}33$.` },
    { id: 'amdahl-grense', q: String.raw`Hva er ideell maksimal speedup hvis 4 % av tiden på én kjerne er seriell og resten kan parallelliseres?`, a: String.raw`$1/0{,}04=25$ når antall kjerner går mot uendelig.` },
    { id: 'skalering', q: String.raw`Du øker fra 4 til 16 kjerner. Hvilken problemstørrelse velger du for sterk og svak skalering?`, a: String.raw`Sterk skalering beholder problemstørrelsen. Svak skalering firedobler problemstørrelsen, slik at hver kjerne får en like stor del av problemet som før. Det totale datasettet kan da bli for stort for den delte hurtigbufferen.` },
    { id: 'minnemodell', q: String.raw`Hvordan utveksler tråder i delt minne data, og hvordan gjør prosesser på separate noder med distribuert minne det?`, a: String.raw`Tråder i delt minne bruker laster og lagringer til felles data med synkronisering. Nodene sender meldinger over nettverket mellom lokale minner.` },
    { id: 'teller', q: String.raw`To kjerner leser samme tellerverdi og skriver hver sin beregnede verdi én større. Hvorfor kan én økning gå tapt selv om hurtigbufferne er koherente?`, a: String.raw`De to lesingene kan skje før noen av skrivingene. Koherens gjør ikke les–endre–skriv atomisk. En atomisk økning eller en lås løser det.` },
    { id: 'koherens', q: String.raw`To kjerner har kopiert samme minneblokk. Hva gjør en ugyldiggjørende koherensprotokoll når én kjerne skal skrive til blokka?`, a: String.raw`Den gir skriveren eksklusiv skriverett og ugyldiggjør den andre kopien. Ved neste lesing må den andre kjernen hente en gyldig kopi.` },
    { id: 'konsistens', q: String.raw`En produsent skriver data til én adresse og setter et klarflagg på en annen. Hvilket problem løses ved å ordne disse tilgangene med synkronisering?`, a: String.raw`Minnekonsistens på tvers av adresser. En konsument som observerer flagget via riktig synkronisering, må også kunne observere de foregående dataskrivingene.` },
    { id: 'intensitet', q: String.raw`En kjernefunksjon utfører 36 millioner FLOP og overfører 6 millioner byte mellom DRAM og prosessor. Hva er intensiteten?`, a: String.raw`$36/6=6$ FLOP/B.` },
    { id: 'roofline', q: String.raw`Maskinen gir maksimalt 1,8 TFLOP/s og 150 GB/s fra minnet. Hvor er kneet, og hva er ytelsestaket ved 8 FLOP/B?`, a: String.raw`Kneet er $1800/150=12$ FLOP/B. Ved 8 FLOP/B er taket $150\cdot8=1200$ GFLOP/s, altså 1,2 TFLOP/s. Arbeidet er minnebundet i modellen.` },
    { id: 'roofline-gjenbruk', q: String.raw`En minnebundet kjernefunksjon gjenbruker nå data fra hurtigbuffer og halverer DRAM-trafikken ved samme regnearbeid. Hva skjer med intensiteten og roofline-taket?`, a: String.raw`Intensiteten dobles. Minnebåndbreddetaket dobles, men det samlede taket begrenses fortsatt av regneenhetenes toppytelse.` },
    { id: 'gpu', q: String.raw`Hvordan kan en GPU holde regneenhetene opptatt når en gruppe tråder venter på data?`, a: String.raw`Den utsteder instruksjoner fra en annen klar gruppe mens den første venter. Det skjuler ventetid når det finnes nok klare grupper.` },
    { id: 'dsa', q: String.raw`Nevn to måter en domenespesifikk matriseakselerator kan bli mer energieffektiv på enn en generell CPU.`, a: String.raw`For eksempel kan den gjenbruke matriseelementer i lokalt minne for å redusere trafikken, og bruke kortere tallformater der nøyaktighetskravet tillater det.` },
    { id: 'akselerator-speedup', q: String.raw`En akselerator gjør 60 % av den opprinnelige kjøringen fem ganger raskere. Resten bruker like lang tid som før. Se bort fra dataoverføring. Finn samlet speedup.`, a: String.raw`$1/(0{,}40+0{,}60/5)=1/0{,}52=25/13\approx1{,}92$.` },
    { id: 'multitrading', q: String.raw`To tråder deler én kjerne. Én får korte stopp, og begge kan ha instruksjoner klare i samme syklus. Hvordan vil finkornet, grovkornet og samtidig multitråding bruke trådene?`, a: String.raw`Finkornet veksler mellom klare tråder fra syklus til syklus og kan dekke korte stopp. Grovkornet lar én tråd fortsette til et dyrt stopp og har vanligvis lite å hente på å bytte ved korte stopp. SMT kan fylle ledige utstedelsesplasser med instruksjoner fra begge tråder i samme syklus. Alle tre holder egen PC og egne registre for hver tråd.` },
  ],
  chapters: ['P&H 6.1–6.3', 'P&H 6.4–6.5 og 6.8', 'P&H 5.10 og 2.11', 'P&H 6.6–6.7', 'P&H 6.11', 'P&H 6.14–6.15'],
  lectures: ['F11 Virtuelt minne og parallelle datamaskiner', 'F12 Multiprosessorer og akseleratorer', 'Gjesteforelesning om grafikkprosessorer (Hallgeir Løkken, Arm)'],
  exercises: [],
  bookProblems: ['6.2', '6.3', '6.11', '6.6', '6.7', '6.19'],
}

export default topic
