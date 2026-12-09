import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useHydrated } from '#/shared/state/store'
import {
  assembly, branchLabel, pipelineExamples, pipelineRules, simulatePipeline, stages, type Cycle, type Program,
} from '../lib/pipeline'
import { store } from '../lib/store'

export type PipelineMode = 'utforsk' | 'ov'

export function Pipeline({ mode: controlled, onMode }: {
  mode?: PipelineMode
  onMode?: (mode: PipelineMode) => void
} = {}) {
  const hydrated = useHydrated()
  const [stored, setStored] = store.useStored<PipelineMode>('ui:samleband', 'utforsk')
  const mode = controlled ?? (hydrated && stored === 'ov' ? 'ov' : 'utforsk')
  const setMode = onMode ?? setStored
  const [example, setExample] = useState(0)
  const [forwarding, setForwarding] = useState(true)
  const [branchInId, setBranchInId] = useState(false)
  const { program, about } = pipelineExamples[example]
  const run = useMemo(() => simulatePipeline(program, { forwarding, branchInId }), [program, forwarding, branchInId])
  const scenario = `${example}-${forwarding}-${branchInId}`

  return (
    <div className="dp pl">
      <nav className="tabs dp-tabs" aria-label="Modus">
        <button type="button" aria-pressed={mode === 'utforsk'} onClick={() => setMode('utforsk')}>Utforsk</button>
        <button type="button" aria-pressed={mode === 'ov'} onClick={() => setMode('ov')}>Tell sykler</button>
      </nav>

      <div className="row pl-settings">
        <label>
          Program
          <select value={example} onChange={(e) => setExample(Number(e.target.value))}>
            {pipelineExamples.map(({ label }, i) => <option key={label} value={i}>{label}</option>)}
          </select>
        </label>
        <label>
          <input type="checkbox" checked={forwarding} onChange={(e) => setForwarding(e.target.checked)} />
          Fremoversending
        </label>
        <label>
          <input type="checkbox" checked={branchInId} onChange={(e) => setBranchInId(e.target.checked)} />
          Hopp i ID
        </label>
      </div>
      <p className="pl-legend">{about} Tatt hopp koster {branchInId ? 'én sykel i ID' : 'to sykler i EX'}.</p>
      <ProgramListing program={program} open={mode === 'ov'} />
      {mode === 'ov'
        ? <CountCycles key={scenario} total={run.totalCycles} />
        : <Explore key={scenario} run={run} />}
      <details className="pl-details">
        <summary>Antakelser</summary>
        <ul>{pipelineRules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
      </details>
    </div>
  )
}

function ProgramListing({ program, open }: { program: Program; open: boolean }) {
  const targets = new Set(program.code.flatMap((ins) => ins.op === 'beq' ? [ins.target] : []))
  return (
    <details className="pl-details" open={open}>
      <summary>Program og startverdier</summary>
      <ol className="pl-code">
        {program.code.map((ins, pc) => (
          <li key={pc}>
            <code>{targets.has(pc) ? `${branchLabel(pc)}: ` : ''}{assembly(ins)}</code>
          </li>
        ))}
      </ol>
      <p className="pl-legend">
        {Object.entries(program.registers ?? {}).map(([register, value]) => `x${register} = ${value}. `)}
        {Object.entries(program.memory ?? {}).map(([address, value]) => `Minne[${address}] = ${value}. `)}
        Øvrige registre og minneord er 0.
      </p>
    </details>
  )
}

function CountCycles({ total }: { total: number }) {
  const [answer, setAnswer] = useState('')
  const [checked, setChecked] = useState(false)
  const correct = Number(answer) === total
  return (
    <form className="pl-quiz" onSubmit={(e) => { e.preventDefault(); setChecked(true) }}>
      <p className="dp-caption-bar">Tell fra første IF til siste WB. Ta med stans og tatte hopp.</p>
      <div className="row">
        <label>
          Antall sykler
          <input
            type="number" min="1" step="1" required value={answer}
            onChange={(e) => { setAnswer(e.target.value); setChecked(false) }}
          />
        </label>
        <button type="submit" className="btn btn-sm">Sjekk</button>
      </div>
      {checked && (
        <p role="status" className={correct ? 'pl-correct' : 'pl-incorrect'}>
          {correct ? `Riktig! ${total} sykler.` : `Riktig svar er ${total} sykler. Se tidslinjen i Utforsk.`}
        </p>
      )}
    </form>
  )
}

function Explore({ run }: { run: ReturnType<typeof simulatePipeline> }) {
  const { cycles, totalCycles, finished } = run
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const cycle = cycles[index]
  const held = Boolean(cycles[index - 1]?.stall)
  const last = index >= totalCycles - 1

  useEffect(() => {
    if (!playing || last) return
    const timer = setTimeout(() => setIndex((i) => i + 1), 1000)
    return () => clearTimeout(timer)
  }, [index, last, playing])

  function jump(to: number) {
    setPlaying(false)
    setIndex(to)
  }

  function togglePlayback() {
    if (last) setIndex(0)
    setPlaying(last || !playing)
  }

  const notes: string[] = []
  if (held) notes.push('IF og ID står stille. En boble går gjennom EX.')
  if (cycle.stall) notes.push(`${cycle.stall.reason === 'load-use' ? 'Les-bruk' : 'Datafare'} på x${cycle.stall.register}. IF og ID holdes neste sykel.`)
  if (cycle.branch) {
    const { taken, stage, target } = cycle.branch
    notes.push(taken
      ? `Tatt hopp i ${stage} til ${branchLabel(target)}. ${cycle.flushed.join(' og ')} tømmes.`
      : `Hopp i ${stage} faller gjennom.`)
  }
  for (const { from, to, register, operand, value } of cycle.forwards) {
    notes.push(`${from} → ${to} (${operand}): x${register} = ${value}.`)
  }

  return (
    <>
      <div className="row pl-controls" role="group" aria-label="Sykelstyring">
        <button type="button" className="btn btn-sm" disabled={index === 0} onClick={() => jump(index - 1)}>← Forrige</button>
        <button type="button" className="btn btn-sm" disabled={last} onClick={() => jump(index + 1)}>Neste →</button>
        <button type="button" className="btn btn-sm" onClick={togglePlayback}>
          {playing && !last ? 'Pause' : 'Spill av'}
        </button>
        <output>Sykel {cycle.number} av {totalCycles}</output>
      </div>

      <figure className="dp-figure">
        <div className="dp-scroll" tabIndex={0} role="region" aria-label="Samlebåndets datasti">
          <PipelineDiagram cycle={cycle} held={held} />
        </div>
        <figcaption className="dp-caption-bar">
          {notes.join(' ') || (last && finished ? 'Siste instruksjon fullfører WB.' : 'Instruksjonene går videre ved neste klokkeflanke.')}
        </figcaption>
      </figure>

      <Timeline cycles={cycles} current={index} onSelect={jump} />
      <p className="pl-legend">* Holdt igjen · × Tømt · B Boble</p>
    </>
  )
}

const stageNames = ['PC og instruksjonsminne', 'Dekoding og registerfil', 'ALU', 'Dataminne', 'Tilbakeskriving']
const latches = ['IF/ID', 'ID/EX', 'EX/MEM', 'MEM/WB']
const forwardPaths = [
  { from: 'EX/MEM', to: 'EX', d: 'M586 124 V146 H486 V118' },
  { from: 'MEM/WB', to: 'EX', d: 'M782 124 V169 H459 V118' },
  { from: 'EX/MEM', to: 'ID', d: 'M586 124 V192 H290 V118' },
] as const

function isFlushed(cycle: Cycle, stage: (typeof stages)[number]) {
  return (stage === 'IF' || stage === 'ID') && cycle.flushed.includes(stage)
}

function PipelineDiagram({ cycle, held }: { cycle: Cycle; held: boolean }) {
  const id = useId()
  const marker = (active: boolean) => `url(#${id}-${active ? 'on' : 'off'})`
  return (
    <svg className="dp-svg pl-svg" viewBox="0 0 976 203" role="img" aria-label={`Datasti i sykel ${cycle.number}`}>
      <desc>{stages.map((stage) => {
        const slot = cycle.slots[stage]
        return `${stage}: ${slot?.kind === 'instruction' ? assembly(slot.instruction) : slot ? 'boble' : 'tomt'}`
      }).join('. ')}</desc>
      <defs>
        {[false, true].map((active) => (
          <marker key={String(active)} id={`${id}-${active ? 'on' : 'off'}`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto" markerUnits="userSpaceOnUse">
            <path className={`dp-arrowhead${active ? ' on' : ''}`} d="M0 0 L8 4 L0 8 Z" />
          </marker>
        ))}
      </defs>

      {latches.map((label, i) => {
        const x = 181 + i * 196
        const active = cycle.slots[stages[i + 1]]?.kind === 'instruction'
        const stage = stages[i]
        const advancing = cycle.slots[stage]?.kind === 'instruction' && !isFlushed(cycle, stage) && (i > 1 || !cycle.stall)
        return (
          <g key={label}>
            <g className={`dp-wire-g${advancing ? ' on' : ''}`}>
              <path className="dp-wire" d={`M${x - 5} 75 H${x}`} markerEnd={marker(advancing)} />
            </g>
            <g className={`dp-wire-g${active ? ' on' : ''}`}>
              <path className="dp-wire" d={`M${x + 26} 75 H${x + 31}`} markerEnd={marker(active)} />
            </g>
            <rect className={`pl-latch${active ? ' on' : ''}`} x={x} y="28" width="26" height="96" rx="3" />
            <text x={x + 13} y="19" textAnchor="middle" className="dp-caption">{label}</text>
          </g>
        )
      })}

      {stages.map((stage, i) => {
        const x = 12 + i * 196
        const slot = cycle.slots[stage]
        const flushed = isFlushed(cycle, stage)
        const stalled = held && (stage === 'IF' || stage === 'ID') && slot?.kind === 'instruction'
        const status = flushed ? 'Tømmes' : stalled ? 'Holdt igjen' : slot?.kind === 'bubble' ? 'Boble' : '—'
        return (
          <g key={stage} className={`dp-block pl-stage${slot?.kind === 'instruction' ? ' on' : ''}${flushed ? ' pl-flush' : stalled ? ' pl-hold' : ''}`}>
            <rect x={x} y="36" width="164" height="82" rx="6" />
            <text x={x + 82} y="57" textAnchor="middle" className="pl-stage-name">{stage}</text>
            <text x={x + 82} y="74" textAnchor="middle" className="dp-caption">{stageNames[i]}</text>
            {slot?.kind === 'instruction' && (
              <text x={x + 82} y="93" textAnchor="middle" className="pl-asm">{assembly(slot.instruction)}</text>
            )}
            {(slot?.kind !== 'instruction' || flushed || stalled) && (
              <text x={x + 82} y={slot?.kind === 'instruction' ? 108 : 98} textAnchor="middle" className="pl-stage-status">{status}</text>
            )}
          </g>
        )
      })}

      {forwardPaths.map(({ from, to, d }) => {
        const active = cycle.forwards.some((entry) => entry.from === from && entry.to === to)
        return (
          <g key={`${from}-${to}`} className={`dp-wire-g pl-forward${active ? ' on now' : ''}`}>
            <path className="dp-wire" d={d} markerEnd={marker(active)} />
            {active && <path className="dp-flow" d={d} />}
          </g>
        )
      })}
    </svg>
  )
}

function Timeline({ cycles, current, onSelect }: { cycles: Cycle[]; current: number; onSelect: (index: number) => void }) {
  const table = useRef<HTMLTableElement>(null)
  const selected = useRef<HTMLTableCellElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const rows = useMemo(() => {
    const rows = new Map<number, { label: string; bubble: boolean; cells: Map<number, { text: string; status: string }> }>()
    cycles.forEach((cycle, index) => {
      for (const stage of stages) {
        const slot = cycle.slots[stage]
        if (!slot) continue
        let row = rows.get(slot.id)
        if (!row) {
          row = {
            label: slot.kind === 'instruction' ? assembly(slot.instruction) : slot.reason === 'flush' ? 'Boble (tømming)' : 'Boble (stans)',
            bubble: slot.kind === 'bubble',
            cells: new Map(),
          }
          rows.set(slot.id, row)
        }
        const flushed = isFlushed(cycle, stage)
        const held = (stage === 'IF' || stage === 'ID') && cycles[index - 1]?.stall && slot.kind === 'instruction'
        const status = flushed ? 'flush' : held ? 'hold' : row.bubble ? 'bubble' : 'stage'
        row.cells.set(index, { text: `${stage}${flushed ? '×' : held ? '*' : row.bubble ? ' B' : ''}`, status })
      }
    })
    return [...rows]
  }, [cycles])

  useEffect(() => {
    const region = scroll.current
    const cell = selected.current
    const label = table.current?.rows[0].cells[0]
    if (!region || !cell || !label) return
    const offset = cell.offsetLeft - label.offsetWidth
    if (offset < region.scrollLeft) region.scrollLeft = offset
    else if (cell.offsetLeft + cell.offsetWidth > region.scrollLeft + region.clientWidth) {
      region.scrollLeft = cell.offsetLeft + cell.offsetWidth - region.clientWidth
    }
  }, [current])

  return (
    <div className="dp-table-wrap pl-timeline" ref={scroll} tabIndex={0} role="region" aria-label="Tidslinje for samlebåndet">
      <table className="dp-table" ref={table}>
        <caption>Samlebåndsdiagram</caption>
        <thead>
          <tr>
            <th scope="col">Instruksjon</th>
            {cycles.map(({ number }, i) => (
              <th scope="col" key={number} className={current === i ? 'pl-current' : undefined} ref={current === i ? selected : undefined}>
                <button type="button" className="dp-link" aria-label={`Sykel ${number}`} aria-pressed={current === i} onClick={() => onSelect(i)}>
                  {number}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([id, { label, bubble, cells }]) => (
            <tr key={id}>
              <th scope="row" className={bubble ? 'pl-bubble-label' : undefined}>{label}</th>
              {cycles.map(({ number }, i) => {
                const cell = cells.get(i)
                return <td key={number} className={`${cell ? `pl-cell-${cell.status}` : ''}${current === i ? ' pl-current' : ''}`}>{cell?.text}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
