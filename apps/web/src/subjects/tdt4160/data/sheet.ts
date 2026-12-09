// «Må kunne selv» på formelarket: det som ikke står på RISC-V Reference Card (data/refcard.ts), men som eksamen bruker.
// Formlene per tema står i temaene (data/topics).
export type SheetPart = { id: string; title: string; body: string }

/** Som String.raw, men \` blir `, så kode kan stå i teksten. */
const md = (s: TemplateStringsArray, ...v: unknown[]) => String.raw(s, ...v).replace(/\\`/g, '`')

export const sheet: SheetPart[] = [
  {
    id: 'formater',
    title: 'Formatene: det kortet ikke sier',
    body: md`
Bit 31 til venstre, bit 0 til høyre. \`rd\`, \`rs1\` og \`rs2\` er 5 bit, \`funct3\` 3 bit, \`opcode\` 7 bit.

- Immediate er på toerkomplement og fortegnsutvides. I og S har 12 bit: $-2048 \dots 2047$.
- S-format: samme 12 bit som I, men delt i to: \`imm[11:5]\` øverst og \`imm[4:0]\` der \`rd\` ellers står.
- SB og UJ koder et PC-relativt byteavvik uten bit 0 (alltid 0). Rekkevidden er omtrent ±4 KiB for SB ($-4096$ til $4094$ B) og ±1 MiB for UJ ($-1048576$ til $1048574$ B).
- Grenmålet er PC + fortegnsutvidet byteavvik. Skiftet ett bit til venstre omregner halvord til byte. I fig. 4.9 går avviket rett fra ImmGen til adderen, så når nullbiten er satt inn, kan avviket legges til PC direkte.
- Skift med konstant i RV32 bruker sju funksjonsbit (\`imm[11:5]\`) og fem bit til skiftmengden (\`imm[4:0]\`). De seks funksjonsbitene på referansekortet gjelder RV64.
- Bygg en 32-bits konstant med \`lui\` og \`addi\`. Er bit 11 satt, øk den øvre 20-bits delen med 1 (behold 20 bit) og tolk den lave delen som et negativt 12-bits tall.
`,
  },
  {
    id: 'opcode',
    title: 'Opcode, funct3 og funct7',
    body: md`
| Type | Instruksjoner | opcode |
|---|---|---|
| R | add sub sll slt sltu xor srl sra or and | \`0110011\` |
| I (aritmetikk) | addi slti sltiu xori ori andi slli srli srai | \`0010011\` |
| I (last) | lb lh lw lbu lhu | \`0000011\` |
| S | sb sh sw | \`0100011\` |
| SB | beq bne blt bge bltu bgeu | \`1100011\` |
| I | jalr | \`1100111\` |
| UJ | jal | \`1101111\` |
| U | lui / auipc | \`0110111\` / \`0010111\` |

| funct3 | R / I-aritmetikk | Last | Lagre | Gren |
|---|---|---|---|---|
| \`000\` | add/sub, addi | lb | sb | beq |
| \`001\` | sll, slli | lh | sh | bne |
| \`010\` | slt, slti | lw | sw | – |
| \`011\` | sltu, sltiu | – | – | – |
| \`100\` | xor, xori | lbu | – | blt |
| \`101\` | srl/sra, srli/srai | lhu | – | bge |
| \`110\` | or, ori | – | – | bltu |
| \`111\` | and, andi | – | – | bgeu |

\`funct7 = 0100000\` for \`sub\` og \`sra\`, ellers \`0000000\` for R-instruksjonene i tabellen. I \`srai\` er \`imm[11:5] = 0100000\` (bit 30 er 1).
`,
  },
  {
    id: 'kontroll',
    title: 'Kontrollsignaler, enkeltsykel (P&H)',
    body: md`
Fig. 4.22 i læreboka gir de fire første radene. Raden for addi er for en utvidelse av datastien. Eksamen bruker ofte egne navn og flere muxer. Les signalene i den oppgitte figuren og bruk X (don't care) når verdien ikke betyr noe.

| | ALUSrc | MemtoReg | RegWrite | MemRead | MemWrite | Branch | ALUOp |
|---|---|---|---|---|---|---|---|
| R-type | 0 | 0 | 1 | 0 | 0 | 0 | 10 |
| lw | 1 | 1 | 1 | 1 | 0 | 0 | 00 |
| sw | 1 | X | 0 | 0 | 1 | 0 | 00 |
| beq | 0 | X | 0 | 0 | 0 | 1 | 01 |
| addi (utenfor fig. 4.22) | 1 | 0 | 1 | 0 | 0 | 0 | 00 |

ALU-kontroll: \`0000\` AND, \`0001\` OR, \`0010\` add, \`0110\` subtract. ALUOp \`00\` gir add (adresse eller addi), \`01\` gir subtract (sammenligning), \`10\` betyr «se på funct7/funct3».
`,
  },
  {
    id: 'tall',
    title: 'Tall og prefikser',
    body: md`
- Toerkomplement med $n$ bit: $-2^{n-1} \dots 2^{n-1}-1$. Negér: inverter alle bit og legg til 1.
- Fortegnsutvidelse: kopier øverste bit utover. Null-utvidelse: fyll med 0.
- Ett hex-siffer er 4 bit: \`0x7FB\` = \`0111 1111 1011\`.
- $1\,\text{KiB} = 2^{10}$ B, $1\,\text{MiB} = 2^{20}$ B, $1\,\text{GiB} = 2^{30}$ B. Men $1\,\text{kB} = 10^3$ B og $1\,\text{GB} = 10^9$ B.
- IEEE 754 enkel presisjon: 1 fortegnsbit $s$, 8 eksponentbit og 23 brøkbit. Les eksponentfeltet $E$ og brøkfeltet $F$ som heltall uten fortegn i begge formater. For $1\le E\le254$ er verdien $(-1)^s(1+F/2^{23})\cdot2^{E-127}$.
- Dobbel presisjon: 1 fortegnsbit, 11 eksponentbit og 52 brøkbit. For $1\le E\le2046$ er verdien $(-1)^s(1+F/2^{52})\cdot2^{E-1023}$. I begge formatene har eksponentfeltet med bare nuller eller bare enere egne regler.
`,
  },
  {
    id: 'minne',
    title: 'Størrelse på hurtigbuffer og sidetabell',
    body: md`
- Med $2^n$ linjer og ett gyldighetsbit (valid) per linje trengs $2^n\cdot(\text{databit per blokk}+\text{tagbit}+1)$ bit. Legg også til eventuelle andre statusbit som oppgaven oppgir.
- En flat sidetabell for $v$ virtuelle adressebit og $p$ sideoffsetbit har størrelse $2^{v-p}\cdot\text{oppføringsstørrelse}$.
`,
  },
]
