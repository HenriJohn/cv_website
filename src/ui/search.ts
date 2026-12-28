import { $ } from './dom'

export interface SearchEntry {
  label: string
  /** Where the hit lives, shown next to the label. */
  where: string
  go(): void
}

const MAX_RESULTS = 7

function rank(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return entries
    .map((entry) => ({ entry, text: `${entry.label} ${entry.where}`.toLowerCase() }))
    .filter(({ text }) => words.every((word) => text.includes(word)))
    .sort((a, b) => Number(b.text.startsWith(words[0]!)) - Number(a.text.startsWith(words[0]!)))
    .slice(0, MAX_RESULTS)
    .map(({ entry }) => entry)
}

/** Search expand: the icon opens into a field that searches the whole CV. */
export function initSearch(entries: SearchEntry[]) {
  const root = $('[data-search]')!
  const header = $('[data-header]')!
  const input = $<HTMLInputElement>('.search__input', root)!
  const toggle = $('.search__toggle', root)!
  const list = $('.search__results', root)!
  let results: SearchEntry[] = []
  let cursor = 0

  const render = () => {
    list.hidden = !input.value.trim()
    list.innerHTML = results.length
      ? results
          .map(
            (entry, i) =>
              `<li role="option" aria-selected="${i === cursor}" data-index="${i}"><strong>${entry.label}</strong><span>${entry.where}</span></li>`,
          )
          .join('')
      : '<li class="search__empty">Nothing on this CV matches that.</li>'
  }

  const setOpen = (open: boolean) => {
    root.classList.toggle('is-open', open)
    header.classList.toggle('has-search', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close search' : 'Search this CV')
    input.tabIndex = open ? 0 : -1
    if (open) return input.focus()
    input.value = ''
    results = []
    list.hidden = true
  }

  const choose = (index: number) => {
    const entry = results[index]
    if (!entry) return
    setOpen(false)
    entry.go()
  }

  toggle.addEventListener('click', () => setOpen(!root.classList.contains('is-open')))
  input.addEventListener('input', () => {
    results = rank(entries, input.value)
    cursor = 0
    render()
  })
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false)
      return toggle.focus()
    }
    if (event.key === 'Enter') return choose(cursor)
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    if (!step || !results.length) return
    event.preventDefault()
    cursor = (cursor + step + results.length) % results.length
    render()
  })
  list.addEventListener('click', (event) => {
    const option = (event.target as Element).closest<HTMLElement>('[data-index]')
    if (option) choose(Number(option.dataset.index))
  })
  addEventListener('click', (event) => {
    if (root.classList.contains('is-open') && !root.contains(event.target as Node)) setOpen(false)
  })
  addEventListener('keydown', (event) => {
    if (event.key !== '/' || document.activeElement === input) return
    event.preventDefault()
    setOpen(true)
  })
}
