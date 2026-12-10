// Meldingsformat og URL-parametre fra Panoptos Embed API:
// https://developers.panopto.com/scripts/embedapi.min.js
// Vi beholder vår egen iframe og opprydding. `embedId` skiller spillerne fra hverandre, f.eks. 'ttt4265-player'.
export const PANOPTO_ORIGIN = 'https://ntnu.cloud.panopto.eu'

export function remoteEmbed(src: string, host: string, embedId: string) {
  const url = new URL(src)
  url.searchParams.set('remoteEmbed', 'true')
  url.searchParams.set('remoteHost', host)
  url.searchParams.set('embedApiId', embedId)
  return url.href
}

type PlayerEvent = Pick<MessageEvent, 'origin' | 'source' | 'data'>

/** Bare meldinger fra vår egen spiller teller. */
function playerMessage(event: PlayerEvent, source: Window | null, embedId: string): { msg: string; data: unknown } | undefined {
  if (!source || event.source !== source || event.origin !== PANOPTO_ORIGIN) return
  try {
    const message = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
    if (message?.source !== 'PanoptoEmbed' || (message.id !== embedId && message.id !== '*') || typeof message.msg !== 'string') return
    return message
  } catch {
    // Andre meldinger fra innlogging eller spilleren er ikke fra Embed API.
  }
}

function playerState(event: PlayerEvent, source: Window | null, embedId: string): Record<string, unknown> | undefined {
  const message = playerMessage(event, source, embedId)
  if (message?.msg === 'iframeState' && message.data && typeof message.data === 'object') return message.data as Record<string, unknown>
}

/** Farten spilleren selv sier den har. Første tilstand fra en ny iframe betyr også at den tar imot kommandoer. */
export function playerSpeed(event: PlayerEvent, source: Window | null, embedId: string): number | undefined {
  const speed = playerState(event, source, embedId)?.speed
  if (typeof speed === 'number' && Number.isFinite(speed) && speed > 0) return speed
}

export const SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5]

function command(target: Window | null | undefined, embedId: string, msg: string, data: unknown) {
  target?.postMessage(JSON.stringify({ msg, source: 'PanoptoEmbed', id: embedId, data }), PANOPTO_ORIGIN)
}

/** setPlaybackRate i Embed API. */
export const setSpeed = (target: Window | null | undefined, embedId: string, speed: number) => command(target, embedId, 'iframeSpeed', speed)

/** seekTo i Embed API (sekunder). */
export const seekTo = (target: Window | null | undefined, embedId: string, time: number) => command(target, embedId, 'iframeSeek', time)

export function playbackTime(event: PlayerEvent, source: Window | null, embedId: string): number | undefined {
  const time = playerState(event, source, embedId)?.currentTime
  if (typeof time === 'number' && Number.isFinite(time) && time >= 0) return time
}

export type PlaybackSample = { time: number; duration: number; speed: number; paused: boolean; finished: boolean }

export function playbackSample(event: PlayerEvent, source: Window | null, embedId: string): PlaybackSample | undefined {
  const state = playerState(event, source, embedId)
  if (!state) return
  const { currentTime: time, duration, speed, isPaused: paused, isFinished: finished } = state
  if (typeof time !== 'number' || !Number.isFinite(time) || time < 0 ||
      typeof duration !== 'number' || !Number.isFinite(duration) || duration <= 0 || time > duration + 1 ||
      typeof speed !== 'number' || !Number.isFinite(speed) || speed <= 0 || speed > 16 ||
      typeof paused !== 'boolean' || typeof finished !== 'boolean') return
  return { time: Math.min(time, duration), duration, speed, paused, finished }
}
