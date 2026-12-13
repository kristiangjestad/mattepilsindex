// Eksamenen med dine svar som markdown, til å lime inn hos den som skal rette. Uten fasit.
import { fieldGrid, fieldKey, type Exam, type Problem } from '../data/types'
import type { AnswerState } from './store'

const NONE = '*(ikke besvart)*'
const join = (...parts: string[]) => parts.filter(Boolean).join('\n\n')
const letter = (i: number) => String.fromCharCode(97 + i)

function answerMd(p: Problem, a: AnswerState | undefined) {
  if (p.choices) {
    const picked = a?.picked ?? []
    return join(
      p.choices.map((c, i) => `${letter(i)}) ${c.text}`).join('\n'),
      `**Mitt svar:** ${picked.length ? [...picked].sort((x, y) => x - y).map(letter).join(', ') : NONE}`,
    )
  }
  if (p.fields) {
    const v = (key: string) => a?.fields?.[key]?.trim() ?? ''
    const any = p.fields.some((f) => v(fieldKey(f)))
    if (!any) return `**Mitt svar:** ${NONE}`
    if (p.fields.every((f) => f.row)) {
      const { rows, cols, cell } = fieldGrid(p.fields)
      const value = (r: string, c: string) => {
        const f = cell(r, c)
        return f ? v(fieldKey(f)) || '–' : ''
      }
      return join('**Mitt svar:**', [`| | ${cols.join(' | ')} |`, `|---|${cols.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r} | ${cols.map((c) => value(r, c)).join(' | ')} |`)].join('\n'))
    }
    return join('**Mitt svar:**', p.fields.map((f) => `- ${f.label}: ${v(fieldKey(f)) || '–'}`).join('\n'))
  }
  const text = a?.text?.trim()
  return text ? join('**Mitt svar:**', text) : `**Mitt svar:** ${NONE}`
}

/**
 * `answer(id)` gir svaret ditt på oppgaven eller antagelsesfeltet med nummer `id` i eksamenen. `include` velger oppgavene
 * (f.eks. bare dem i pensum), og seksjoner uten noen av dem faller bort.
 */
export function handInMd(exam: Exam, answer: (id: string) => AnswerState | undefined, include: (id: string) => boolean = () => true) {
  return join(
    `# TDT4160 ${exam.id.toUpperCase()} ${exam.title}: mine svar`,
    ...exam.sections.map((s) => {
      const problems = s.problems.filter((p) => include(p.id))
      if (!problems.length) return ''
      const assumptions = s.assumptions && answer(s.assumptions.id)?.text?.trim()
      return join(
        `## Oppgave ${s.num}: ${s.title}`,
        s.context ?? '',
        ...problems.map((p) => join(`### Oppgave ${p.id}${p.points != null ? ` (${p.points} p)` : ''}`, p.q, answerMd(p, answer(p.id)))),
        assumptions ? `**Antagelser:**\n\n${assumptions}` : '',
      )
    }),
  )
}
