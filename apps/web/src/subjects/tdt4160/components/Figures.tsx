// Figurene fra eksamenssettet, i samme størrelse og på samme sted som i PDF-en. Et klikk åpner figuren i full
// størrelse, og beskrivelsen i tekst (for skjermlesere, chatboten og når bildet er vanskelig å lese) ligger lukket under.
import { useRef } from 'react'
import { Md } from '#/shared/components/Md'
import type { ExamId, Figure } from '../data/types'
import { placeFigures } from '../lib/figures'

export const figureUrl = (exam: ExamId, f: Figure) => `/tdt4160/eksamen/${exam}/${f.src}`

/** Teksten med figurene der `{{figur}}` står, og resten av figurene over. */
export function MdWithFigures({ exam, text, figures }: { exam: ExamId; text?: string; figures?: Figure[] }) {
  const { top, parts } = placeFigures(text, figures)
  return (
    <>
      <Figures exam={exam} figures={top} />
      {parts.map((part, i) => (part.kind === 'md' ? <Md key={i}>{part.text}</Md> : <ExamFigure key={part.f.src} exam={exam} f={part.f} />))}
    </>
  )
}

export function Figures({ exam, figures }: { exam: ExamId; figures?: Figure[] }) {
  if (!figures?.length) return null
  return (
    <div className="exam-figs">
      {figures.map((f) => <ExamFigure key={f.src} exam={exam} f={f} />)}
    </div>
  )
}

function ExamFigure({ exam, f }: { exam: ExamId; f: Figure }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <figure className="exam-fig" style={{ ['--fig-scale' as string]: f.scale ?? 1 }}>
      <button type="button" className="exam-fig-btn" onClick={() => dialog.current?.showModal()} title="Vis i full størrelse">
        <img src={figureUrl(exam, f)} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
      </button>
      {f.text && (
        <details className="exam-fig-text">
          <summary>Figuren som tekst</summary>
          <Md>{f.text}</Md>
        </details>
      )}
      <FigureDialog ref={dialog} exam={exam} figures={[f]} />
    </figure>
  )
}

/**
 * Knapp på en deloppgave som bruker figuren i seksjonen. Inspera viser figuren på hver side; her står den én gang
 * øverst i seksjonen, så knappen sparer scrollingen opp.
 */
export function FigureButton({ exam, figures }: { exam: ExamId; figures?: Figure[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  if (!figures?.length) return null
  return (
    <>
      <button type="button" className="btn btn-sm" onClick={() => dialog.current?.showModal()}>
        {figures.length > 1 ? 'Se figurene' : 'Se figuren'}
      </button>
      <FigureDialog ref={dialog} exam={exam} figures={figures} />
    </>
  )
}

function FigureDialog({ ref, exam, figures }: { ref: React.Ref<HTMLDialogElement>; exam: ExamId; figures: Figure[] }) {
  return (
    <dialog
      ref={ref}
      className="exam-fig-dialog"
      aria-label={figures.map((f) => f.alt).join(', ')}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      <form method="dialog">
        <button type="submit" className="btn btn-sm exam-fig-close">Lukk</button>
      </form>
      {figures.map((f) => <img key={f.src} src={figureUrl(exam, f)} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />)}
    </dialog>
  )
}
