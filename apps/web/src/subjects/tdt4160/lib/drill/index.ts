import { randomAmat, randomCache, randomCacheReverse, randomCacheTrace, solveCache } from './cache'
import { explainFloatToHex, explainHexToFloat, floatToHex, hexToFloat, parseDecimal, randomFloat } from './float'
import { randomNumberTask } from './numbers'
import { int, pick, type Rand } from './rand'
import { assemble, disassemble, randomInstruction, sameInstruction } from './riscv'

export * from './rand'
export * from './riscv'
export * from './float'
export * from './cache'
export * from './numbers'

export type DrillTask = {
  prompt: string
  inputs: { id: string; label: string; placeholder?: string; mono?: boolean }[]
  check(answers: Record<string, string>): { ok: boolean; perInput: Record<string, boolean> }
  solution: string
  steps: string[]
}

type Drill = { title: string; blurb: string; make(rand: Rand): DrillTask }

function grading(inputs: DrillTask['inputs'], matches: (id: string, value: string) => boolean): DrillTask['check'] {
  return answers => {
    const perInput = Object.fromEntries(inputs.map(({ id }) => [id, matches(id, answers[id] ?? '')]))
    return { ok: Object.values(perInput).every(Boolean), perInput }
  }
}

function oneInput(
  prompt: string,
  input: DrillTask['inputs'][number],
  solution: string,
  steps: string[],
  matches: (value: string) => boolean,
): DrillTask {
  const inputs = [input]
  return { prompt, inputs, solution, steps, check: grading(inputs, (_, value) => matches(value)) }
}

function makeEncoding(rand: Rand): DrillTask {
  const asm = randomInstruction(rand)
  const encoded = assemble(asm)
  if ('error' in encoded) throw new Error(encoded.error)
  const inputs = encoded.fields.map(field => ({
    id: field.name,
    label: field.label,
    placeholder: `${field.bits.length} bit`,
    mono: true,
  }))
  const expected = new Map(encoded.fields.map(field => [field.name, field.bits]))
  return {
    prompt: `Angi maskinkodefeltene for \`${asm}\` i binær med riktig antall bit.`
      + (encoded.format === 'SB' || encoded.format === 'UJ' ? ' Avviket i assembly er i byte.' : ''),
    inputs,
    check: grading(inputs, (id, value) => value.replace(/\s/g, '').replace(/^0b/i, '') === expected.get(id)),
    solution: encoded.fields.map(field => `- \`${field.label}\` → \`${field.bits}\``).join('\n'),
    steps: encoded.steps,
  }
}

function makeDecoding(rand: Rand): DrillTask {
  const encoded = assemble(randomInstruction(rand))
  if ('error' in encoded) throw new Error(encoded.error)
  const decoded = disassemble(encoded.word)!
  return oneInput(
    `Hvilken RV32I-instruksjon er \`${decoded.hex}\`? Svar i assembly.`,
    { id: 'asm', label: 'Instruksjon i assembly', mono: true },
    `\`${decoded.asm}\``,
    decoded.steps,
    value => sameInstruction(value, decoded.asm),
  )
}

function makeFloat(rand: Rand): DrillTask {
  const task = randomFloat(rand)
  if (rand() < 0.5) {
    return oneInput(
      `Hvilket desimaltall representerer IEEE 754-flyttallet \`${task.hex}\` i enkeltpresisjon?`,
      { id: 'decimal', label: 'Desimaltall' },
      task.text,
      explainHexToFloat(task.hex),
      value => parseDecimal(value) === task.value,
    )
  }
  return oneInput(
    `Skriv ${task.text} som et IEEE 754-flyttall i enkeltpresisjon. Oppgi svaret i heksadesimal.`,
    { id: 'hex', label: 'Heksadesimalt bitmønster', mono: true },
    `\`${floatToHex(task.value)}\``,
    explainFloatToHex(task.value),
    value => hexToFloat(value) === task.value,
  )
}

function makeCache(rand: Rand): DrillTask {
  const variant = rand()
  if (variant < 0.2) {
    const task = randomCacheReverse(rand)
    return oneInput(
      `${task.text} Hvor stor er datakapasiteten i byte?`,
      { id: 'capacity', label: 'Kapasitet (byte)' },
      `${task.capacity} byte`,
      task.steps,
      value => parseDecimal(value) === task.capacity,
    )
  }
  if (variant < 0.4) {
    const task = randomAmat(rand)
    return oneInput(
      `Hva blir gjennomsnittlig minneaksesstid i klokkesykler?\n\n${task.text}`,
      { id: 'amat', label: 'Gjennomsnittlig minneaksesstid (klokkesykler)' },
      `${Number(task.value.toPrecision(15)).toString().replace('.', ',')} klokkesykler`,
      task.steps,
      value => {
        const parsed = parseDecimal(value)
        return parsed !== null && Math.abs(parsed - task.value) < 1e-9
      },
    )
  }
  if (variant < 0.65) {
    const task = randomCacheTrace(rand)
    const inputs = task.trace.map(({ hex }, i) => ({
      id: String(i + 1),
      label: `${i + 1}. ${hex}`,
      placeholder: 'Treff eller bom',
    }))
    const outcomes = task.trace.map(({ hit }) => hit ? 'treff' : 'bom')
    return {
      prompt: `${task.text} Angi treff (T) eller bom (B) for hver lesing i rekkefølgen under.`,
      inputs,
      check: grading(inputs, (id, input) => {
        const expected = outcomes[Number(id) - 1]
        const value = input.trim().toLowerCase()
        return value === expected || value === expected[0]
      }),
      solution: outcomes.map((outcome, i) => `- ${inputs[i].label} → ${outcome}`).join('\n'),
      steps: task.steps,
    }
  }
  const task = randomCache(rand)
  const { offset, index, tag, steps } = solveCache(task)
  const expected = new Map([['offset', offset], ['index', index], ['tag', tag]])
  const inputs = [
    { id: 'offset', label: 'Offsetbit' },
    { id: 'index', label: 'Indeksbit' },
    { id: 'tag', label: 'Tagbit' },
  ]
  return {
    prompt: `${task.text} Minnet er byteadresserbart. Hvor mange bit brukes til offset, indeks og tag?`,
    inputs,
    check: grading(inputs, (id, value) => parseDecimal(value) === expected.get(id)),
    solution: `Offset har ${offset} bit, indeks har ${index} bit og tag har ${tag} bit.`,
    steps,
  }
}

function rounded(value: number): string {
  return String(Number(value.toFixed(3))).replace('.', ',')
}

function matchesRounded(value: string, expected: number): boolean {
  const parsed = parseDecimal(value)
  return parsed !== null && parsed.toFixed(3) === expected.toFixed(3)
}

function makePerformance(rand: Rand): DrillTask {
  if (rand() < 0.5) {
    const instructions = int(rand, 10, 90) * 10
    const cpiTenths = int(rand, 9, 34)
    const frequency = pick(rand, [1.5, 2, 2.5, 3, 3.5, 4])
    const cycles = instructions * cpiTenths / 10
    // A million cycles at one GHz take one millisecond.
    const time = cycles / frequency
    return oneInput(
      `Et program utfører ${instructions} millioner instruksjoner med CPI ${rounded(cpiTenths / 10)} ved ${rounded(frequency)} GHz. Hva er CPU-tiden i millisekunder? Rund av til tre desimaler ved behov.`,
      { id: 'time', label: 'CPU-tid (ms)' },
      `${rounded(time)} ms`,
      [
        `Gang instruksjonstallet med CPI for å få ${cycles} millioner klokkesykler.`,
        `Del på ${rounded(frequency)} milliarder sykler per sekund. Med millioner i telleren og milliarder i nevneren får du ${rounded(time)} ms.`,
      ],
      value => matchesRounded(value, time),
    )
  }

  const percent = int(rand, 2, 9) * 10
  const factor = int(rand, 2, 8)
  const share = percent / 100
  const relativeTime = (1 - share) + share / factor
  const speedup = 1 / relativeTime
  return oneInput(
    `En del av et program står for ${percent} % av den opprinnelige kjøretiden. Den delen får ${factor} ganger så høy ytelse, og resten tar like lang tid som før. Hva er ytelsesfaktoren for hele programmet? Rund av til tre desimaler ved behov.`,
    { id: 'speedup', label: 'Ytelsesfaktor (gammel tid / ny tid)' },
    rounded(speedup),
    [
      `Mål tiden som andel av den opprinnelige kjøretiden. Den uendrede delen tar ${100 - percent} %, og den forbedrede delen går fra ${percent} % til ${percent} % delt på ${factor}.`,
      `Ny tid delt på gammel tid blir omtrent ${rounded(relativeTime)}. Snu brøken for å få ytelsesfaktoren ${rounded(speedup)}. Bruk uavrundet tid i utregningen.`,
    ],
    value => matchesRounded(value, speedup),
  )
}

export const drills = {
  koding: {
    title: 'Maskinkoding',
    blurb: 'Finn de binære feltene til en RISC-V-instruksjon.',
    make: makeEncoding,
  },
  dekoding: {
    title: 'Dekoding',
    blurb: 'Gjør et heksadesimalt instruksjonsord om til assembly.',
    make: makeDecoding,
  },
  flyttall: {
    title: 'Flyttall',
    blurb: 'Veksle mellom desimaltall og IEEE 754-bitmønstre i enkeltpresisjon.',
    make: makeFloat,
  },
  cache: {
    title: 'Hurtigbuffer',
    blurb: 'Regn ut adressefelt, kapasitet og gjennomsnittlig minneaksesstid, eller spor treff og bom.',
    make: makeCache,
  },
  tall: {
    title: 'Tallsystemer',
    blurb: 'Øv på konvertering, toerkomplement, fortegnsutvidelse og overflyt.',
    make(rand: Rand): DrillTask {
      const task = randomNumberTask(rand)
      return oneInput(task.prompt, { id: 'value', label: 'Svar', mono: true }, `\`${task.answer}\``, task.steps, task.check)
    },
  },
  ytelse: {
    title: 'CPU-tid og Amdahl',
    blurb: 'Regn ut CPU-tid med Iron Law og ytelsesfaktor med Amdahls lov.',
    make: makePerformance,
  },
} satisfies Record<string, Drill>
