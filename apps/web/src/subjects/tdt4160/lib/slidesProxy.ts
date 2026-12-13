// /api/lysbilder/tdt4160/<id>.pdf: forelesnings-PDF-en fra R2 (files.mattepils.no) på samme domene som siden, så pdf.js
// kan lese den. Bare PDF-ene i data/pdfs.ts, og tekst.json til søket. Range sendes videre, så pdf.js kan hente bare
// sidene som vises.
import { pdfBase, pdfs } from '../data/pdfs'

export const SLIDES_PATH = '/api/lysbilder/tdt4160/'

export async function slidesHandler(request: Request, url: URL) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 })
  const name = url.pathname.slice(SLIDES_PATH.length)
  const file = name === 'tekst.json' ? `${pdfBase}/tekst.json` : pdfs.find((p) => `${p.id}.pdf` === name)?.url
  if (!file) return new Response('Fant ikke fila', { status: 404 })
  const range = request.headers.get('range')
  const upstream = await fetch(file, {
    method: request.method,
    headers: range ? { range } : {},
    cf: { cacheEverything: true, cacheTtl: 86400 },
  } as RequestInit)
  const headers = new Headers({ 'cache-control': 'public, max-age=3600' })
  for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'etag', 'last-modified']) {
    const v = upstream.headers.get(h)
    if (v) headers.set(h, v)
  }
  return new Response(upstream.body, { status: upstream.status, headers })
}
