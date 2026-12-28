const icon = (paths: string) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`

export const icons = {
  search: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>'),
  menu: icon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: icon('<path d="M6 6l12 12M18 6 6 18"/>'),
  download: icon('<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/>'),
  check: icon('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  arrowDown: icon('<path d="M12 5v14m0 0-6-6m6 6 6-6"/>'),
  arrowOut: icon('<path d="M7 17 17 7M9 7h8v8"/>'),
} as const
