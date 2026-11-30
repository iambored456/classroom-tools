import {shouldReduceMotion} from '../../../packages/motion-preference/index'

const fractionName = fraction => fraction.join('/')
const fractionValue = ([numerator, denominator]) => numerator / denominator

export function fractionMarkup([numerator, denominator]) {
 return `<span class="fl-small-fraction" aria-hidden="true"><span>${numerator}</span><span>${denominator}</span></span>`
}

function flyToMarker(marker, {x, y}) {
 const bounds = marker.getBoundingClientRect()
 const zoom = bounds.width / marker.offsetWidth
 // The pointer is in viewport pixels, and the marker is inside the zoomed workspace.
 const dx = (x - bounds.left - bounds.width / 2) / zoom
 const dy = (y - bounds.top - bounds.height / 2) / zoom
 marker.animate([
  {translate: `${dx}px ${dy}px`, opacity: .72, zIndex: 1, pointerEvents: 'none'},
  {translate: '0px 0px', opacity: 1, zIndex: 1, pointerEvents: 'none'},
 ], {duration: 750, easing: 'cubic-bezier(.22, .72, .26, 1)'})
}

export function mountFractionCheck(container, benchmark, plots, save) {
 container.innerHTML = `<p class="nm-plot-instruction">Drag a completed fraction onto the line or select Plot. Select a plotted fraction to remove it.</p>
 <div class="fl-canvas" data-nplot-line><div class="fl-line" role="group" tabindex="-1"><div class="fl-ticks"></div><div class="fl-axis" aria-hidden="true"></div><div class="fl-markers"></div></div></div>
 <button class="nm-plot-clear" type="button">Clear line</button>
 <p class="nm-plot-status" role="status"></p>`
 const line = container.querySelector('.fl-line')
 const ticks = container.querySelector('.fl-ticks')
 const markers = container.querySelector('.fl-markers')
 const clearButton = container.querySelector('.nm-plot-clear')
 const status = container.querySelector('.nm-plot-status')
 let lastWidth

 function render() {
  const max = Math.ceil(Math.max(1, ...plots.map(fractionValue)))
  const left = value => 100 * value / max
  const width = line.clientWidth
  lastWidth = width
  const markerWidth = parseFloat(getComputedStyle(line).getPropertyValue('--nm-plot-marker-width'))
  const positions = plots.map(fraction => ({fraction, left: left(fractionValue(fraction))})).sort((a, b) => a.left - b.left)
  const focusedMarker = markers.querySelector(':focus')?.dataset.nplotRemove
  const existing = new Map(Array.from(markers.children, point => [point.dataset.fraction, point]))
  const lanes = []
  positions.forEach(({fraction, left}, index) => {
   const x = left * width / 100
   const availableLane = lanes.findIndex(end => x - end >= markerWidth + 8)
   const lane = availableLane < 0 ? lanes.length : availableLane
   lanes[lane] = x
   const name = fractionName(fraction)
   let point = existing.get(name)
   if (!point) {
    point = line.ownerDocument.createElement('div')
    point.className = 'fl-point'
    point.dataset.fraction = name
    point.innerHTML = `<span class="fl-stem" aria-hidden="true"></span><span class="fl-dot" aria-hidden="true"></span><button type="button" class="fl-marker" data-nplot-remove="${name}" aria-label="Remove ${name} from the number line">${fractionMarkup(fraction)}</button>`
   }
   point.style.left = `${left}%`
   point.style.setProperty('--nm-plot-lane', lane)
   const currentPoint = markers.children[index]
   if (point !== currentPoint) markers.insertBefore(point, currentPoint ?? null)
   existing.delete(name)
  })
  for (const point of existing.values()) point.remove()
  line.style.setProperty('--fl-axis-y', `${Math.max(82, 18 + lanes.length * 48)}px`)
  ticks.innerHTML = Array.from({length: max + 1}, (_, n) => `<i class="fl-tick fl-whole" style="left:${left(n)}%" aria-hidden="true"></i><span class="fl-tick-label" style="left:${left(n)}%">${n}</span>`).join('')
  if (benchmark) {
   const x = left(fractionValue(benchmark))
   ticks.insertAdjacentHTML('beforeend', `<i class="fl-tick nm-plot-benchmark" style="left:${x}%" aria-hidden="true"></i><span class="fl-tick-label nm-plot-benchmark-label" style="left:${x}%">${fractionName(benchmark)}</span>`)
  }
  line.setAttribute('aria-label', `Number line from 0 to ${max}${benchmark ? ` with a benchmark at ${fractionName(benchmark)}` : ''}`)
  clearButton.disabled = plots.length === 0
  if (focusedMarker) (markers.querySelector(`[data-nplot-remove="${focusedMarker}"]`) ?? markers.querySelector('button') ?? line).focus({preventScroll: true})
 }

 function clear() {
  if (!plots.length) return
  if (clearButton === line.ownerDocument.activeElement) line.focus({preventScroll: true})
  plots.length = 0
  save()
  render()
  status.textContent = 'Number line cleared.'
 }

 const click = event => {
  if (event.target === clearButton) return clear()
  const name = event.target.closest('[data-nplot-remove]')?.dataset.nplotRemove
  if (!name) return
  plots.splice(plots.findIndex(fraction => fractionName(fraction) === name), 1)
  save()
  render()
  status.textContent = `Removed ${name} from the number line.`
 }
 container.addEventListener('click', click)
 const observer = new ResizeObserver(() => { if (line.clientWidth !== lastWidth) render() })
 observer.observe(line)
 render()

 return {
  plot(fraction, origin) {
   const name = fractionName(fraction)
   if (plots.some(plotted => fractionName(plotted) === name)) {
    status.textContent = `${name} is already on the number line.`
    return
   }
   plots.push(fraction)
   save()
   render()
   if (!shouldReduceMotion()) flyToMarker(markers.querySelector(`[data-nplot-remove="${name}"]`), origin)
   status.textContent = `Plotted ${name} on the number line.`
  },
  clear,
  cleanup() {
   observer.disconnect()
   container.removeEventListener('click', click)
  },
 }
}
