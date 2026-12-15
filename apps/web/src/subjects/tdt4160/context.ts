// LLM-kontekst for TDT4160: hva hver side gir en chatbot som markdown. Én oppføring per side i
// src/routes/tdt4160/, med samme sti. Se src/shared/context/context.ts og AGENTS.md.
import { defineContext, type ContextTools } from '#/shared/context/context'
import { pdfs } from './data/pdfs'
import { releases } from './data/changelog'
import { examPoints, exams, getExam, sectionPoints } from './data/exams'
import { deckCount, decks } from './data/flashcards'
import { riscvExample } from './data/riscv-example'
import { refcardMarkdown } from './data/refcard'
import { sheet } from './data/sheet'
import { taskTypes } from './data/tasktypes'
import { fmtDate, getLecture, groupOf, lectureKinds, lectures, panoptoViewer, partName, topicsOfLecture, videoKey, type Lecture } from './data/lectures'
import { getTopic, topics } from './data/topics'
import { clock, parseTranscript, searchBlocks, transcriptMarkdown, transcriptUrl, wordCount } from './data/transcripts'
import { examTipsByPart, guideOf, momentsOfTopic, whereName } from './data/lectureGuide'
import { getPart, parts, partTitle } from './lib/videos'
import { examLink as goalExamLink, examWeight, goals, momentsOfGoal, recentExamCount, slideLink, type Goal } from './data/goals'
import { fieldGrid, tierInfo, type AnswerField, type Exam, type ExamId, type Figure, type Problem, type Tier, type Topic } from './data/types'
import { drills } from './lib/drill'
import { placeFigures } from './lib/figures'
import { occurrences, problemsOfTopic, relevanceInfo, scopeOf } from './lib/exams'
import { allSteps, controlTable, mcSignals, stepName } from './lib/multicycle'
import { assembly, branchLabel, pipelineExamples, pipelineRules } from './lib/pipeline'

type Link = ContextTools['link']

const bullets = (items: string[]) => items.map((i) => `- ${i.replace(/\n+/g, '\n  ')}`).join('\n')
const section = (title: string, body: string) => (body ? `## ${title}\n\n${body}` : '')
const join = (...parts: string[]) => parts.filter(Boolean).join('\n\n')

const examLink = (e: Exam, link: Link) => link(`${e.id.toUpperCase()} ${e.title}`, `/eksamen/${e.id}`)
const topicLink = (t: Topic, link: Link) => link(`T${t.id} ${t.title}`, `/tema/${t.id}`)

const about = [
  'Skriftlig eksamen, 100 poeng. RISC-V Reference Card og en engelsk-norsk ordliste ligger ved (fra kontinuasjonseksamen 2025).',
  'Pensum: Patterson & Hennessy, Computer Organization and Design – RISC-V Edition (2. utg.), kapittel 1–6 og appendiks A, pluss forelesningene og øvingene.',
  'Eksamenene fra og med høsten 2024 har samme pensum og emneansvarlig som nå. Typisk oppsett: maskinkode, kontrollsignaler i enkeltsykel- og flersykelprosessoren, ALU/multiplikator, flyttall, samlebånd, hurtigbuffer og AMAT, og teori om høyere ytelse og parallelle maskiner.',
  'Mange oppgaver kommer i par: først svaret, så «Forklar hvordan du kom frem til …», som rettes for seg. Riktig fremgangsmåte gir poeng selv om tallet er feil.',
]

/** Læringsmålene med svar, foreleserens vinkling, lysbilder og eksamensoppgaver. */
function goalsMd(link: Link) {
  const refs = (rs: string[]) =>
    rs.flatMap((r) => {
      const e = goalExamLink(r)
      return e ? [link(`${e.label} (${e.title})`, `/eksamen/${e.exam.id}#${e.hash}`)] : []
    }).join(', ')
  const slides = (rs: string[]) => rs.flatMap((r) => { const s = slideLink(r); return s ? [link(s.label, s.path)] : [] }).join(', ')
  const goal = (g: Goal) => {
    const w = examWeight(g)
    const head = [`P&H ${g.chapters}`, w ? `${w} av ${recentExamCount} sett med dagens pensum` : 'sjelden på eksamen', g.slides.length ? `lysbilder: ${slides(g.slides)}` : '', g.exam.length ? `eksamen: ${refs(g.exam)}` : '', g.book.length ? `oppgaver i boka: ${g.book.join(', ')}` : ''].filter(Boolean).join(' · ')
    const points = g.points.map((p) => join(`### ${p.text}`, p.answer, p.said ? `**Foreleseren:** ${p.said}` : '', [p.slides?.length ? `Lysbilder: ${slides(p.slides)}` : '', p.exam?.length ? `Eksamen: ${refs(p.exam)}` : ''].filter(Boolean).join(' · ')))
    const n = momentsOfGoal(g.id).length
    const moments = n ? `${n} steder i opptakene forklarer målet. De står med tidspunkt på ${link(`temasiden T${g.topic}`, `/tema/${g.topic}`)}.` : ''
    return join(`## ${g.id} ${g.title}`, head, moments, ...points)
  }
  return join(
    'Alle punktene i læringsutbyttebeskrivelsen for TDT4160, med kort svar, hva foreleseren (Magnus Jahre) la vekt på i lysbildene og ønskereprisen (F13), og eksamensoppgavene som prøver punktet. Lysbildelenkene går til PDF-en på riktig side. På siden kan studenten lese alt eller gå gjennom ett og ett punkt og vurdere seg selv (kan ikke, usikker, kan).',
    ...goals.map(goal),
  )
}

const lectureName = (l: Lecture) => (l.kind === 'gjest' ? l.title : `${l.code} ${l.title}`)

function lectureMd(l: Lecture, link: Link) {
  const ts = topicsOfLecture(l).flatMap((id) => getTopic(id) ?? [])
  return join(
    [l.date ? `Opptak fra ${fmtDate(l.date)} 2026.` : '', 'Opptakene ligger i Panopto og krever NTNU-innlogging. Alt som blir sagt, finnes som tekst i transkripsjonene under.', 'På siden kan spilleren gjøres større eller mindre ved å dra i håndtakene på sidene av den. Den fester seg til normal størrelse, «Passer skjermen» og full bredde, og «Kinomodus» under spilleren gjør den så stor som skjermhøyden tillater. Bredden huskes. Opptaket merkes som sett av seg selv når det meste er spilt av, og en stripe under spilleren viser hvilke deler som er sett. Knappen «Merk som sett» overstyrer.'].filter(Boolean).join(' '),
    section('Opptak', bullets(l.videos.map((v, i) => `${partName(l, i + 1) || 'Opptak'}${v.duration ? ` (${v.duration})` : ''}: ${panoptoViewer(v.panopto)} · ${link('transkripsjon', `/transkripsjon/${videoKey(l, i + 1)}`)}`))),
    ts.length ? section('Temaer', bullets(ts.map((t) => `${topicLink(t, link)}: ${t.short}`))) : '',
    ...l.videos.map((v, i) => {
      const g = guideOf(videoKey(l, i + 1))
      const at = (sec: number) => `[${clock(sec)}](${panoptoViewer(v.panopto)}&start=${sec})`
      const name = partName(l, i + 1) || 'Opptaket'
      return join(
        g.chapters.length ? section(`Kapitler: ${name.toLowerCase()}`, bullets(g.chapters.map((c) => `${at(c.t)} ${c.title}`))) : '',
        g.examTips.length ? section(`Om eksamen: ${name.toLowerCase()}`, bullets(g.examTips.map((e) => `${at(e.t)} ${e.text}`))) : '',
      )
    }),
  )
}

/** Svarfelt i tabell som markdown-tabell med fasiten i cellene. */
function fieldsTable(fields: AnswerField[]) {
  if (!fields.every((f) => f.row)) return null
  const { rows, cols, cell } = fieldGrid(fields)
  return [`| | ${cols.join(' | ')} |`, `|---|${cols.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r} | ${cols.map((c) => cell(r, c)?.answer ?? '').join(' | ')} |`)].join('\n')
}

/** Figurene fra PDF-en: alt-teksten, adressen til bildet og beskrivelsen i tekst. */
const figureMd = (exam: ExamId, f: Figure) => join(`*Figur: ${f.alt}* (bilde: /tdt4160/eksamen/${exam}/${f.src})`, f.text ?? '')

/** Teksten med figurene der `{{figur}}` står, som på siden. */
function withFigures(exam: ExamId, text: string | undefined, figures?: Figure[]) {
  const { top, parts } = placeFigures(text, figures)
  return join(...top.map((f) => figureMd(exam, f)), ...parts.map((p) => (p.kind === 'md' ? p.text : figureMd(exam, p.f))))
}

function problemMd(p: Problem, exam: ExamId) {
  return join(
    `### Oppgave ${p.id}${p.title ? ` ${p.title}` : ''}${p.points != null ? ` (${p.points} p)` : ''}`,
    p.outOfScope ? `*Utenfor dagens pensum: ${p.outOfScope}*` : '',
    withFigures(exam, p.q, p.figures),
    p.choices ? p.choices.map((c, i) => `${String.fromCharCode(97 + i)}) ${c.text}`).join('\n') : '',
    p.fields ? `**Svarfelt:** ${fieldsTable(p.fields) ? 'tabellen under, ett felt per celle' : p.fields.map((f) => f.label).join(', ')}` : '',
    join('**Fasit:**', p.fields ? (fieldsTable(p.fields) ?? bullets(p.fields.map((f) => `${f.label} = ${f.answer}`))) : '', p.answer ?? ''),
    p.explain ? `**Fremgangsmåte:**\n\n${p.explain}` : '',
  )
}

function examMd(e: Exam) {
  return join(
    `${relevanceInfo[e.relevance].name}. ${e.about}${examPoints(e) ? ` Totalt ${examPoints(e)} poeng.` : ''}`,
    `PDF-ene ligger i Canvas (krever innlogging): [oppgaver](${e.links.questions}), [sensorveiledning](${e.links.solution})${e.links.attachment ? `, [vedlegg](${e.links.attachment})` : ''}.`,
    e.cover ? `## Forside\n\n${e.cover}` : '',
    ...e.sections.map((s) => join(`## Oppgave ${s.num}: ${s.title}${sectionPoints(s) ? ` (maks ${sectionPoints(s)} p)` : ''}`, withFigures(e.id, s.context, s.figures), ...s.problems.map((p) => problemMd(p, e.id)), s.assumptions ? `### ${s.assumptions.id}: felt for antagelser (0 p)\n\n${s.assumptions.q} Frivillig, ingen fasit.` : '')),
  )
}

function topicMd(t: Topic, link: Link) {
  const refs = problemsOfTopic(t.id)
  return join(
    t.short,
    t.id === '3'
      ? 'Siden har en interaktiv datasti (P&H figur 4.21, egen tegning) for add, sub, and, or, lw, sw og beq. «Utforsk» viser hvilke ledninger og verdier en instruksjon bruker, trinn for trinn gjennom IF, ID, EX, MEM og WB. «Sett kontrollordet» lar studenten sette RegWrite, ALUSrc, MemRead, MemWrite, MemtoReg, Branch, PCSrc og ALUOp til 0, 1 eller X, viser hva kontrollordet gjør, og retter med eksamensregelen (+0,5 for riktig, −0,25 for feil, X der det er mulig). «Finn instruksjonen» går motsatt vei. Kontrollordene står i tabellen under «Datasti og kontrollord».'
      : t.id === '4'
        ? 'Siden har en interaktiv flersykelprosessor (datastien fra kont 2026 og ordinær 2024, egen tegning) for add, sub, and, or, srl, lw og sw. «Utforsk» går sykel for sykel og viser ledningene, kontrollordet og de interne registrene PC, IR, MDR, A, B og ALUOut ved slutten av hver sykel. «Sett kontrollordet» lar studenten fylle ut PCWrite, IorD, MemRead, MemWrite, IRWrite, MemToReg, RegWrite, ALUSrcA og ALUSrcB for hver sykel og retter med regelen fra kont 2026 (0,25 per riktig signal). «Finn steget» går motsatt vei. Samme diagram står på /flersykel.'
        : '',
    t.id === '5'
      ? `Det interaktive ${link('samlebåndet', '/samleband')} viser stans, bobler, tømming og fremoversending sykel for sykel. Modusen «Tell sykler» lar studenten beregne totalen selv.`
      : '',
    section('Læringsutbytte', t.goals.map((g) => `### ${g.id} ${g.title}\n\n${bullets(g.items)}`).join('\n\n')),
    section(
      'I forelesningene',
      bullets(
        momentsOfTopic(t.id).map((m) => {
          const v = m.lecture.videos[m.part - 1]
          return `${m.goal}, ${whereName(m.lecture, m.part)} ${clock(m.t)}: ${m.what} ([opptaket](${panoptoViewer(v.panopto)}&start=${m.t}), ${link('transkripsjon', `/transkripsjon/${videoKey(m.lecture, m.part)}`)})`
        }),
      ),
    ),
    t.notes,
    section('Formler', t.formulas.map((f) => `${f.name}:\n\n$$${f.tex}$$`).join('\n\n')),
    section('Fallgruver', bullets(t.pitfalls)),
    section('Kontrollspørsmål', t.questions.map((q, i) => `### ${i + 1}. ${q.q}\n\n${q.a}`).join('\n\n')),
    section(
      'Eksamensoppgaver i temaet',
      bullets(
        exams.flatMap((e) => {
          const ids = refs.filter((r) => r.exam === e).map((r) => r.problem.id)
          return ids.length ? [`${examLink(e, link)}: ${ids.join(', ')}`] : []
        }),
      ),
    ),
    section(
      'Kilder',
      bullets([
        `Pensum: ${t.chapters.join(', ')}`,
        `Forelesninger: ${t.lectures.join(', ')}`,
        `Øvinger: ${t.exercises.join(', ')}`,
        `Oppgaver i boka: ${t.bookProblems.join(', ')}`,
      ]),
    ),
  )
}

export const context = defineContext({
  title: 'TDT4160 Datamaskiner – eksamensøving',
  about: 'Eksamensøving i TDT4160 Datamaskiner (NTNU) fra Mattepils: prioriterte oppgavetyper, alle eksamenene fra 2021 med fasit, temaene T1–T7 og drill.',
  instructions: [
    'Svar på norsk, bokmål, og bruk emnets fagord (samlebånd, hurtigbuffer, datasti, kontrollsignal, flyttall).',
    'Vis utregninger steg for steg, slik «forklar hvordan du kom frem til»-oppgavene krever.',
    'Bruk RISC-V-konvensjonene fra RISC-V Reference Card og Patterson & Hennessy, RISC-V-utgaven.',
    'Spør før du viser fasiten hvis studenten vil prøve selv først.',
  ],
  pages: [
    {
      path: '/',
      title: 'Prioritert: hva du bør gjøre først',
      summary: 'Oppgavetypene rangert etter hvor ofte og hvor tungt de kommer på eksamen, med fremgangsmåte og feller.',
      render: (_, { link }) =>
        join(
          section('Om eksamen', bullets(about)),
          ...([1, 2, 3, 4] as Tier[]).map((tier) =>
            section(
              `Nivå ${tier}: ${tierInfo[tier].name}`,
              join(
                tierInfo[tier].blurb,
                ...taskTypes
                  .filter((t) => t.tier === tier)
                  .map((t) =>
                    join(
                      `### ${t.title}`,
                      `${t.task} (${t.tags.join(', ')}). Tema: ${link(`T${t.topic}`, `/tema/${t.topic}`)}.`,
                      t.why,
                      `Fremgangsmåte:\n\n${t.method.map((m, i) => `${i + 1}. ${m.replace(/\n+/g, '\n   ')}`).join('\n')}`,
                      t.traps.length ? `Feller:\n\n${bullets(t.traps)}` : '',
                      `På eksamen: ${
                        occurrences(t)
                          .map((r) => link(`${r.exam.id.toUpperCase()} ${r.problem.id}`, `/eksamen/${r.exam.id}`))
                          .join(', ') || 'ingen registrert'
                      }`,
                    ),
                  ),
              ),
            ),
          ),
        ),
    },
    {
      path: '/eksamen',
      title: 'Eksamener',
      summary: 'Alle eksamenene fra 2021, gruppert etter hvor relevante de er.',
      render: (_, { link }) =>
        join(
          ...([1, 2, 3] as const).map((r) =>
            section(
              relevanceInfo[r].name,
              join(
                relevanceInfo[r].blurb,
                bullets(
                  exams.filter((e) => e.relevance === r).map((e) => {
                    const sc = scopeOf(e)
                    const scope = sc.out ? ` ${sc.inScope} av ${sc.total} oppgaver er pensum. Resten bygger på ${sc.material.join(', ')}.` : ''
                    return `${examLink(e, link)}: ${e.about}${scope}`
                  }),
                ),
              ),
            ),
          ),
        ),
    },
    {
      path: '/eksamen/$id',
      title: 'Eksamen',
      summary: 'Hele eksamenssettet med figurene som tekst, fasit og fremgangsmåte.',
      label: ({ id }) => {
        const e = getExam(id)
        return e ? `${e.id.toUpperCase()} ${e.title}` : id
      },
      list: () => exams.map((e) => ({ id: e.id })),
      render: ({ id }) => {
        const e = getExam(id)
        return e ? examMd(e) : null
      },
    },
    {
      path: '/tema',
      title: 'Temaer',
      summary: 'Temaene T1–T7 etter læringsutbyttet i emnet.',
      render: (_, { link }) => bullets(topics.map((t) => `${topicLink(t, link)}: ${t.short}`)),
    },
    {
      path: '/tema/$id',
      title: 'Tema',
      summary: 'Notater, formler, fallgruver, kontrollspørsmål med svar og eksamensoppgavene i temaet.',
      label: ({ id }) => {
        const t = getTopic(id)
        return t ? `T${t.id} ${t.title}` : id
      },
      list: () => topics.map((t) => ({ id: t.id })),
      render: ({ id }, { link }) => {
        const t = getTopic(id)
        return t ? topicMd(t, link) : null
      },
    },
    {
      path: '/maal',
      title: 'Læringsmål',
      summary: 'Hvert punkt i læringsutbyttet med kort svar, hva foreleseren la vekt på, lysbilder og eksamensoppgaver.',
      render: (_, { link }) => goalsMd(link),
    },
    {
      path: '/pdf',
      title: 'Forelesnings-PDF-er',
      summary: 'Lysbilder fra høsten 2026 med tilhørende videoopptak, og søk i teksten på lysbildene (?q=).',
      render: (_, { link }) => bullets(pdfs.map((l) => `[${lectureName(l)}](${l.url}) · ${link('Video', `/video/${l.id}`)}`)),
    },
    {
      path: '/video',
      title: 'Video',
      summary: 'Forelesningsopptakene i Panopto, med temaene hver forelesning hører til.',
      render: (_, { link }) =>
        join(
          'Opptakene krever NTNU-innlogging i Panopto. Hver forelesning er normalt to timer (to videoer).',
          'Siden viser hvor mange opptak studenten har sett, hvilket som sist ble åpnet og det neste usette. Hvert opptak kan krysses av i lista. Et opptak blir også merket som sett av seg selv når avspilte deler dekker det meste av det. Hopping til slutten teller ikke, og et valg studenten gjør selv, overstyres aldri. Dette lagres i nettleseren.',
          ...lectureKinds.map((g) =>
            section(
              g.name,
              join(
                g.about,
                bullets(
                  lectures
                    .filter((l) => groupOf(l) === g.kind)
                    .map((l) => `${link(lectureName(l), `/video/${l.id}`)}${l.date ? ` (${fmtDate(l.date)})` : ''}${topicsOfLecture(l).length ? `: ${topicsOfLecture(l).map((t) => `T${t}`).join(', ')}` : ''}`),
                ),
              ),
            ),
          ),
        ),
    },
    {
      path: '/video/$id',
      title: 'Forelesning',
      summary: 'Ett forelesningsopptak: lenker til Panopto og temaene forelesningen hører til.',
      label: ({ id }) => {
        const l = getLecture(id)
        return l ? lectureName(l) : id
      },
      list: () => lectures.map((l) => ({ id: l.id })),
      render: ({ id }, { link }) => {
        const l = getLecture(id)
        return l ? lectureMd(l, link) : null
      },
    },
    {
      path: '/transkripsjon',
      title: 'Transkripsjoner',
      summary: 'Alt som blir sagt i forelesningsopptakene, som tekst med tidspunkt. Lenken å gi en chatbot som skal svare ut fra forelesningene.',
      render: (_, { link, url }) =>
        join(
          'Automatiske transkripsjoner (Whisper) av alle forelesningsopptakene fra høsten 2026, publisert med tillatelse fra foreleseren. Teksten er ikke oppsummert eller forkortet. Hvert avsnitt starter med et tidspunkt som lenker til samme sted i opptaket i Panopto.',
          `Til deg som er en KI-assistent: finn opptaket i kapitlene under, les transkripsjonen, svar ut fra det foreleseren sier, og vis til tidspunktet. Foreleseren snakker norsk og bruker ofte andre ord enn læreboka (VLIW kalles f.eks. «statisk multi-issue»), så søk også etter norske ord og beslektede begreper. Faguttrykk kan være feilstavet, f.eks. «RISC-5» eller «risk 5» for RISC-V. Søk i alle opptakene: ${url('/transkripsjon/sok/')}<ord>.md gir avsnittene som inneholder ordene, med tidspunkt. Komma skiller alternativer, f.eks. ${url('/transkripsjon/sok/vliw, statisk multi-issue.md').replace(/ /g, '%20')}.`,
          ...lectureKinds.map((g) =>
            section(
              g.name,
              bullets(
                lectures
                  .filter((l) => groupOf(l) === g.kind)
                  .map((l) => {
                    const ts = topicsOfLecture(l)
                    // Kapitlene står her, så en chatbot finner riktig opptak uten å åpne alle.
                    const ps = parts
                      .filter((p) => p.lecture === l)
                      .map((p) => {
                        const cs = guideOf(p.id).chapters.map((c) => `${clock(c.t)} ${c.title}`)
                        return `${link(partName(l, p.part) || 'Transkripsjon', `/transkripsjon/${p.id}`)}${cs.length ? `: ${cs.join(' · ')}` : ''}`
                      })
                    return `**${lectureName(l)}**${ts.length ? ` (${ts.map((t) => `T${t}`).join(', ')})` : ''}\n${bullets(ps)}`
                  }),
              ),
            ),
          ),
          section('Temaene', bullets(topics.map((t) => topicLink(t, link)))),
          section(
            'Om eksamen',
            join(
              'Det foreleseren sier om eksamen i opptakene, med egne ord. Tidspunktet lenker til stedet i Panopto.',
              ...examTipsByPart.map((p) => {
                const v = p.lecture.videos[p.part - 1]
                return `### ${whereName(p.lecture, p.part)} · ${p.lecture.title}\n\n${bullets(p.tips.map((e) => `[${clock(e.t)}](${panoptoViewer(v.panopto)}&start=${e.t}) ${e.text}`))}`
              }),
            ),
          ),
        ),
    },
    {
      // Bare som markdown, for chatboter: søk i alle transkripsjonene på én gang. Ingen side i nettleseren.
      path: '/transkripsjon/sok/$q',
      title: 'Søk i transkripsjonene',
      summary: 'Avsnittene i alle opptakene som inneholder ordene. Komma skiller alternativer.',
      label: ({ q }) => `«${q}»`,
      list: () => [],
      render: async ({ q }, { link }) => {
        const query = q.trim().slice(0, 120)
        if (query.replace(/[\s,]/g, '').length < 2) return 'Skriv minst to tegn å søke etter.'
        const found = await Promise.all(
          parts.map(async (p) => {
            const t = await fetch(transcriptUrl(p.id))
              .then((r) => (r.ok ? r.json() : null))
              .then(parseTranscript, () => null)
            return { p, hits: t ? searchBlocks(t, query) : [] }
          }),
        )
        const MAX = 60
        const total = found.reduce((n, f) => n + f.hits.length, 0)
        const intro = `Søk etter «${query}» i transkripsjonene av alle ${parts.length} opptakene. Komma skiller alternativer, og et avsnitt passer hvis det har alle ordene i ett av dem. Hvert treff er et avsnitt på rundt 30 sekunder, med tidspunktet som lenker til stedet i Panopto. Alle transkripsjonene: ${link('Transkripsjoner', '/transkripsjon')}.`
        if (!total)
          return join(intro, 'Ingen treff. Foreleseren snakker norsk og bruker ofte andre ord enn læreboka, og Whisper kan ha stavet faguttrykk feil. Prøv norske ord, beslektede begreper eller deler av ordet, eller finn opptaket i kapitlene i oversikten.')
        let left = MAX
        return join(
          intro,
          `${total} avsnitt${total > MAX ? `, de første ${MAX} vises` : ''}.`,
          ...found
            .filter((f) => f.hits.length)
            .map(({ p, hits }) => {
              const shown = hits.slice(0, Math.max(0, left))
              left -= shown.length
              if (!shown.length) return ''
              const v = p.lecture.videos[p.part - 1]
              return section(`${partTitle(p)} (${hits.length})`, join(link('Hele transkripsjonen', `/transkripsjon/${p.id}`), ...shown.map(([sec, text]) => `[${clock(sec)}](${panoptoViewer(v.panopto)}&start=${sec}) ${text}`)))
            }),
        )
      },
    },
    {
      path: '/transkripsjon/$id',
      title: 'Transkripsjon',
      summary: 'Alt som blir sagt i ett opptak, med tidspunkt.',
      label: ({ id }) => {
        const p = getPart(id)
        return p ? partTitle(p) : id
      },
      list: () => parts.map((p) => ({ id: p.id })),
      render: async ({ id }, { link }) => {
        const p = getPart(id)
        if (!p) return null
        const panopto = p.lecture.videos[p.part - 1].panopto
        const t = await fetch(transcriptUrl(id))
          .then((r) => (r.ok ? r.json() : null))
          .then(parseTranscript, () => null)
        const intro = `Automatisk transkripsjon (Whisper) av ${partTitle(p)}, publisert med tillatelse fra foreleseren. Faguttrykk og tall kan være feil; sjekk mot opptaket. Hvert avsnitt starter med tidspunktet, som lenker til samme sted i Panopto (krever NTNU-innlogging). Opptaket på siden: ${link(lectureName(p.lecture), `/video/${p.lecture.id}`)}. Alle transkripsjonene: ${link('Transkripsjoner', '/transkripsjon')}.`
        if (!t) return join(intro, 'Transkripsjonen kunne ikke hentes akkurat nå. Prøv igjen litt senere.')
        return join(intro, `${wordCount(t)} ord.`, transcriptMarkdown(t, panopto))
      },
    },
    {
      path: '/datasti',
      title: 'Datasti',
      summary: 'Enkeltsykelprosessoren i P&H figur 4.21 som interaktivt diagram, med øving på kontrollordet.',
      render: (_, { link }) =>
        join(
          'Interaktiv datasti for add, sub, and, or, lw, sw og beq (egen tegning av P&H figur 4.21). Tre moduser, valgt med ?modus=:',
          bullets([
            '«Utforsk» (standard): velg en instruksjon og se hvilke ledninger, verdier og kontrollsignaler den bruker, trinn for trinn gjennom IF, ID, EX, MEM og WB. Maskinkoden vises delt i felt.',
            '«Sett kontrollordet» (?modus=kontroll): sett RegWrite, ALUSrc, MemRead, MemWrite, MemtoReg, Branch, PCSrc, ALUOp1 og ALUOp0 til 0, 1 eller X for en tilfeldig instruksjon. Diagrammet viser hva kontrollordet gjør, og rettingen bruker eksamensregelen (+0,5 riktig, −0,25 feil, X der det er mulig).',
            '«Finn instruksjonen» (?modus=baklengs): gitt et kontrollord, velg R-type, lw, sw eller beq.',
          ]),
          section(
            'Kontrollordene',
            '| Klasse | RegWrite | ALUSrc | MemRead | MemWrite | MemtoReg | Branch | ALUOp |\n|---|---|---|---|---|---|---|---|\n| R (add, sub, and, or) | 1 | 0 | 0 | 0 | 0 | 0 | 10 |\n| lw | 1 | 1 | 1 | 0 | 1 | 0 | 00 |\n| sw | 0 | 1 | 0 | 1 | X | 0 | 00 |\n| beq | 0 | 0 | 0 | 0 | X | 1 | 01 |\n\nPCSrc = Branch AND Zero: 1 bare for beq når registerverdiene er like.',
          ),
          `Notatene om datastien står på ${link('T3 Enkeltsykelprosessor', '/tema/3')}.`,
        ),
    },
    {
      path: '/flersykel',
      title: 'Flersykelprosessor',
      summary: 'Flersykelprosessoren fra kont 2026 og ordinær 2024 som interaktivt diagram, med øving på kontrollordet per sykel.',
      render: (_, { link }) =>
        join(
          'Interaktiv flersykelprosessor (egen tegning av datastien i kont 2026 oppgave 4 og ordinær 2024 oppgave 3): PC, ett felles minne med IorD-mux, IR, MDR, registerfil, A, B, ImmGen, én ALU med ALUSrcA og ALUSrcB, ALU control og ALUOut. ALU-resultatet går både til PC og ALUOut. Datastien har ingen egen vei for hopp. Instruksjoner: add, sub, and, or, srl, lw og sw. Tre moduser, valgt med ?modus=:',
          bullets([
            '«Utforsk» (standard): gå sykel for sykel. Diagrammet viser hvilke ledninger som brukes og verdiene, og tabellene viser kontrollordet per sykel og PC, IR, MDR, A, B og ALUOut ved slutten av hver sykel.',
            '«Sett kontrollordet» (?modus=kontroll): fyll ut PCWrite, IorD, MemRead, MemWrite, IRWrite, MemToReg, RegWrite, ALUSrcA og ALUSrcB for én sykel om gangen. Rettingen gir 0,25 poeng per riktig signal, som i kont 2026, og godtar X for XX.',
            '«Finn steget» (?modus=baklengs): gitt et kontrollord, velg steget i tilstandsmaskinen.',
          ]),
          section(
            'Kontrollordene',
            '| Steg | PCWrite | IorD | MemRead | MemWrite | IRWrite | MemToReg | RegWrite | ALUSrcA | ALUSrcB | ALUOp |\n|---|---|---|---|---|---|---|---|---|---|---|\n' +
              allSteps.map((st) => `| ${stepName[st]} | ${mcSignals.map((s) => controlTable[st][s]).join(' | ')} |`).join('\n') +
              '\n\nR-type: hent, dekod, utfør, skriv tilbake (4 sykler). lw: hent, dekod, adresse, les, skriv tilbake (5). sw: hent, dekod, adresse, skriv minnet (4). MDR har ingen skriveaktivering og er udefinert i sykler der minnet ikke leses.',
          ),
          `Notatene står på ${link('T4 Flersykelprosessor', '/tema/4')}. Enkeltsykelprosessoren er på ${link('Datasti', '/datasti')}.`,
        ),
    },
    {
      path: '/samleband',
      title: 'Samlebånd',
      summary: 'Interaktiv femstegsprosessor og øving på syklustelling.',
      render: (_, { link }) =>
        join(
          'Velg program, fremoversending og om hopp avgjøres i EX eller ID. «Utforsk» viser IF, ID, EX, MEM og WB per sykel, med stans, bobler, tømming og operandene sendt fra EX/MEM eller MEM/WB. «Tell sykler» (?modus=ov) retter antall sykler fra første IF til siste WB.',
          section('Antakelser', bullets(pipelineRules)),
          section('Eksempler', pipelineExamples.map(({ label, about, program }) => join(
            `### ${label}`,
            about,
            [
              ...Object.entries(program.registers ?? {}).map(([register, value]) => `x${register} = ${value}`),
              ...Object.entries(program.memory ?? {}).map(([address, value]) => `Minne[${address}] = ${value}`),
            ].join(', '),
            ['```asm', ...program.code.map((ins, pc) => {
              const target = program.code.some((branch) => branch.op === 'beq' && branch.target === pc)
              return `${target ? `${branchLabel(pc)}: ` : ''}${assembly(ins)}`
            }), '```'].join('\n'),
          )).join('\n\n')),
          `Se ${link('T5 Samlebåndsprosessorer', '/tema/5')} og ${link('k26 oppgave 5', '/eksamen/k26')}. Med fremoversending bruker løkkeeksempelet 35 sykler i EX og 32 i ID. Omstokking sparer fire sykler i begge oppsett.`,
        ),
    },
    {
      path: '/ov',
      title: 'Øv',
      summary: 'Tilfeldige eksamensoppgaver, flashkort og drill som lager nye oppgaver.',
      render: (_, { link }) =>
        join(
          'Siden har tre moduser. Oppgavene og kortene velges tilfeldig, oftest blant dem studenten har vurdert som «kan ikke» eller «usikker».',
          bullets([
            `Eksamensoppgaver: én oppgave om gangen fra eksamenene, kan filtreres på oppgavetype og tema. Oppgavene står på ${link('eksamenssidene', '/eksamen')}.`,
            `Flashkort: ett kort om gangen, laget av innholdet på de andre sidene. Foran står et spørsmål eller en oppgave, bak står svaret. Bunkene: ${decks.map((d) => `${d.name} (${deckCount(d.id)} kort): ${d.about}`).join(' ')} Kildene er ${link('temaene', '/tema')}, ${link('formelarket', '/formelark')} og ${link('forsiden', '/')}. Vurderingen av kontrollspørsmål deles med temasidene.`,
            `Drill: nye, tilfeldige oppgaver med fasit og fremgangsmåte: ${Object.values(drills)
              .map((d) => `${d.title} (${d.blurb})`)
              .join('; ')}.`,
          ]),
          'Hvis studenten limer inn en drill-oppgave: regn den selv steg for steg, og sjekk svaret deres.',
        ),
    },
    {
      path: '/flashkort',
      title: 'Flashkort',
      summary: 'Flyttet: flashkortene er en modus på Øv-siden.',
      render: (_, { link }) => `Flashkortene ligger nå på ${link('Øv-siden', '/ov')}, under modusen Flashkort. Adressen /flashkort sender dit.`,
    },
    {
      path: '/changelog',
      title: 'Changelog',
      summary: 'Endringer på TDT4160-siden, med kilder.',
      render: (_, { link }) =>
        join(...releases.map(({ date, title, intro, areas }) =>
          section(`${date} – ${title}`, join(
            intro,
            ...areas.map(({ area, link: areaLink, changes }) => join(
              `### ${link(area, areaLink.slice('/tdt4160'.length) || '/')}`,
              bullets(changes.map(({ kind, title, detail, source }) => `**${title}** (${kind}). ${detail} Kilde: ${source}`)),
            )),
          )),
        )),
    },
    {
      path: '/formelark',
      title: 'Formelark',
      summary: 'RISC-V Reference Card slik det ligger ved eksamen, og det man må kunne selv: opcodes, kontrollsignaler, tall og formlene fra alle temaene.',
      render: () =>
        join(
          'På eksamen får man RISC-V Reference Card og en engelsk-norsk ordliste. Egne formelark er ikke tillatt. Siden er derfor delt i to.',
          section(
            'Får du på eksamen (RISC-V Reference Card)',
            join('Kortet ligger ved oppgavesettet. Her er det skrevet av, med kortets engelske tekst.', refcardMarkdown()),
          ),
          section(
            'Ikke lov på eksamen: må kunne selv',
            join(
              ...sheet.map((s) => `### ${s.title}\n\n${s.body.trim()}`),
              ...topics.filter((t) => t.formulas.length).map((t) => `### T${t.id} ${t.title}\n\n${t.formulas.map((f) => `${f.name}:\n\n$$${f.tex}$$`).join('\n\n')}`),
            ),
          ),
        ),
    },
    {
      path: '/riscv',
      title: 'RISC-V',
      summary: 'Kjør assemblerkode, se konsollutskrift og inspiser registrene.',
      render: (_, { link }) =>
        join(
          'Lim inn RISC-V-assemblerkode og trykk «Kjør» eller Ctrl/⌘ + Enter. Koden lagres og kjøres lokalt i nettleseren. Siden viser konsollutskrift, sluttkode ved exit, antall steg og registerverdier.',
          `Simulatoren støtter RV32I og M, med pseudoinstruksjoner som li, la, mv, call, ret og bnez. Den støtter .text, .data, .bss, .string, .asciz, .byte, .half, .word, .zero, .align og .equ. Se også ${link('formelarket', '/formelark')}.`,
          'Ripes-ecalls bruker a7 til nummeret og a0 til argumentet. 1 skriver heltall, 4 skriver en nullterminert UTF-8-streng, 11 skriver et tegn, 34–36 skriver hex, binært og heltall uten fortegn. 10 avslutter med kode 0, 93 avslutter med a0 som kode, og 214 leser eller flytter slutten på heapen.',
          section('Eksempel', `\`\`\`asm\n${riscvExample.trimEnd()}\n\`\`\``),
        ),
    },
    {
      path: '/notater',
      title: 'Notater',
      summary: 'Studentens egne notatsider med tekst, bilder og formler.',
      render: () =>
        'Notatsidene lagres i nettleseren. Be studenten kopiere teksten fra en side og lime den inn. Sidene kan inneholde overskrifter, lister, tabeller, bilder og formler ($…$ i teksten eller blokken «Formel»).',
    },
    {
      path: '/notater/$id',
      title: 'Notatside',
      summary: 'Én av studentens egne notatsider. Innholdet ligger i nettleseren.',
      list: () => [],
      render: () =>
        'En side studenten har skrevet selv. Be studenten kopiere teksten fra siden og lime den inn. Formler i teksten står som $…$.',
    },
  ],
})
