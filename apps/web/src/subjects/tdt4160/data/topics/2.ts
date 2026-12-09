import type { Topic } from '../types'

const topic: Topic = {
  id: '2',
  title: 'Instruksjonssett',
  short: 'Du oversetter mellom høynivåkode, RV32-assembly og maskinkode og følger kontrollflyt og funksjonskall.',
  goals: [
    { id: 'T2.1', title: 'Instruksjoner', items: ['Forklare de tre designprinsippene og hvorfor instruksjonsformatene deler feltplasseringer.', 'Oversette mellom høynivåkode, assembly og maskinkode, og forklare hvordan PC styrer utføringen.'] },
    { id: 'T2.2', title: 'Heltall og logiske operasjoner', items: ['Konvertere mellom desimal, binær og heksadesimal med fast bitbredde.', 'Tolke og fortegnsutvide toerkomplement, oppdage overflyt og regne med bitvise operasjoner og skift.'] },
    { id: 'T2.3', title: 'Funksjonskall', items: ['Følge kallkonvensjonen og forklare hvilke registre som må bevares.', 'Skissere minnekartet og skille statiske data fra data som får plass ved kjøring.'] },
    { id: 'T2.4', title: 'Instruksjoner, diverse', items: ['Forklare tekstrepresentasjon, store konstanter, lange hopp og de fire adresseringsmåtene.', 'Beskrive hva kompilator, assembler, lenker og laster gjør.'] },
  ],
  notes: String.raw`## RV32 og kontrollflyt

ISA-en definerer hva hver maskininstruksjon gjør. I RV32 er heltallsregistrene 32 bit, registeradressene er 5 bit og x0 gir alltid null. Etter prinsippet om lagrede programmer (stored-program concept) ligger instruksjonene som tall i minnet, og PC angir adressen til instruksjonen som hentes. Instruksjonene her er 32 bit, så vanlig neste adresse er PC + 4.

RISC-V er en last/lagre-arkitektur. Hent en variabel fra minnet til et register med en load, regn på registerverdien, og skriv resultatet til minnet med en store. Minnet er byteadressert (byte-addressed). I little-endian ligger den minst signifikante byten av et flerbytetall på den laveste adressen.

**Regelmessighet forenkler** (Simplicity favors regularity) vises ved at aritmetiske instruksjoner har tre operander, to kilder og ett mål. **Mindre er raskere** (Smaller is faster) motiverer en liten registerfil med rask aksess. **Gode løsninger krever gode kompromisser** (Good design demands good compromises) vises ved at RV32I har flere formater med samme instruksjonslengde. Formatene gir plass til blant annet konstanter og forgreningsavstander og beholder felles felt på samme plass der det går, slik at dekodingen blir enklere.

Instruksjonen **add x6, x7, x8** betyr x6 = x7 + x8. **lw x6, 12(x7)** leser fire byte fra adressen x7 + 12, som er adressen til element 3 hvis x7 peker på starten av en tabell med 32-bits elementer. **sw x6, 12(x7)** skriver de fire bytene tilbake fra x6. **beq x6, x8, mål** tar grenen hvis registrene er like. For å oversette en løkke kan du lage en etikett ved testen, en betinget gren ut av løkka og et ubetinget hopp tilbake. Følg både registerverdier og PC for å lese koden motsatt vei.

For eksempel kan $a=(b+c)-d$ med a, b, c og d i x5–x8 bruke x9 som midlertidig register:

${'```'}asm
add x9, x6, x7
sub x5, x9, x8
${'```'}

## Formater og maskinkode

Tabellen leses fra instruksjonsbit 31 mot bit 0. Et delt felt står i den rekkefølgen det **lagres**. Sett det sammen i naturlig bitrekkefølge før du tolker verdien.

| Format | 31–25 | 24–20 | 19–15 | 14–12 | 11–7 | 6–0 |
|---|---|---|---|---|---|---|
| R | funct7 | rs2 | rs1 | funct3 | rd | opcode |
| I | imm[11:5] | imm[4:0] | rs1 | funct3 | rd | opcode |
| S | imm[11:5] | rs2 | rs1 | funct3 | imm[4:0] | opcode |
| SB (B) | imm[12], imm[10:5] | rs2 | rs1 | funct3 | imm[4:1], imm[11] | opcode |
| U | imm[31:25] | imm[24:20] | imm[19:15] | imm[14:12] | rd | opcode |
| UJ (J) | imm[20], imm[10:5] | imm[4:1], imm[11] | imm[19:15] | imm[14:12] | rd | opcode |

For SB og UJ settes imm[0] til 0. Forskyvningen er i byte og måles fra adressen til instruksjonen selv. SB gir partallsforskyvninger fra −4096 til +4094 byte, og UJ fra −1 048 576 til +1 048 574 byte. I RV32I uten komprimerte instruksjoner skal hoppmålet i tillegg være 4-bytejustert. I og S har normalt en fortegnsutvidet 12-bits konstant (−2048 til +2047). U gir en øvre 20-bits verdi med tolv nuller nederst.

| Instruksjon | Opcode | funct3 | funct7 eller øvre skiftfelt i RV32 |
|---|---|---|---|
| add / sub | 0110011 | 000 | 0000000 / 0100000 |
| sll / slt / sltu / xor | 0110011 | 001 / 010 / 011 / 100 | 0000000 |
| srl / sra | 0110011 | 101 | 0000000 / 0100000 |
| or / and | 0110011 | 110 / 111 | 0000000 |
| addi / slti / sltiu / xori / ori / andi | 0010011 | 000 / 010 / 011 / 100 / 110 / 111 | — |
| slli / srli / srai | 0010011 | 001 / 101 / 101 | 0000000 / 0000000 / 0100000 i bit 31–25 |
| lb / lh / lw / lbu / lhu | 0000011 | 000 / 001 / 010 / 100 / 101 | — |
| sb / sh / sw | 0100011 | 000 / 001 / 010 | — |
| beq / bne / blt / bge / bltu / bgeu | 1100011 | 000 / 001 / 100 / 101 / 110 / 111 | — |
| lui / auipc | 0110111 / 0010111 | — | — |
| jal / jalr | 1101111 / 1100111 | — / 000 | — |
| mul / div / rem (M-utvidelsen) | 0110011 | 000 / 100 / 110 | 0000001 |

Ved koding finner du format og operasjonsfelt først. Skriv registrene som fem bit, representer konstanten med rett bitbredde, og legg feltene på riktig plass. For **addi x6, x0, −7** blir feltene i rekkefølge 111111111001, 00000, 000, 00110, 0010011, altså 0xFF900313. Ved dekoding leser du opcode først, for de samme bitposisjonene kan ha ulik betydning. På eksamen kan kodene være gitt i oppgaveteksten. Referansekortet viser feltplasseringene og assemblysyntaksen.

## Toerkomplement og bitoperasjoner

Fire bit tilsvarer ett heksadesimalt siffer. Behold innledende nuller når feltbredden betyr noe. For toerkomplement med $n$ bit har øverste bit vekten $-2^{n-1}$. Med øverste bit lik 1 får du dermed fortegnsverdien ved å trekke $2^n$ fra verdien uten fortegn. For å kode en negativ verdi kan du invertere bitene til absoluttverdien og legge til 1 innenfor feltbredden. Fem bit for −7 gir 11001. Til åtte bit kopierer du fortegnsbiten inn i de tre nye posisjonene, som gir 11111001 og samme verdi. For hver ny bit har de to øverste posisjonene til sammen vekten $-2^n+2^{n-1}=-2^{n-1}$, altså samme bidrag som før når fortegnsbiten er 1. Med fortegnsbit 0 er bidraget fortsatt null.

I fortegn-tallverdi (sign and magnitude) angir øverste bit fortegnet (0 for pluss, 1 for minus), og resten av bitene koder absoluttverdien. På fire bit betyr 1011 dermed −3. Null har to representasjoner, 0000 og 1000.

Ved addisjon med fortegn kan overflyt oppstå når operandene har samme fortegn og resultatet får motsatt fortegn. Ved subtraksjon kan det skje når operandene har ulike fortegn og resultatet får annet fortegn enn første operand. Uten fortegn viser mente ut av høyeste bit ved addisjon at den riktige summen er for stor. Vanlig RV32-heltallsaddisjon beholder de nederste 32 bitene.

AND maskerer bit, OR setter bit og XOR veksler bit der masken er 1. Venstreskift fyller nuller inn fra høyre. Logisk høyreskift fyller nuller fra venstre, mens aritmetisk høyreskift fyller med fortegnsbiten. Ved RV32-skift brukes fem bit til skiftmengden. I skift med konstant er de øvre bitene i I-formatet del av operasjonskodingen.

## Kall, adressering og programmer i minnet

Kalleren (caller) starter kallet, og den kalte funksjonen (callee) tar over. En stakkramme (procedure frame eller activation record) er plassen et kall bruker på stakken til blant annet lokale variabler og lagrede registre. Følg kallet i seks steg.

1. Kalleren legger argumentene i a0–a7 og eventuelle ekstra argumenter på stakken.
2. En kallinstruksjon overfører kontrollen. **jal ra, mål** lagrer PC + 4 i ra og hopper PC-relativt.
3. Den kalte funksjonen justerer sp for en stakkramme hvis den trenger plass, og lagrer s-registre den kommer til å endre.
4. Funksjonen utfører jobben sin.
5. Funksjonen legger returverdier i a0 og eventuelt a1.
6. Funksjonen gjenoppretter lagrede registre og sp før **ret** (**jalr x0, ra, 0**) går tilbake til instruksjonen etter kallet. JALR setter bit 0 i den beregnede måladressen til 0.

På eksamen følger du referansekortet og RISC-V ABI. Der er ra kaller-lagret (caller-saved), selv om P&H fig. 2.11 og 2.14 fører det opp som bevart. Kalleren må sikre verdier i a-registre, t-registre og ra hvis de trengs etter kallet. En funksjon som selv kaller en annen og skal returnere, må derfor sikre sin egen returadresse før det nye kallet overskriver ra.

I bokas minnekart kommer områdene i denne rekkefølgen fra lave til høye adresser. Først kommer reservert område, så programtekst (text segment), statiske data, dynamiske data (heap) og stakk (stack). Statiske data finnes gjennom hele kjøringen, og gp (global pointer) peker inn i dette området når det brukes. Heapobjekter tildeles ved kjøring, og heapen vokser typisk mot høyere adresser. Stakkpekeren sp (stack pointer) starter øverst i brukerområdet, og stakken vokser mot lavere adresser. Tegn lagres som koder, for eksempel ASCII eller UTF-8. En C-streng avsluttes med en nullbyte.

De fire adresseringsmåtene er konstant i instruksjonen, register, base pluss forskyvning og PC pluss forskyvning. For en stor konstant bruker du **lui** og **addi**. Dersom de lave tolv bitene har fortegnsbit 1, rundes det øvre feltet opp med 1 og den lave delen legges til som negativ verdi. Et langt hopp kan bruke **lui + jalr** for en absolutt adresse eller **auipc + jalr** for et PC-relativt hopp, som i pseudoinstruksjonen **call**. I begge tilfeller legger jalr til en fortegnsutvidet 12-bits forskyvning, så samme justering av øvre felt gjelder.

Kompilatoren oversetter kildekode til assembly. Assembleren utvider pseudoinstruksjoner (pseudoinstructions) og lager en objektfil med maskinkode, symboltabell (symbol table) og relokasjonsinformasjon (relocation information) som peker ut hvilke referanser som må justeres. Lenkeren plasserer kode og data fra modulene, bestemmer de endelige adressene til etikettene og retter referansene. Ved statisk lenking (static linking) bygges bibliotekskoden inn i kjørbarfilen. Ved dynamisk lenking (dynamic linking) hentes biblioteket separat og kobles til programmet ved oppstart eller under kjøring. Lasteren (loader) gjør programmet klart i minnet og starter kjøringen.

Tren maskinkoding med oppgave 1 på kont 2026, ordinær 2025, kont 2025, ordinær 2024 og kont 2024. Ordinær 2022 oppgave 11 trener en lignende metode med en annen ISA.`,
  formulas: [
    { name: 'Område for toerkomplement', tex: String.raw`-2^{n-1}\le x\le 2^{n-1}-1` },
    { name: 'Tolk bitmønster med fortegn', tex: String.raw`x=u-b_{n-1}\,2^n` },
    { name: 'PC-relativ forskyvning', tex: String.raw`\mathrm{imm}=\text{mål}-\mathrm{PC}_{\mathrm{instruksjon}}` },
  ],
  pitfalls: [
    'Skriv registerfeltene med fem bit og immediate med etterspurt bredde. Kont 2026 skiller mellom binær feltverdi og desimaltall.',
    'I store er første register i assembly rs2, altså skriveverdien. Registeret i parentes er basen rs1.',
    'Sett SB- og UJ-feltene i riktig rekkefølge og legg til bit 0 før fortegnstolkingen. Trekk fra adressen til selve grenen når du koder.',
    'Bruk IB for felt som ikke finnes hvis oppgaven ber om det. S-formatet har for eksempel ikke rd.',
    'Skill mellom bitene du skal legge i immediate-feltet og en fortegnsutvidet verdi brukt av prosessoren.',
  ],
  questions: [
    { id: 'sub-koding', q: 'Kod sub x11, x9, x6 som ett 32-bits heksadesimalt ord.', a: '0100000 00110 01001 000 01011 0110011 = 0x406485B3.' },
    { id: 'store-koding', q: 'Kod sw x13, −20(x5) som ett 32-bits heksadesimalt ord.', a: '−20 gir immediate 111111101100. Feltene er 1111111 01101 00101 010 01100 0100011 = 0xFED2A623.' },
    { id: 'load-dekoding', q: 'Dekod 0xFF042483 som RV32I-assembly.', a: 'Opcode 0000011 og funct3 010 gir lw. rd = 9, rs1 = 8 og 0xFF0 som signert 12-bit er −16. Svaret er lw x9, −16(x8).' },
    { id: 'gren-koding', q: 'Kod beq x4, x9 fra adresse 0x120 til 0x108.', a: 'Forskyvningen er −24, altså 0x1FE8 på 13 bit. Feltene er 1111111 01001 00100 000 01001 1100011 = 0xFE9204E3.' },
    { id: 'hopp', q: 'jal x1, 28 står på adresse 0x200. Hva blir ny PC og x1?', a: 'PC = 0x200 + 0x1C = 0x21C. x1 = 0x200 + 4 = 0x204.' },
    { id: 'tabell', q: 'x10 peker på starten av en tabell med 32-bits heltall. Skriv én instruksjon som legger element 5 (nullbasert) i x7.', a: 'lw x7, 20(x10), siden 5 × 4 = 20 byte.' },
    { id: 'fortegn', q: 'Tolk 101011 som 6-bits toerkomplement og utvid det til åtte bit.', a: '43 − 64 = −21. Fortegnsutvidet mønster er 11101011.' },
    { id: 'overflyt', q: 'Adder 0110 og 0101 på fire bit. Har addisjonen overflyt med og uten fortegn?', a: '6 + 5 = 11 gir 1011. Med fortegn er 11 utenfor området −8 til 7, men uten fortegn får 11 plass.' },
    { id: 'skift', q: 'Skift 10110000 to plasser mot høyre, først logisk og så aritmetisk. Bruk åtte bit.', a: 'Logisk gir 00101100. Aritmetisk gir 11101100 ved å kopiere fortegnsbiten.' },
    { id: 'maskering', q: 'Hva blir 0xB6 AND 0x0F, og hva beholder masken?', a: '0x06. Masken beholder de fire laveste bitene.' },
    { id: 'stor-konstant', q: 'Sett x6 til 0x12345F84 med lui og addi.', a: 'lui x6, 0x12346 og addi x6, x6, −124. 0xF84 tolket som signert 12-bit er −124, så 0x12346000 − 124 = 0x12345F84.' },
    { id: 'kall', q: 'En funksjon skal endre s2 og selv kalle en annen funksjon. Hva må den sikre før den gjør dette?', a: 'Lagre gammel s2 før endringen og returadressen i ra før det nye kallet. Gjenopprett dem og sp før retur.' },
    { id: 'adressering', q: 'Hvilke adresseringsmåter bruker lw x5, 16(x8) og beq x5, x0, mål?', a: 'lw bruker base x8 pluss konstant 16. beq bruker PC-relativ adressering av målet.' },
    { id: 'lenker', q: 'En objektfil kaller en funksjon definert i en annen modul. Hvilket verktøy løser referansen når modulene lenkes sammen?', a: 'Lenkeren kobler den eksterne symbolreferansen til funksjonens definisjon.' },
  ],
  chapters: ['P&H 2.1–2.10', 'P&H 2.12'],
  lectures: ['F2 Ytelse og instruksjoner 1', 'F3 Instruksjoner 2', 'E1 Kombinatorisk logikk', 'Ø1 Introduksjon til øvingsopplegget', 'Ø2 Praktisk assemblykoding', 'Ø3 Funksjonskall i praksis 1', 'Ø4 Funksjonskall i praksis 2'],
  exercises: ['Praktisk øving 1', 'Praktisk øving 2', 'Praktisk øving 3', 'Praktisk øving 4', 'Praktisk øving 5'],
  bookProblems: ['2.1', '2.2', '2.3', '2.4', '2.12', '2.13', '2.10', '2.11', '2.30', '2.31', '2.32', '2.22', '2.34'],
}

export default topic
