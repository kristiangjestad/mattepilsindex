import { describe, expect, test } from 'bun:test'
import { flashcards } from './flashcards'
import { guides, lectureCards, momentsOfTopic, videoHref, whereName } from './lectureGuide'
import { getLecture } from './lectures'
import { topics } from './topics'
import { transcriptKeys } from './transcripts'

const goals = new Set(topics.flatMap((t) => t.goals.map((g) => g.id)))

describe('det som er hentet ut av opptakene', () => {
  test('bare kjente opptak, mål som finnes og kapitler i rekkefølge', () => {
    for (const [key, g] of Object.entries(guides)) {
      expect(transcriptKeys).toContain(key)
      for (const m of g.moments) {
        expect(goals.has(m.goal)).toBe(true)
        expect(m.goal.startsWith(`T${m.topic}.`)).toBe(true)
      }
      expect(g.chapters.map((c) => c.t)).toEqual([...g.chapters].map((c) => c.t).sort((a, b) => a - b))
    }
  })
  test('hvert kort fra forelesningene blir et flashkort med unik id og lenke til opptaket', () => {
    const deck = flashcards.filter((c) => c.deck === 'forelesning')
    expect(deck.length).toBe(lectureCards.length)
    expect(new Set(flashcards.map((c) => c.id)).size).toBe(flashcards.length)
    for (const c of deck) expect(c.video?.lecture).toBeTruthy()
  })
  test('stedene for et tema kommer i rekkefølgen opptakene kom', () => {
    for (const t of topics) for (const m of momentsOfTopic(t.id)) expect(m.topic).toBe(t.id)
  })
  test('navn og adresse', () => {
    const f8 = getLecture('f8')!
    const o3 = getLecture('o3')!
    expect(whereName(f8, 2)).toBe('F8, andre time')
    expect(whereName(o3, 1)).toBe('Ø3')
    expect(videoHref(f8, 2, 750.4)).toBe('/video/f8?time=2&t=750')
    expect(videoHref(f8, 1, 30)).toBe('/video/f8?t=30')
  })
})
