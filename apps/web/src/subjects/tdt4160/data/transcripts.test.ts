import { describe, expect, test } from 'bun:test'
import { clock, parseTranscript, searchBlocks, transcriptKeys, transcriptMarkdown, wordCount, type Transcript } from './transcripts'
import { lectures } from './lectures'

const t: Transcript = { v: 1, blocks: [[0, ''], [30, 'Vi ser på Forwarding i samlebåndet.'], [3725, 'Hurtigbuffer og forwarding igjen.']] }

describe('transkripsjoner', () => {
  test('én nøkkel per video', () => {
    expect(transcriptKeys.length).toBe(lectures.reduce((n, l) => n + l.videos.length, 0))
    expect(transcriptKeys).toContain('o1-1')
    expect(transcriptKeys).toContain('gjest-1')
  })
  test('tidspunkt', () => {
    expect(clock(0)).toBe('00:00')
    expect(clock(750.6)).toBe('12:30')
    expect(clock(3725)).toBe('1:02:05')
  })
  test('godtar bare riktig form', () => {
    expect(parseTranscript(t)).toEqual(t)
    expect(parseTranscript({ v: 2, blocks: [] })).toBeNull()
    expect(parseTranscript({ v: 1, blocks: [[1, 2]] })).toBeNull()
    expect(parseTranscript(null)).toBeNull()
  })
  test('søk krever alle ordene, uten hensyn til store bokstaver', () => {
    expect(searchBlocks(t, 'forwarding').map((b) => b[0])).toEqual([30, 3725])
    expect(searchBlocks(t, 'forwarding hurtigbuffer').map((b) => b[0])).toEqual([3725])
    expect(searchBlocks(t, '  ')).toBe(t.blocks)
    expect(searchBlocks(t, 'vliw, hurtigbuffer').map((b) => b[0])).toEqual([3725])
    expect(searchBlocks(t, 'vliw, samlebåndet, hurtigbuffer').map((b) => b[0])).toEqual([30, 3725])
  })
  test('markdown har Panopto-lenke per avsnitt og merker stillhet', () => {
    const md = transcriptMarkdown(t, 'abc')
    expect(md).toContain('[00:00](https://ntnu.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=abc&start=0) *(ingen tale)*')
    expect(md).toContain('[1:02:05](https://ntnu.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=abc&start=3725) Hurtigbuffer')
    expect(wordCount(t)).toBe(10)
  })
})
