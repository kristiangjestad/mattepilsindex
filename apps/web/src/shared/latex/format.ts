// ⌘/Ctrl + B og ⌘/Ctrl + I i notatfeltene: fet og kursiv skrift som LaTeX, $\textbf{}$ og $\textit{}$, med markøren inne i
// krøllparentesene. Markert tekst havner inne i dem. Står markøren alt i en formel ($…$), kommer det uten $.
import type { KeyboardEvent } from 'react'

const commands: Record<string, string> = { b: 'textbf', i: 'textit' }

/** Er posisjonen inne i en formel? Teller $ som ikke er escapet (\$) foran den. */
export function insideMath(text: string, pos: number) {
  let open = false
  for (let i = 0; i < pos; i++) if (text[i] === '$' && text[i - 1] !== '\\') open = !open
  return open
}

/** Teksten som settes inn, og hvor markeringen skal stå etterpå (fra starten av det som settes inn). */
export function formatInsert(text: string, start: number, end: number, command: string) {
  const selected = text.slice(start, end)
  const before = `${insideMath(text, start) ? '' : '$'}\\${command}{`
  const after = `}${before.startsWith('$') ? '$' : ''}`
  return { insert: before + selected + after, from: before.length, to: before.length + selected.length }
}

/** Kobles til onKeyDown på et tekstfelt. true hvis tasten ble brukt. */
export function formatKey(e: KeyboardEvent<HTMLTextAreaElement>) {
  const command = commands[e.key.toLowerCase()]
  if (!command || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.nativeEvent.isComposing) return false
  e.preventDefault()
  const el = e.currentTarget
  const { selectionStart: start, selectionEnd: end, value } = el
  const { insert, from, to } = formatInsert(value, start, end, command)
  el.focus()
  // insertText lar ⌘Z angre og gir React en vanlig input-hendelse. Ellers settes teksten inn og hendelsen sendes selv.
  if (!document.execCommand?.('insertText', false, insert)) {
    el.setRangeText(insert, start, end, 'end')
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }
  el.setSelectionRange(start + from, start + to)
  return true
}
