import { expect, test } from 'bun:test'
import type { Exam } from '../data/types'
import { handInMd } from './handIn'
import type { AnswerState } from './store'

const exam = {
  id: 'd25',
  title: 'Ordinær eksamen 2025',
  relevance: 1,
  about: '',
  links: { questions: '', solution: '' },
  sections: [
    {
      num: '1',
      title: 'Koding',
      context: 'Figuren som tekst.',
      problems: [
        { id: '1.1', topic: '2', kind: 'svar', points: 4, q: 'Kod instruksjonen.', fields: [{ label: 'Opcode', answer: '0110011' }, { label: 'rd', answer: '00001' }] },
        { id: '1.2', topic: '2', kind: 'forklar', q: 'Forklar.', answer: 'HEMMELIG FASIT' },
        { id: '1.3', topic: '2', kind: 'flervalg', q: 'Velg.', choices: [{ text: 'Ja', correct: true }, { text: 'Nei', correct: false }] },
        { id: '1.4', topic: '3', kind: 'svar', q: 'Tabell.', fields: [{ row: 'Sykel 1', label: 'PCWrite', answer: '1' }, { row: 'Sykel 2', label: 'PCWrite', answer: '0' }] },
      ],
      assumptions: { id: '1.5', q: 'Antagelser?' },
    },
  ],
} as unknown as Exam

const answers: Record<string, AnswerState> = {
  '1.1': { fields: { Opcode: '0110011' } },
  '1.3': { picked: [1] },
  '1.4': { fields: { 'Sykel 2 · PCWrite': '0' } },
  '1.5': { text: 'Antar little endian.' },
}

test('eksamenen med dine svar, uten fasit', () => {
  const md = handInMd(exam, (id) => answers[id])
  expect(md).toContain('# TDT4160 D25 Ordinær eksamen 2025: mine svar')
  expect(md).toContain('Figuren som tekst.')
  expect(md).toContain('### Oppgave 1.1 (4 p)')
  expect(md).toContain('- Opcode: 0110011\n- rd: –')
  expect(md).toContain('### Oppgave 1.2\n\nForklar.\n\n**Mitt svar:** *(ikke besvart)*')
  expect(md).toContain('a) Ja\nb) Nei\n\n**Mitt svar:** b')
  expect(md).toContain('| Sykel 1 | – |\n| Sykel 2 | 0 |')
  expect(md).toContain('**Antagelser:**\n\nAntar little endian.')
  expect(md).not.toContain('HEMMELIG FASIT')
  expect(md).not.toContain('00001')
})

test('bare oppgavene som er valgt', () => {
  const md = handInMd(exam, (id) => answers[id], (id) => id !== '1.2')
  expect(md).not.toContain('Oppgave 1.2')
  expect(md).toContain('Oppgave 1.1')
  expect(handInMd(exam, (id) => answers[id], () => false)).not.toContain('Koding')
})
