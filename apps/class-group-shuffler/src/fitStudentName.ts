import type { Action } from 'svelte/action'

type Target = { label: HTMLSpanElement; height: number }

const targets = new Map<Element, Target>()
const pending = new Set<Target>()
let frame = 0

function fitPending() {
  cancelAnimationFrame(frame)
  frame = 0

  const fits = Array.from(pending, ({ label, height }) => ({
    label, height, width: label.clientWidth, low: 1, high: height * 2 + 1, size: 1,
  })).filter(({ width, height }) => width > 0 && height > 0)
  pending.clear()

  // Batch style writes and measurements across names so each pass needs only one layout.
  let active = fits
  while (active.length) {
    for (const fit of active) {
      fit.size = Math.floor((fit.low + fit.high) / 2)
      fit.label.style.fontSize = `${fit.size / 2}px`
    }

    active = active.filter(fit => {
      if (fit.label.scrollHeight <= fit.height && fit.label.scrollWidth <= fit.width) fit.low = fit.size
      else fit.high = fit.size
      return fit.high - fit.low > 1
    })
  }

  for (const { label, low } of fits) label.style.fontSize = `${low / 2}px`
}

const observer = new ResizeObserver(entries => {
  for (const entry of entries) {
    const target = targets.get(entry.target)
    if (!target) continue
    target.height = Math.floor(entry.contentRect.height)
    pending.add(target)
  }
  fitPending()
})

export const fitStudentName: Action<HTMLSpanElement, string | undefined> = label => {
  const card = label.parentElement!
  const target: Target = { label, height: 0 }
  targets.set(card, target)
  observer.observe(card)

  return {
    update() {
      pending.add(target)
      if (!frame) frame = requestAnimationFrame(fitPending)
    },
    destroy() {
      pending.delete(target)
      observer.unobserve(card)
      targets.delete(card)
    },
  }
}
