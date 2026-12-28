import { $, $$ } from './dom'

const HOLD_MS = 750
const MIN_PROGRESS_MS = 700
const RESET_MS = 2600

type State = 'idle' | 'holding' | 'nudge' | 'loading' | 'done'

/** Fetches the file while reporting progress from 0 to 1. */
async function fetchWithProgress(url: string, onProgress: (ratio: number) => void) {
  const response = await fetch(url)
  if (!response.ok || !response.body) throw new Error(`Download failed: ${response.status}`)
  const total = Number(response.headers.get('content-length')) || 0
  const reader = response.body.getReader()
  const chunks: BlobPart[] = []
  let received = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    received += value.length
    if (total) onProgress(received / total)
  }
  onProgress(1)
  return new Blob(chunks, { type: 'application/pdf' })
}

function saveBlob(blob: Blob, filename: string) {
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: filename })
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000)
}

/**
 * Hold to confirm, then button to progress: holding fills the button, the button
 * becomes a progress bar while the PDF downloads, then it confirms.
 */
function bind(button: HTMLButtonElement) {
  const label = $('.hold__label', button)!
  const idleLabel = button.dataset.label ?? label.textContent ?? ''
  const url = `${import.meta.env.BASE_URL}${button.dataset.holdDownload}`
  const filename = button.dataset.filename ?? 'cv.pdf'
  let state: State = 'idle'
  let holdTimer = 0
  let resetTimer = 0
  let holdStarted = false

  const setState = (next: State, text = idleLabel) => {
    state = next
    button.dataset.state = next
    label.textContent = text
  }

  const backToIdleSoon = (delay: number) => {
    clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => setState('idle'), delay)
  }

  const download = async () => {
    setState('loading', 'Downloading')
    const started = performance.now()
    let real = 0
    let frame = 0
    const paint = () => {
      const shown = Math.min(real, (performance.now() - started) / MIN_PROGRESS_MS)
      button.style.setProperty('--progress', shown.toFixed(3))
      if (shown < 1) frame = requestAnimationFrame(paint)
    }
    paint()
    try {
      const blob = await fetchWithProgress(url, (ratio) => (real = ratio))
      await new Promise((resolve) => setTimeout(resolve, Math.max(0, MIN_PROGRESS_MS - (performance.now() - started))))
      saveBlob(blob, filename)
      setState('done', 'CV downloaded')
    } catch {
      // Fall back to a normal navigation so the file is still reachable.
      location.href = url
      setState('idle')
    } finally {
      cancelAnimationFrame(frame)
      backToIdleSoon(RESET_MS)
    }
  }

  const start = () => {
    if (state === 'loading' || state === 'holding') return
    clearTimeout(resetTimer)
    holdStarted = true
    setState('holding')
    holdTimer = window.setTimeout(download, HOLD_MS)
  }

  const cancel = () => {
    if (state !== 'holding') return
    clearTimeout(holdTimer)
    setState('nudge', 'Keep holding')
    backToIdleSoon(1400)
  }

  button.style.setProperty('--hold-ms', `${HOLD_MS}ms`)
  button.addEventListener('pointerdown', (event) => event.button === 0 && start())
  for (const type of ['pointerup', 'pointerleave', 'pointercancel', 'blur'] as const) button.addEventListener(type, cancel)
  button.addEventListener('keydown', (event) => {
    if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) start()
  })
  button.addEventListener('keyup', cancel)
  button.addEventListener('contextmenu', (event) => event.preventDefault())
  // Assistive tech activates with a bare click and cannot hold, so let that through.
  button.addEventListener('click', () => {
    if (!holdStarted && state === 'idle') void download()
    holdStarted = false
  })
}

export const initHoldButtons = () => $$<HTMLButtonElement>('[data-hold-download]').forEach(bind)
