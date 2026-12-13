import { lectures, type Lecture } from './lectures'

/** Semesteret lysbildene er fra. */
export const pdfSemester = 'Høst 2026'

// Filnavnene i R2 følger de faste ID-ene for opptakene.
export const pdfs = lectures.filter((l) => l.kind !== 'oving').map((l) => ({
  ...l,
  url: `https://files.mattepils.no/tdt4160-h26/${l.id}.pdf`,
}))
export type Pdf = (typeof pdfs)[number]

export const pdfOf = (l: Lecture) => pdfs.find((p) => p.id === l.id)

/**
 * Adressen siden henter PDF-en fra. R2 sender ikke CORS, så serveren henter fila (src/server.ts, slidesHandler) og
 * pdf.js får den fra samme domene.
 */
export const pdfSrc = (id: string) => `/api/lysbilder/tdt4160/${id}.pdf`
