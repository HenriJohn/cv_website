/** Toggle squash: the styling squashes the thumb on press, this keeps the state. */
export function bindSwitch(button: HTMLElement | null, onChange: (checked: boolean) => void) {
  const set = (checked: boolean) => button?.setAttribute('aria-checked', String(checked))
  button?.addEventListener('click', () => {
    const checked = button.getAttribute('aria-checked') !== 'true'
    set(checked)
    onChange(checked)
  })
  return { set }
}
