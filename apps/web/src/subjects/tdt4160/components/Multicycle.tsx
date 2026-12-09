// Flersykelprosessoren fra kont 2026 og ordinær 2024 som interaktivt diagram, med egen tegning. Tre moduser, som
// datastien på T3 (components/Datapath.tsx), og samme CSS (dp-*):
//  Utforsk: velg en instruksjon og gå sykel for sykel. Diagrammet viser hvilke ledninger som brukes, og tabellene viser
//           kontrollordet og de interne registrene (PC, IR, MDR, A, B og ALUOut) ved slutten av hver sykel.
//  Sett kontrollordet: eksamensoppgaven, én sykel om gangen. Diagrammet viser hva kontrollordet ditt gjør.
//  Finn steget: motsatt vei, fra kontrollord til steg i tilstandsmaskinen.
// Logikken ligger i lib/multicycle.ts. Diagrammet står på temasiden for T4 (modusen lagres som ui:flersykel) og på
// sin egen side (/flersykel, modusen i adressen).
import { useEffect, useMemo, useState } from 'react'
import { useHydrated } from '#/shared/state/store'
import { hex } from '../lib/datapath'
import {
  POINTS_PER_SIGNAL, allSteps, askedSignals, choicesFor, controlTable, gradeSignal, internalRegs, mcAsm, mcEncode, mcKlassOf,
  mcOps, mcRun, mcSignals, mcSimulate, mcWhy, randomMc, regLabel, showReg, stepName, stepText, stepsOf,
  type McInstr, type McMark, type McOp, type McPartial, type McSignal, type McSim, type McWire, type Step,
} from '../lib/multicycle'
import { pick, seeded } from '../lib/drill/rand'
import { store, type DrillEvent } from '../lib/store'

export type McMode = 'utforsk' | 'kontroll' | 'baklengs'
export const isMcMode = (v: unknown): v is McMode => v === 'utforsk' || v === 'kontroll' || v === 'baklengs'
type Pt = readonly [number, number]

const newSeed = () => Math.floor(Math.random() * 2 ** 32)
const fmt = (n: number) => String(n).replace('.', ',')
const vClass = (v: string | undefined) => (v === undefined ? 'dp-v-0' : v.includes('X') ? 'dp-v-x' : v.includes('1') ? 'dp-v-1' : 'dp-v-0')

/** Uten `mode` husker komponenten modusen selv (ui:flersykel). Siden /flersykel styrer den med adressen i stedet. */
export function Multicycle({ mode: controlled, onMode }: { mode?: McMode; onMode?: (m: McMode) => void } = {}) {
  const hydrated = useHydrated()
  const [stored, setStored] = store.useStored<McMode>('ui:flersykel', 'utforsk')
  const mode: McMode = controlled ?? (hydrated && isMcMode(stored) ? stored : 'utforsk')
  const setMode = onMode ?? setStored

  return (
    <div className="dp">
      <nav className="tabs dp-tabs" aria-label="Modus">
        {(
          [
            ['utforsk', 'Utforsk'],
            ['kontroll', 'Sett kontrollordet'],
            ['baklengs', 'Finn steget'],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>
            {label}
          </button>
        ))}
      </nav>
      {mode === 'utforsk' ? <Explore /> : mode === 'kontroll' ? <SetControl /> : <FindStep />}
    </div>
  )
}

// ── Utforsk ─────────────────────────────────────────────────

function Explore() {
  const [op, setOp] = useState<McOp>('lw')
  const [seed, setSeed] = useState(4160)
  const [cycle, setCycle] = useState(0)
  const [playing, setPlaying] = useState(false)
  const instr = useMemo(() => randomMc(seeded(seed), op), [seed, op])
  const run = useMemo(() => mcRun(instr), [instr])
  const now = run[Math.min(cycle, run.length - 1)]

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => (cycle < run.length - 1 ? setCycle(cycle + 1) : setPlaying(false)), 2400)
    return () => clearTimeout(t)
  }, [playing, cycle, run.length])

  return (
    <>
      <div className="row dp-picker" role="group" aria-label="Instruksjon">
        {mcOps.map((o) => (
          <button
            key={o}
            type="button"
            className={`dp-chip${o === op ? ' on' : ''}`}
            aria-pressed={o === op}
            onClick={() => {
              setOp(o)
              setCycle(0)
              setPlaying(false)
            }}
          >
            {o}
          </button>
        ))}
        <button type="button" className="dp-link" onClick={() => setSeed(newSeed())} title="Andre registre og verdier">
          Nye verdier ↻
        </button>
      </div>

      <div className="dp-asm">
        <code>{mcAsm(instr)}</code>
        <span className="dp-hex">{hex(mcEncode(instr))}</span>
        <span className="dp-pc">PC = {instr.pc}</span>
        <span className="dp-pc">
          {run.length} sykler{mcKlassOf(instr.op) === 'lw' ? ' (lw er den lengste)' : ''}
        </span>
      </div>

      <div className="dp-steps">
        <div className="row" style={{ gap: 6 }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              if (playing) return setPlaying(false)
              if (cycle >= run.length - 1) setCycle(0)
              setPlaying(true)
            }}
          >
            {playing ? 'Stopp' : '▶ Spill av'}
          </button>
          <div className="dp-stages" role="group" aria-label="Sykel">
            {run.map((r, n) => (
              <button
                key={n}
                type="button"
                className={cycle === n ? 'on' : n < cycle ? 'done' : ''}
                aria-pressed={cycle === n}
                title={stepName[r.step]}
                onClick={() => {
                  setPlaying(false)
                  setCycle(n)
                }}
              >
                {n + 1}
              </button>
            ))}
          </div>
          <button type="button" className="dp-link" disabled={cycle === 0} onClick={() => (setPlaying(false), setCycle(Math.max(0, cycle - 1)))}>
            ← Forrige
          </button>
          <button type="button" className="dp-link" disabled={cycle >= run.length - 1} onClick={() => (setPlaying(false), setCycle(cycle + 1))}>
            Neste →
          </button>
        </div>
        <p className="dp-stage-text" aria-live="polite">
          <b>
            Sykel {cycle + 1} · {stepName[now.step]}:
          </b>{' '}
          {stepText(now.step, instr, now.sim)}
        </p>
      </div>

      <Diagram instr={instr} sim={now.sim} control={now.control} step={now.step} />

      <RegTable instr={instr} run={run} cycle={cycle} onCycle={(n) => (setPlaying(false), setCycle(n))} />
      <ControlTable instr={instr} run={run} cycle={cycle} onCycle={(n) => (setPlaying(false), setCycle(n))} />
    </>
  )
}

type Run = ReturnType<typeof mcRun>

/** De interne registrene ved slutten av hver sykel. Det som endres, er uthevet. */
function RegTable({ instr, run, cycle, onCycle }: { instr: McInstr; run: Run; cycle: number; onCycle: (n: number) => void }) {
  return (
    <div className="dp-table-wrap">
      <table className="dp-table mc-table">
        <caption>Interne registre ved slutten av sykelen</caption>
        <thead>
          <tr>
            <th scope="col">Sykel</th>
            {internalRegs.map((r) => (
              <th key={r} scope="col">
                {regLabel[r]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {run.map((r, n) => (
            <tr key={n} className={n === cycle ? 'is-now' : n > cycle ? 'is-later' : ''} onClick={() => onCycle(n)}>
              <th scope="row">
                {n + 1} <span className="mc-step">{stepName[r.step]}</span>
              </th>
              {internalRegs.map((reg) => {
                const after = r.sim.after[reg]
                const changed = after !== r.sim.before[reg]
                return (
                  <td key={reg} className={`mc-reg${changed ? ' is-changed' : ''}${after === null ? ' is-unknown' : ''}`}>
                    {showReg(reg, after, instr)}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted mc-note">
        MDR har ingen skriveaktivering og tar inn det minnet gir ut hver sykel, så den er udefinert når minnet ikke leses. A, B og ALUOut skrives også hver sykel.
      </p>
    </div>
  )
}

function ControlTable({ instr, run, cycle, onCycle }: { instr: McInstr; run: Run; cycle: number; onCycle: (n: number) => void }) {
  const step = run[cycle].step
  return (
    <div className="dp-table-wrap">
      <table className="dp-table mc-table">
        <caption>Kontrollordet per sykel for {mcAsm(instr)}</caption>
        <thead>
          <tr>
            <th scope="col">Sykel</th>
            {mcSignals.map((s) => (
              <th key={s} scope="col">
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {run.map((r, n) => (
            <tr key={n} className={n === cycle ? 'is-now' : ''} onClick={() => onCycle(n)}>
              <th scope="row">{n + 1}</th>
              {mcSignals.map((s) => (
                <td key={s} className={`dp-v ${vClass(r.control[s])}`}>
                  {r.control[s]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="mc-why">
        {mcSignals.map((s) => (
          <li key={s}>
            <b>
              {s} = {controlTable[step][s]}
            </b>
            : {mcWhy(step, s, instr)}
          </li>
        ))}
      </ul>
      <p className="muted mc-note">ALUOp spør ikke eksamen om, men den står her for å vise hva ALU-en gjør. Sensor godtar X i stedet for XX.</p>
    </div>
  )
}

// ── Sett kontrollordet ──────────────────────────────────────

const practiceOps: McOp[] = ['add', 'sub', 'and', 'or', 'srl', 'lw', 'lw', 'sw', 'sw']

function SetControl() {
  const [seed, setSeed] = useState(2026)
  const instr = useMemo(() => {
    const r = seeded(seed)
    return randomMc(r, pick(r, practiceOps))
  }, [seed])
  const run = useMemo(() => mcRun(instr), [instr])
  const [cycle, setCycle] = useState(0)
  const [answers, setAnswers] = useState<McPartial[]>([])
  const [checked, setChecked] = useState<boolean[]>([])
  const [showRight, setShowRight] = useState(true)
  const [score, setScore] = useState({ n: 0, perfect: 0, points: 0, max: 0 })

  const now = run[cycle]
  const answer = answers[cycle] ?? {}
  const isChecked = !!checked[cycle]
  const marks = Object.fromEntries(askedSignals.map((s) => [s, gradeSignal(now.step, s, answer[s])])) as Record<McSignal, McMark>
  const right = now.control
  // Diagrammet bruker tilstanden fra de riktige syklene før, så en feil ikke følger med videre.
  const shown: McPartial = isChecked && showRight ? right : { ...answer, ALUOp: right.ALUOp }
  const sim = mcSimulate(instr, now.sim.before, shown, now.step)
  const filled = askedSignals.filter((s) => answer[s] !== undefined).length
  const wrong = isChecked ? askedSignals.filter((s) => marks[s] === 'feil' || marks[s] === 'burde-vaert-x') : []
  const last = cycle === run.length - 1
  const done = last && isChecked

  const pointsFor = (n: number) => askedSignals.filter((s) => gradeSignal(run[n].step, s, answers[n]?.[s]) === 'riktig').length * POINTS_PER_SIGNAL
  const total = run.reduce((sum, _, n) => sum + (checked[n] ? pointsFor(n) : 0), 0)
  const max = run.length * askedSignals.length * POINTS_PER_SIGNAL

  const set = (s: McSignal, v: string) =>
    !isChecked &&
    setAnswers((a) => {
      const next = [...a]
      next[cycle] = { ...answer, [s]: answer[s] === v ? undefined : v }
      return next
    })

  const check = () => {
    const next = [...checked]
    next[cycle] = true
    setChecked(next)
    setShowRight(wrong.length > 0 || askedSignals.some((s) => gradeSignal(now.step, s, answer[s]) !== 'riktig'))
    if (last) {
      const pts = run.reduce((sum, _, n) => sum + pointsFor(n), 0)
      const perfect = pts === max
      setScore((sc) => ({ n: sc.n + 1, perfect: sc.perfect + (perfect ? 1 : 0), points: sc.points + pts, max: sc.max + max }))
      store.log<DrillEvent>('drill', { drill: 'flersykel-kontrollord', ok: perfect })
    }
  }
  const nextInstr = () => {
    setSeed(newSeed())
    setCycle(0)
    setAnswers([])
    setChecked([])
  }

  return (
    <>
      <div className="dp-task">
        <p className="dp-q">
          Hva må kontrollsignalene være for <code>{mcAsm(instr)}</code>?
        </p>
        <p className="muted dp-q-rule">
          Én rad per sykel, som på eksamen. Bruk X der du kan. Riktig gir 0,25 poeng, feil og tomt 0. Diagrammet viser hva kontrollordet ditt gjør.
        </p>
        <div className="dp-stages mc-cycles" role="group" aria-label="Sykel">
          {run.map((_, n) => (
            <button key={n} type="button" className={cycle === n ? 'on' : checked[n] ? 'done' : ''} aria-pressed={cycle === n} disabled={n > 0 && !checked[n - 1]} onClick={() => setCycle(n)}>
              Sykel {n + 1}
              {checked[n] ? ` · ${fmt(pointsFor(n))}` : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="dp-practice">
        <div className="dp-signals" role="group" aria-label={`Kontrollsignaler i sykel ${cycle + 1}`}>
          {askedSignals.map((s) => {
            const mark = isChecked ? marks[s] : undefined
            return (
              <div key={s} className={`dp-sig${mark ? ` is-${mark}` : ''}`}>
                <span className="dp-sig-name">{s}</span>
                <span className="dp-seg" role="radiogroup" aria-label={s}>
                  {choicesFor(s).map((v) => (
                    <button key={v} type="button" role="radio" aria-checked={answer[s] === v} disabled={isChecked} onClick={() => set(s, v)}>
                      {v}
                    </button>
                  ))}
                </span>
                <span className="dp-sig-mark" aria-live="polite">
                  {mark === 'riktig' ? '✓' : mark === 'tom' ? right[s] : mark ? `✗ ${right[s]}` : ''}
                </span>
              </div>
            )
          })}
          <div className="row dp-actions">
            {!isChecked ? (
              <>
                <button type="button" className="btn" onClick={check} disabled={filled === 0}>
                  Sjekk sykel {cycle + 1}
                </button>
                {filled > 0 && (
                  <button type="button" className="dp-link" onClick={() => setAnswers((a) => Object.assign([...a], { [cycle]: {} }))}>
                    Nullstill
                  </button>
                )}
              </>
            ) : done ? (
              <button type="button" className="btn" onClick={nextInstr} autoFocus>
                Neste instruksjon →
              </button>
            ) : (
              <button type="button" className="btn" onClick={() => setCycle(cycle + 1)} autoFocus>
                Sykel {cycle + 2} →
              </button>
            )}
            {!done && (
              <button type="button" className="dp-link" onClick={nextInstr}>
                Ny instruksjon
              </button>
            )}
          </div>
        </div>

        <div className="dp-practice-side">
          {isChecked ? (
            <div className={`dp-result${wrong.length === 0 && filled === askedSignals.length ? ' is-perfect' : ''}`}>
              <p className="dp-score">
                <b>{fmt(pointsFor(cycle))}</b> av {fmt(askedSignals.length * POINTS_PER_SIGNAL)} poeng · sykel {cycle + 1} er {stepName[now.step].toLowerCase()}
              </p>
              {askedSignals.some((s) => marks[s] !== 'riktig') && (
                <ul className="dp-why">
                  {askedSignals
                    .filter((s) => marks[s] !== 'riktig')
                    .map((s) => (
                      <li key={s}>
                        <b>
                          {s} = {right[s]}
                        </b>
                        : {mcWhy(now.step, s, instr)}
                        {marks[s] === 'burde-vaert-x' && <span className="muted"> Det virker i maskinvaren, men eksamen vil ha X.</span>}
                      </li>
                    ))}
                </ul>
              )}
              {done && (
                <p className="dp-score">
                  Hele instruksjonen: <b>{fmt(total)}</b> av {fmt(max)} poeng{total === max ? ' · helt riktig!' : ''}
                </p>
              )}
              {wrong.length > 0 && (
                <button type="button" className="dp-link" onClick={() => setShowRight(!showRight)}>
                  Diagrammet viser {showRight ? 'riktig kontrollord. Vis ditt' : 'ditt kontrollord. Vis riktig'}
                </button>
              )}
            </div>
          ) : (
            <div className="dp-live">
              <span className="dp-fx-label">Sykel {cycle + 1}</span>
              {cycle === 0 ? 'Instruksjonen er ikke hentet ennå: PC peker på den.' : `Ved starten av sykelen: ${internalRegs.map((r) => `${regLabel[r]} = ${showReg(r, now.sim.before[r], instr)}`).join(', ')}.`}
            </div>
          )}
          {score.n > 0 && (
            <p className="muted dp-session">
              Denne økta: {score.perfect} av {score.n} helt riktige · {fmt(score.points)} av {fmt(score.max)} poeng
            </p>
          )}
        </div>
      </div>

      <Diagram instr={instr} sim={sim} control={shown} step={now.step} wrong={wrong} />
    </>
  )
}

// ── Finn steget ─────────────────────────────────────────────

function FindStep() {
  const [seed, setSeed] = useState(4)
  const { instr, n } = useMemo(() => {
    const r = seeded(seed)
    const i = randomMc(r, pick(r, ['add', 'srl', 'lw', 'sw', 'lw'] as McOp[]))
    // Hent og dekod er like for alle, så de kommer litt sjeldnere.
    const steps = stepsOf[mcKlassOf(i.op)]
    return { instr: i, n: pick(r, steps.map((_, k) => k).filter((k) => k >= 2 || r() < 0.5)) }
  }, [seed])
  const run = useMemo(() => mcRun(instr), [instr])
  const now = run[n]
  const [guess, setGuess] = useState<Step | null>(null)
  const [score, setScore] = useState({ n: 0, ok: 0 })
  const answered = guess !== null

  const choose = (st: Step) => {
    if (answered) return
    setGuess(st)
    setScore((s) => ({ n: s.n + 1, ok: s.ok + (st === now.step ? 1 : 0) }))
    store.log<DrillEvent>('drill', { drill: 'flersykel-baklengs', ok: st === now.step })
  }

  return (
    <>
      <div className="dp-task">
        <p className="dp-q">Hvilket steg i tilstandsmaskinen gir dette kontrollordet?</p>
        <div className="dp-word" aria-label="Kontrollordet">
          {mcSignals.map((s) => (
            <span key={s} className="dp-word-cell">
              <span className="dp-word-name">{s}</span>
              <span className={`dp-v ${vClass(now.control[s])}`}>{now.control[s]}</span>
            </span>
          ))}
        </div>
        <div className="row dp-answers">
          {allSteps.map((st) => (
            <button
              key={st}
              type="button"
              className={`btn${answered && st === now.step ? ' is-right' : answered && st === guess ? ' is-wrong' : ''}`}
              disabled={answered && st !== guess && st !== now.step}
              onClick={() => choose(st)}
            >
              {stepName[st]}
            </button>
          ))}
        </div>
        {answered && (
          <div className={`dp-result${guess === now.step ? ' is-perfect' : ''}`}>
            <p className="dp-score">{guess === now.step ? 'Riktig!' : `Det er ${stepName[now.step].toLowerCase()}.`}</p>
            <p className="dp-clue">{clue[now.step]}</p>
            <div className="row" style={{ gap: 12 }}>
              <button
                type="button"
                className="btn"
                autoFocus
                onClick={() => {
                  setSeed(newSeed())
                  setGuess(null)
                }}
              >
                Neste →
              </button>
              <span className="muted dp-session">
                {score.ok} av {score.n} riktige denne økta
              </span>
            </div>
          </div>
        )}
      </div>
      <Diagram instr={instr} sim={now.sim} control={now.control} step={now.step} values={false} />
    </>
  )
}

const clue: Record<Step, string> = {
  hent: 'IorD = 0, MemRead = 1 og IRWrite = 1 henter instruksjonen på PC. ALUSrcA = 0 og ALUSrcB = 01 med PCWrite = 1 gir PC + 4.',
  dekod: 'Alt som skriver, er 0, og alle valg er X: registerfila leser rs1 og rs2 inn i A og B uten at noe kontrollsignal trengs.',
  utfor: 'ALUSrcA = 1 og ALUSrcB = 00 gir ALU-en A og B, og ALUOp = 10 lar funct-feltene velge operasjonen.',
  adresse: 'ALUSrcA = 1 og ALUSrcB = 10 gir A + immediate: adressen til lw eller sw.',
  les: 'IorD = 1 og MemRead = 1 leser på adressen i ALUOut. IRWrite = 0, så det leste havner bare i MDR.',
  lagre: 'IorD = 1 og MemWrite = 1 skriver B til adressen i ALUOut.',
  skrivR: 'RegWrite = 1 med MemToReg = 0: ALUOut skrives til rd.',
  skrivLw: 'RegWrite = 1 med MemToReg = 1: MDR skrives til rd.',
}

// ── Diagrammet ──────────────────────────────────────────────

type BlockId = 'pc' | 'iord' | 'mem' | 'ir' | 'mdr' | 'ctrl' | 'wbmux' | 'regs' | 'immgen' | 'a' | 'b' | 'srca' | 'srcb' | 'alu' | 'aluctl' | 'aluout'

const blockInfo: Record<BlockId, string> = {
  pc: 'PC (programtelleren) skrives bare når PCWrite = 1. Den får PC + 4 fra ALU-en i hentesykelen.',
  iord: 'IorD velger minneadressen: PC (0) når instruksjonen hentes, eller ALUOut (1) når lw og sw bruker minnet.',
  mem: 'Ett felles minne for instruksjoner og data. Det leses når MemRead = 1 og skrives med B når MemWrite = 1.',
  ir: 'Instruksjonsregisteret holder instruksjonen gjennom alle syklene. Det skrives bare når IRWrite = 1.',
  mdr: 'Memory data register tar inn det minnet gir ut hver sykel. Det har ingen skriveaktivering.',
  ctrl: 'Kontrollenheten er en tilstandsmaskin: tilstanden bestemmer kontrollordet, og opcode velger neste tilstand etter dekodingen.',
  wbmux: 'MemToReg velger hva som skrives til registerfila: ALUOut (0) eller MDR (1).',
  regs: 'Registerfila leser rs1 og rs2 hver sykel (bit 19–15 og 24–20) og skriver til rd (bit 11–7) når RegWrite = 1.',
  immgen: 'ImmGen plukker ut konstanten fra instruksjonen og fortegnsutvider den til 32 bit.',
  a: 'A holder verdien i rs1 fra forrige sykel, så ALU-en kan bruke den i neste.',
  b: 'B holder verdien i rs2 fra forrige sykel. Den går til ALU-en og er skrivedata for sw.',
  srca: 'ALUSrcA velger første operand: PC (0) eller A (1).',
  srcb: 'ALUSrcB velger andre operand: B (00), konstanten 4 (01) eller immediate (10).',
  alu: 'Den eneste ALU-en. I hentesykelen regner den PC + 4, senere regner den for instruksjonen. Svaret går både til PC og til ALUOut.',
  aluctl: 'ALU control lager ALU-koden fra ALUOp og funct-feltene: 00 er addisjon, 10 lar funct-feltene bestemme.',
  aluout: 'ALUOut tar vare på ALU-resultatet til neste sykel. Det skrives hver sykel.',
}

type WireDef = { pts: Pt[]; dots?: Pt[]; pill?: Pt }

const W: Record<McWire, WireDef> = {
  'pc-iord': { pts: [[64, 216], [86, 216]] },
  'aluout-iord': { pts: [[856, 262], [876, 262], [876, 505], [72, 505], [72, 256], [86, 256]], dots: [[386, 505]], pill: [200, 505] },
  'iord-mem': { pts: [[108, 236], [130, 236]] },
  'b-memwd': { pts: [[615, 290], [626, 290], [626, 490], [112, 490], [112, 310], [130, 310]], dots: [[626, 290]], pill: [250, 490] },
  'mem-ir': { pts: [[250, 250], [270, 250], [270, 190], [290, 190]], dots: [[270, 250]] },
  'mem-mdr': { pts: [[250, 250], [270, 250], [270, 303], [290, 303]], dots: [[270, 250]], pill: [270, 282] },
  'ir-ctrl': { pts: [[360, 190], [376, 190], [376, 75], [400, 75]], dots: [[376, 190]] },
  'ir-rs1': { pts: [[360, 190], [376, 190], [376, 196], [430, 196]], dots: [[376, 190]], pill: [408, 196] },
  'ir-rs2': { pts: [[360, 190], [376, 190], [376, 222], [430, 222]], dots: [[376, 190]], pill: [408, 222] },
  'ir-rd': { pts: [[360, 190], [376, 190], [376, 248], [430, 248]], dots: [[376, 190]], pill: [408, 248] },
  'ir-imm': { pts: [[360, 190], [376, 190], [376, 420], [426, 420]], dots: [[376, 190]] },
  'ir-aluctl': { pts: [[360, 190], [376, 190], [376, 470], [740, 470], [740, 452]], dots: [[376, 190]] },
  'mdr-wbmux': { pts: [[360, 303], [368, 303], [368, 336], [395, 336]] },
  'aluout-wbmux': { pts: [[856, 262], [876, 262], [876, 505], [386, 505], [386, 296], [395, 296]], dots: [[386, 505]], pill: [600, 505] },
  'wbmux-reg': { pts: [[417, 316], [430, 316]] },
  'rd1-a': { pts: [[560, 206], [575, 206]] },
  'rd2-b': { pts: [[560, 290], [575, 290]] },
  'pc-srca': { pts: [[64, 216], [76, 216], [76, 120], [640, 120], [640, 150], [650, 150]], dots: [[76, 216]], pill: [500, 120] },
  'a-srca': { pts: [[615, 206], [630, 206], [630, 190], [650, 190]] },
  'b-srcb': { pts: [[615, 290], [626, 290], [626, 284], [650, 284]], dots: [[626, 290]] },
  'four-srcb': { pts: [[641, 306], [650, 306]] },
  'imm-srcb': { pts: [[494, 420], [640, 420], [640, 328], [650, 328]], pill: [560, 420] },
  'srca-alu': { pts: [[672, 171], [690, 171], [690, 180], [710, 180]] },
  'srcb-alu': { pts: [[672, 322], [690, 322], [690, 330], [710, 330]] },
  'aluctl-alu': { pts: [[740, 416], [740, 355]], pill: [740, 392] },
  'alu-pc': { pts: [[770, 262], [784, 262], [784, 24], [12, 24], [12, 216], [24, 216]], dots: [[784, 262]], pill: [400, 24] },
  'alu-aluout': { pts: [[770, 262], [800, 262]], dots: [[784, 262]] },
}

/** Kontrollsignalene: et merke med verdien ved delen de styrer, navnet over (eller under), og en kort strek inn. */
const C: Record<McSignal, { badge: Pt; name: Pt; stub: Pt[] }> = {
  PCWrite: { badge: [44, 164], name: [44, 151], stub: [[44, 172], [44, 181]] },
  IorD: { badge: [97, 184], name: [97, 171], stub: [[97, 192], [97, 200]] },
  MemRead: { badge: [168, 154], name: [168, 141], stub: [[168, 162], [168, 170]] },
  MemWrite: { badge: [218, 154], name: [218, 141], stub: [[218, 162], [218, 170]] },
  IRWrite: { badge: [325, 248], name: [325, 270], stub: [[325, 240], [325, 230]] },
  MemToReg: { badge: [406, 370], name: [406, 390], stub: [[406, 362], [406, 352]] },
  RegWrite: { badge: [495, 164], name: [495, 151], stub: [[495, 172], [495, 180]] },
  ALUSrcA: { badge: [661, 102], name: [661, 89], stub: [[661, 110], [661, 136]] },
  ALUSrcB: { badge: [661, 390], name: [661, 410], stub: [[661, 382], [661, 374]] },
  ALUOp: { badge: [806, 434], name: [806, 421], stub: [[794, 434], [774, 434]] },
}

const d = (pts: readonly Pt[]) => pts.map(([x, y], n) => `${n ? 'L' : 'M'}${x} ${y}`).join(' ')

function Diagram({
  instr,
  sim,
  control,
  step,
  wrong = [],
  values = true,
}: {
  instr: McInstr
  sim: McSim
  control: McPartial
  step: Step
  wrong?: McSignal[]
  values?: boolean
}) {
  const [hover, setHover] = useState<BlockId | null>(null)
  const on = (w: McWire) => sim.used.has(w)
  const s = sim.before
  const v = (n: number | null) => (n === null ? '?' : String(n))
  const word = mcEncode(instr)
  const irKnown = s.ir === word

  const val: Partial<Record<McWire, string | null>> = {
    'aluout-iord': v(s.aluOut),
    'b-memwd': v(s.b),
    'mem-mdr': on('mem-ir') ? null : v(sim.memData),
    'ir-rs1': irKnown ? `x${instr.rs1}` : '?',
    'ir-rs2': irKnown ? `x${(word >>> 20) & 31}` : '?',
    'ir-rd': irKnown ? `x${instr.rd}` : '?',
    'aluout-wbmux': v(s.aluOut),
    'rd1-a': v(sim.after.a),
    'rd2-b': v(sim.after.b),
    'pc-srca': v(s.pc),
    'imm-srcb': v(sim.imm),
    'aluctl-alu': sim.fn ?? '?',
    'alu-pc': v(sim.alu),
  }

  const ctlValue = (id: McSignal) => control[id] ?? '·'
  const ctlClass = (id: McSignal) => {
    const x = ctlValue(id)
    return x.includes('1') ? 'is-1' : x.includes('X') ? 'is-x' : x.includes('·') ? 'is-unset' : 'is-0'
  }

  const block = (id: BlockId) => ({
    className: `dp-block${hover === id ? ' is-hover' : ''}`,
    onPointerEnter: () => setHover(id),
    onPointerLeave: () => setHover((h) => (h === id ? null : h)),
  })
  const reg = (id: 'pc' | 'a' | 'b' | 'aluout', x: number, y: number, w: number, h: number, label: string, value: number | null) => (
    <g {...block(id)}>
      <rect x={x} y={y} width={w} height={h} rx={4} />
      <text x={x + w / 2} y={y + h / 2 - 2} className="dp-title" textAnchor="middle">
        {label}
      </text>
      {values && (
        <text x={x + w / 2} y={y + h / 2 + 11} className="dp-state" textAnchor="middle">
          {v(value)}
        </text>
      )}
    </g>
  )

  const order = (Object.keys(W) as McWire[]).sort((a, b) => Number(on(a)) - Number(on(b)))
  const regNote = sim.regWrite && sim.regWrite !== 'ukjent' ? `x${sim.regWrite.rd} ← ${v(sim.regWrite.value)}` : null
  const memNote =
    sim.memWrite && sim.memWrite !== 'ukjent'
      ? `Mem[${v(sim.memWrite.addr)}] ← ${v(sim.memWrite.value)}`
      : control.MemRead === '1' && !on('mem-ir')
        ? `Mem[${v(sim.memAddr)}] = ${v(sim.memData)}`
        : control.MemRead === '1'
          ? 'Henter instruksjonen'
          : null

  return (
    <figure className="dp-figure">
      <div className="dp-scroll">
        <svg className="dp-svg" viewBox="-6 -2 900 520" role="img" aria-label={`Flersykelprosessoren i steget ${stepName[step].toLowerCase()} for ${mcAsm(instr)}`}>
          <defs>
            <marker id="mc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L8 4 L0 8 z" className="dp-arrowhead" />
            </marker>
            <marker id="mc-arrow-on" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L8 4 L0 8 z" className="dp-arrowhead on" />
            </marker>
          </defs>

          <g>
            {(Object.keys(C) as McSignal[]).map((id) => (
              <path key={id} d={d(C[id].stub)} className={`dp-ctl ${ctlClass(id)}`} />
            ))}
          </g>

          <g>
            {order.map((w) => {
              const def = W[w]
              const lit = on(w)
              return (
                <g key={w} className={`dp-wire-g${lit ? ' on' : ''}`}>
                  <path d={d(def.pts)} className="dp-wire" markerEnd={`url(#${lit ? 'mc-arrow-on' : 'mc-arrow'})`} />
                  {lit && <path d={d(def.pts)} className="dp-flow" />}
                  {def.dots?.map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r={2.6} className="dp-dot" />)}
                </g>
              )
            })}
          </g>

          <g className="dp-bits">
            <text x={372} y={70} textAnchor="end">[6–0]</text>
            <text x={382} y={192}>[19–15]</text>
            <text x={382} y={218}>[24–20]</text>
            <text x={382} y={244}>[11–7]</text>
            <text x={382} y={415}>[31–0]</text>
            <text x={746} y={466}>[30, 14–12]</text>
          </g>

          {reg('pc', 24, 181, 40, 70, 'PC', s.pc)}
          <g {...block('iord')}>
            <rect x={86} y={200} width={22} height={72} rx={11} />
            <text x={97} y={219} className="dp-mux-in" textAnchor="middle">0</text>
            <text x={97} y={259} className="dp-mux-in" textAnchor="middle">1</text>
          </g>
          <g {...block('mem')}>
            <rect x={130} y={170} width={120} height={170} rx={4} />
            <text x={190} y={200} className="dp-title" textAnchor="middle">Memory</text>
            <text x={135} y={239} className="dp-pin">Address</text>
            <text x={135} y={313} className="dp-pin">Write data</text>
            <text x={245} y={246} className="dp-pin" textAnchor="end">MemData</text>
            {memNote && (
              <text x={190} y={286} className="dp-note mc-note-svg" textAnchor="middle">
                {memNote}
              </text>
            )}
          </g>
          <g {...block('ir')}>
            <rect x={290} y={150} width={70} height={80} rx={4} />
            <text x={325} y={180} className="dp-small" textAnchor="middle">Instruction</text>
            <text x={325} y={192} className="dp-small" textAnchor="middle">register</text>
            {values && (
              <text x={325} y={212} className="dp-state" textAnchor="middle">
                {s.ir === null ? '?' : irKnown ? instr.op : hex(s.ir)}
              </text>
            )}
          </g>
          <g {...block('mdr')}>
            <rect x={290} y={280} width={70} height={46} rx={4} />
            <text x={325} y={298} className="dp-small" textAnchor="middle">MDR</text>
            {values && (
              <text x={325} y={315} className="dp-state" textAnchor="middle">
                {s.mdr === null ? '?' : s.mdr === word ? 'instr.' : String(s.mdr)}
              </text>
            )}
          </g>
          <g {...block('ctrl')}>
            <ellipse cx={445} cy={75} rx={45} ry={32} />
            <text x={445} y={73} className="dp-title" textAnchor="middle">Control</text>
            <text x={445} y={86} className="dp-pin" textAnchor="middle">tilstandsmaskin</text>
          </g>
          <g {...block('wbmux')}>
            <rect x={395} y={280} width={22} height={72} rx={11} />
            <text x={406} y={299} className="dp-mux-in" textAnchor="middle">0</text>
            <text x={406} y={339} className="dp-mux-in" textAnchor="middle">1</text>
          </g>
          <g {...block('regs')}>
            <rect x={430} y={180} width={130} height={160} rx={4} />
            <text x={435} y={199} className="dp-pin">Read register 1</text>
            <text x={435} y={225} className="dp-pin">Read register 2</text>
            <text x={435} y={251} className="dp-pin">Write register</text>
            <text x={435} y={319} className="dp-pin">Write data</text>
            <text x={555} y={209} className="dp-pin" textAnchor="end">Read data 1</text>
            <text x={555} y={293} className="dp-pin" textAnchor="end">Read data 2</text>
            {regNote && (
              <text x={495} y={334} className="dp-note" textAnchor="middle">
                {regNote}
              </text>
            )}
          </g>
          <text x={495} y={354} className="dp-caption" textAnchor="middle">Registers</text>
          <g {...block('immgen')}>
            <ellipse cx={460} cy={420} rx={34} ry={18} />
            <text x={460} y={424} className="dp-title" textAnchor="middle">Imm Gen</text>
          </g>
          {reg('a', 575, 186, 40, 40, 'A', s.a)}
          {reg('b', 575, 270, 40, 40, 'B', s.b)}
          <g {...block('srca')}>
            <rect x={650} y={136} width={22} height={70} rx={11} />
            <text x={661} y={153} className="dp-mux-in" textAnchor="middle">0</text>
            <text x={661} y={193} className="dp-mux-in" textAnchor="middle">1</text>
          </g>
          <text x={632} y={310} className="dp-const">4</text>
          <g {...block('srcb')}>
            <rect x={650} y={270} width={22} height={104} rx={11} />
            <text x={661} y={287} className="dp-mux-in" textAnchor="middle">0</text>
            <text x={661} y={309} className="dp-mux-in" textAnchor="middle">1</text>
            <text x={661} y={331} className="dp-mux-in" textAnchor="middle">2</text>
            <text x={661} y={353} className="dp-mux-in" textAnchor="middle">3</text>
          </g>
          <g {...block('alu')}>
            <polygon points="710,150 770,185 770,335 710,370 710,290 722,260 710,230" />
            <text x={744} y={256} className="dp-title" textAnchor="middle">ALU</text>
            {values && sim.alu !== null && (
              <text x={744} y={272} className="dp-state" textAnchor="middle">
                = {sim.alu}
              </text>
            )}
            <text x={766} y={214} className="dp-pin" textAnchor="end">Zero</text>
          </g>
          <g {...block('aluctl')}>
            <ellipse cx={740} cy={434} rx={34} ry={18} />
            <text x={740} y={432} className="dp-small" textAnchor="middle">ALU</text>
            <text x={740} y={443} className="dp-small" textAnchor="middle">control</text>
          </g>
          {reg('aluout', 800, 240, 56, 44, 'ALUOut', s.aluOut)}

          {values && (
            <g className="dp-pills">
              {(Object.keys(W) as McWire[]).map((w) => {
                const p = W[w].pill
                const x = val[w]
                if (!p || x === null || x === undefined || !on(w)) return null
                return <Pill key={w} at={p} text={x} unknown={x === '?'} />
              })}
            </g>
          )}

          <g>
            {(Object.keys(C) as McSignal[]).map((id) => {
              const c = C[id]
              const x = ctlValue(id)
              const wide = x.length > 1
              return (
                <g key={id}>
                  <text x={c.name[0]} y={c.name[1]} className="dp-ctl-name" textAnchor="middle">
                    {id}
                  </text>
                  <g className={`dp-badge ${ctlClass(id)}${wrong.includes(id) ? ' is-wrong' : ''}`} transform={`translate(${c.badge[0]} ${c.badge[1]})`}>
                    <rect x={wide ? -12 : -8} y={-8} width={wide ? 24 : 16} height={16} rx={8} />
                    <text y={3.6} textAnchor="middle">
                      {x}
                    </text>
                  </g>
                </g>
              )
            })}
          </g>
        </svg>
      </div>
      <figcaption className="dp-caption-bar" aria-live="polite">
        {hover
          ? blockInfo[hover]
          : 'Hold over en del av figuren for å se hva den gjør. Blå ledninger brukes i denne sykelen. Tallene i registrene er verdiene ved starten av sykelen.'}
      </figcaption>
    </figure>
  )
}

function Pill({ at, text, unknown }: { at: Pt; text: string; unknown?: boolean }) {
  const w = text.length * 5.7 + 10
  return (
    <g className={`dp-pill${unknown ? ' is-unknown' : ''}`} transform={`translate(${at[0]} ${at[1]})`}>
      <rect x={-w / 2} y={-8} width={w} height={16} rx={4} />
      <text y={3.4} textAnchor="middle">
        {text}
      </text>
    </g>
  )
}
