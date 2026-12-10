// Stillhet i et opptak: [start, slutt] i sekunder, regnet ut på forhånd fra lyden (scripts/silence.ts) og lagt i
// public/<fag>/stillhet/<panopto-id>.json. Siden kan ikke lese lyden selv, siden spilleren er en iframe fra Panopto.
export type Gap = [start: number, end: number]
export type SilenceFile = { version: 1; gaps: Gap[] }

/** Litt av stillheten beholdes i begge ender, så ingen ord kuttes. */
export const LEAD = 0.3
export const TAIL = 0.4

/** Stillheten `t` ligger i, hvis det er nok igjen av den til at et hopp lønner seg. */
export function gapAt(gaps: readonly Gap[], t: number): Gap | undefined {
  let lo = 0
  let hi = gaps.length - 1
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    const [start, end] = gaps[mid]
    if (t < start + LEAD) hi = mid - 1
    else if (t >= end - TAIL - 0.5) lo = mid + 1
    else return gaps[mid]
  }
}

export function parseSilence(data: unknown): Gap[] | undefined {
  const file = data as SilenceFile | null
  if (file?.version !== 1 || !Array.isArray(file.gaps)) return
  const gaps = file.gaps.filter((g): g is Gap => Array.isArray(g) && g.length === 2 && g.every((n) => typeof n === 'number' && Number.isFinite(n)) && g[0] >= 0 && g[1] > g[0])
  return gaps.sort((a, b) => a[0] - b[0])
}

export function fmtSaved(seconds: number) {
  const s = Math.round(seconds)
  return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`
}
