// /api/lysbilder/tdt4160/<id>.pdf: forelesnings-PDF-en fra R2 (files.mattepils.no) på samme domene som siden, så pdf.js
// kan lese den. Bare PDF-ene i data/pdfs.ts. Range sendes videre, så pdf.js kan hente bare sidene som vises.
import { pdfs } from '../data/pdfs'

export const SLIDES_PATH = '/api/lysbilder/tdt4160/'

export async function slidesHandler(request: Request, url: URL) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 })
  const id = url.pathname.slice(SLIDES_PATH.length).replace(/\.pdf$/, '')
  const pdf = pdfs.find((p) => p.id === id)
  if (!pdf) return new Response('Fant ikke PDF-en', { status: 404 })
  const range = request.headers.get('range')
  const upstream = await fetch(pdf.url, {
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
