const fractionName = fraction => fraction.join('/')
const fractionValue = ([numerator, denominator]) => numerator / denominator

export function fractionMarkup([numerator, denominator]) {
 return `<span class="fl-small-fraction" aria-hidden="true"><span>${numerator}</span><span>${denominator}</span></span>`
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
  const lanes = []
  markers.innerHTML = positions.map(({fraction, left}) => {
   const x = left * width / 100
   const availableLane = lanes.findIndex(end => x - end >= markerWidth + 8)
   const lane = availableLane < 0 ? lanes.length : availableLane
   lanes[lane] = x
   const name = fractionName(fraction)
   return `<div class="fl-point" style="left:${left}%;--nm-plot-lane:${lane}"><span class="fl-stem" aria-hidden="true"></span><span class="fl-dot" aria-hidden="true"></span><button type="button" class="fl-marker" data-nplot-remove="${name}" aria-label="Remove ${name} from the number line">${fractionMarkup(fraction)}</button></div>`
  }).join('')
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
  plot(fraction) {
   const name = fractionName(fraction)
   if (plots.some(plotted => fractionName(plotted) === name)) {
    status.textContent = `${name} is already on the number line.`
    return
   }
   plots.push(fraction)
   save()
   render()
   status.textContent = `Plotted ${name} on the number line.`
  },
  clear,
  cleanup() {
   observer.disconnect()
   container.removeEventListener('click', click)
  },
 }
}
