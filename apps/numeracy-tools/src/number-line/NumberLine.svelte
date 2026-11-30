<script lang="ts">
  import { onDestroy, untrack, type Snippet } from 'svelte'
  import { fade } from 'svelte/transition'
  import zoomInIcon from './assets/zoomIn.svg'
  import zoomOutIcon from './assets/zoomOut.svg'
  import Icon from '../fraction-studio/Icon.svelte'
  import { clamp, decimalPlaces, display, formatTick, snap, spans, wheelSpans, zoomStep, type LabelStyle } from './scale'

  let {
    value, additionalValues = [], colour, onchange, onbegin, bar = false, markerLabel, showNumbers = true,
    showTicks = true, labelStyle = 'decimal', markerEditable = true, onpick, onmove, tools, staticRange, plotContent,
  }: {
    value: number | null; additionalValues?: number[]; colour: { name: string; hex: string }
    onchange?: (value: number, index: number) => void; onbegin?: () => void
    bar?: boolean; markerLabel?: string; showNumbers?: boolean; showTicks?: boolean
    labelStyle?: LabelStyle; markerEditable?: boolean
    onpick?: (value: number, unitsPerPixel: number) => void
    onmove?: () => void
    tools?: Snippet
    staticRange?: readonly [number, number]
    plotContent?: Snippet
  } = $props()

  const homeSpan = $derived(staticRange ? staticRange[1] - staticRange[0] : bar ? 1 : 15)
  const homeCentre = $derived(staticRange ? staticRange[0] + homeSpan / 2 : bar ? .5 : 2.5)
  const narrowest = spans[spans.length - 1]
  let span = $state(untrack(() => homeSpan))
  let centre = $state(untrack(() => homeCentre))
  let rangeStart = $state('-5')
  let rangeEnd = $state('10')
  const enteredRange = $derived.by(() => {
    const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i
    const startText = rangeStart.trim().replace('−', '-')
    const endText = rangeEnd.trim().replace('−', '-')
    if (!decimal.test(startText) || !decimal.test(endText)) return
    const start = Number(startText)
    const end = Number(endText)
    const distance = end - start
    // Leave enough precision to distinguish grid ticks at the closest zoom.
    const endpointLimit = Number.MAX_SAFE_INTEGER * (narrowest / 200)
    if (Math.max(Math.abs(start), Math.abs(end)) > endpointLimit || distance < narrowest || distance > spans[0]) return
    return { span: distance, centre: start + distance / 2 }
  })
  let savedRange = { span: 15, centre: 2.5 }
  let zoomTarget = $state<number | undefined>()
  let zoomFrame = 0
  let panFrame = 0
  let panTarget: number | undefined
  let width = $state(0)
  let digitWidth = $state(14)
  let plot: HTMLDivElement
  type Gesture = {
    id: number; x: number; y: number; centre: number; marker: number | null; moved: boolean; zoomed: boolean
  }
  let gesture: Gesture | undefined
  const touches = new Map<number, { x: number; y: number }>()
  let pinch: { distance: number; span: number; anchor: number; moved: boolean } | undefined
  let holdTimer: ReturnType<typeof setTimeout> | undefined
  let holdFrame = 0
  let dragging = $state(false)

  const left = $derived(centre - span / 2)
  const values = $derived(value === null ? additionalValues : [value, ...additionalValues])
  const positionOf = (amount: number) => (amount - left) / span * 100
  const position = $derived(value === null ? -1 : positionOf(value))
  const fillStart = $derived(clamp(-left / span * 100, 0, 100))
  const fillWidth = $derived(clamp(position, 0, 100) - fillStart)
  const inView = $derived(value !== null && position >= -1e-6 && position <= 100 + 1e-6)
  const markerBounds = $derived(bar ? [0, 1] : [left, left + span])
  const viewLabel = $derived('Visible range ' + display(left) + ' to ' + display(left + span))

  const step = $derived.by(() => {
    if (bar || span === 15) return span / (span === 15 ? 150 : 100)
    // Keep the grid on familiar 1, 2, and 5 multiples while the view zooms smoothly.
    const ideal = span / 100
    const decade = 10 ** Math.floor(Math.log10(ideal * (1 + 1e-9)))
    return ideal >= 5 * decade ? 5 * decade : ideal >= 2 * decade ? 2 * decade : decade
  })
  const scale = $derived.by(() => {
    if (staticRange) {
      const first = Math.ceil(staticRange[0])
      return {
        ticks: Array.from({ length: Math.floor(staticRange[1]) - first + 1 }, (_, index) => {
          const value = first + index
          return { value, x: positionOf(value), long: true, middle: false, zero: value === 0, label: display(value) }
        }),
      }
    }
    const first = Math.floor(left / step)
    const marks = Array.from({ length: Math.ceil(span / step) + 2 }, (_, offset) => {
      const i = first + offset
      const x = (i * step - left) / span * 100
      return { i, x, value: snap(i * step, step), long: i % 10 === 0, middle: i % 5 === 0 }
    }).filter(t => t.x >= -1e-6 && t.x <= 100 + 1e-6)

    const strides = span === 15 ? [10, 50, 100, 200] : [10, 20, 50, 100, 200, 500]
    const labelFor = (i: number, stride: number) => bar
      ? display(i * step)
      : formatTick(i * step, decimalPlaces(stride * step), labelStyle)
    const stride = strides.find(n => {
      let lastRight = -Infinity
      for (const mark of marks) {
        if (mark.i % n !== 0) continue
        const textWidth = labelFor(mark.i, n).length * (digitWidth + 1)
        const start = clamp(width * mark.x / 100 - textWidth / 2, 0, Math.max(0, width - textWidth))
        if (start < lastRight + 8) return false
        lastRight = start + textWidth
      }
      return true
    }) ?? strides[strides.length - 1]
    const fallback = marks.some(mark => mark.i % stride === 0)
      ? undefined
      : marks.filter(mark => mark.long).reduce<typeof marks[number] | undefined>((nearest, mark) =>
        !nearest || Math.abs(mark.x - 50) < Math.abs(nearest.x - 50) ? mark : nearest, undefined)
    return {
      ticks: marks.map(mark => ({
        ...mark, zero: !bar && mark.i === 0,
        label: mark.i % stride === 0 ? labelFor(mark.i, stride) : mark === fallback ? labelFor(mark.i, 10) : '',
      })),
    }
  })

  function setZoom(next: number, anchor: number) {
    if (next === span) return false
    // Keep the point under the pointer in the same place as the scale changes.
    centre = anchor + (centre - anchor) * next / span
    span = next
    return true
  }
  function fadeZoomLabel(node: Element) {
    const zooming = zoomTarget !== undefined || gesture?.zoomed
    return fade(node, { duration: zooming && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 120 : 0 })
  }

  function stopZoom() {
    cancelAnimationFrame(zoomFrame)
    zoomTarget = undefined
    cancelAnimationFrame(panFrame)
    panTarget = undefined
  }
  function zoom(direction: number, anchor = inView && value !== null ? value : centre, countMove = true, levels = spans) {
    const from = zoomTarget ?? span
    const next = zoomStep(from, direction, narrowest, levels)
    if (next === from) return
    stopZoom()
    if (countMove) onmove?.()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setZoom(next, anchor)
      return
    }

    const start = span
    const started = performance.now()
    zoomTarget = next
    function animate(now: number) {
      const progress = clamp((now - started) / 180, 0, 1)
      if (progress === 1) {
        setZoom(next, anchor)
        zoomFrame = requestAnimationFrame(() => { zoomTarget = undefined })
        return
      }
      const eased = 1 - (1 - progress) ** 3
      setZoom(start * (next / start) ** eased, anchor)
      zoomFrame = requestAnimationFrame(animate)
    }
    zoomFrame = requestAnimationFrame(animate)
  }
  function jumpToRange() {
    if (enteredRange) savedRange = enteredRange
    stopZoom()
    if (span !== savedRange.span || centre !== savedRange.centre) onmove?.()
    span = savedRange.span
    centre = savedRange.centre
  }
  function editRange(endpoint: 'start' | 'end', text: string) {
    if (endpoint === 'start') rangeStart = text
    else rangeEnd = text
    if (enteredRange) jumpToRange()
  }
  function pan(direction: number, countMove = true, smooth = false) {
    const next = (panTarget ?? centre) + direction * span / 4
    stopZoom()
    if (countMove) onmove?.()
    if (!smooth || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      centre = next
      return
    }
    const start = centre
    const started = performance.now()
    panTarget = next
    function animate(now: number) {
      const progress = clamp((now - started) / 180, 0, 1)
      if (progress === 1) {
        centre = next
        panTarget = undefined
        return
      }
      centre = start + (next - start) * (1 - (1 - progress) ** 3)
      panFrame = requestAnimationFrame(animate)
    }
    panFrame = requestAnimationFrame(animate)
  }
  function pointValue(x: number) {
    const box = plot.getBoundingClientRect()
    return left + (x - box.left) / box.width * span
  }
  function wheelZoom(node: HTMLElement) {
    if (bar || staticRange) return
    let previousTime = -Infinity
    let previousDirection = 0
    let accumulated = 0
    function wheel(event: WheelEvent) {
      if (gesture || touches.size || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      event.preventDefault()
      const direction = -Math.sign(event.deltaY)
      const now = event.timeStamp
      const fresh = direction !== previousDirection || now - previousTime > 180
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? node.clientHeight : 1
      accumulated = (fresh ? 0 : accumulated) + Math.abs(event.deltaY) * units
      previousDirection = direction
      previousTime = now
      if (!fresh && accumulated < 70) return
      accumulated = 0
      const box = plot.getBoundingClientRect()
      zoom(direction, pointValue(clamp(event.clientX, box.left, box.right)), true, wheelSpans)
    }
    node.addEventListener('wheel', wheel, { passive: false })
    return { destroy() { node.removeEventListener('wheel', wheel) } }
  }

  function stopHold() {
    clearTimeout(holdTimer)
    cancelAnimationFrame(holdFrame)
    holdTimer = undefined
    holdFrame = 0
  }
  function holdZoom(drag: Gesture, direction: number) {
    stopZoom()
    const anchor = pointValue(drag.x)
    let previousTime = performance.now()
    function animate(now: number) {
      if (now <= previousTime) { holdFrame = requestAnimationFrame(animate); return }
      if (gesture !== drag || drag.moved) return
      const next = clamp(span * 2 ** (-direction * Math.min(40, now - previousTime) / 350), narrowest, spans[0])
      previousTime = now
      if (!setZoom(next, anchor)) return
      if (!drag.zoomed) onmove?.()
      drag.zoomed = true
      holdFrame = requestAnimationFrame(animate)
    }
    holdFrame = requestAnimationFrame(animate)
  }
  function pinchPosition() {
    const [first, second] = touches.values()
    return {
      x: (first.x + second.x) / 2,
      distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
    }
  }
  function down(e: PointerEvent) {
    if (!bar && e.pointerType === 'touch' && e.button === 0 && touches.size < 2 &&
      (e.isPrimary ? !gesture && !touches.size : touches.size === 1)) {
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (touches.size === 2) {
        plot.setPointerCapture(e.pointerId)
        finish()
        stopZoom()
        const { x, distance } = pinchPosition()
        pinch = { distance, span, anchor: pointValue(x), moved: false }
        return
      }
    }
    if (!e.isPrimary || e.button !== 0 || gesture) return
    const markerElement = markerEditable && !onpick && e.target instanceof Element
      ? e.target.closest<HTMLElement>('[data-marker-index]')
      : null
    const marker = markerElement ? Number(markerElement.dataset.markerIndex) : null
    const drag = {id:e.pointerId, x:e.clientX, y:e.clientY, centre, marker, moved:false, zoomed:false}
    gesture = drag
    if (!bar && marker === null) plot.focus({ preventScroll: true })
    plot.setPointerCapture(e.pointerId)
    if (!bar && marker === null && !onpick) holdTimer = setTimeout(() => holdZoom(drag, e.shiftKey ? -1 : 1), 275)
  }
  function markerAt(point: number) {
    if (bar) return snap(clamp(point, 0, 1), .01)
    const first = Math.ceil(left / step - 1e-7) * step
    const last = Math.floor((left + span) / step + 1e-7) * step
    return snap(clamp(point, first, last), step)
  }
  function move(e: PointerEvent) {
    if (touches.has(e.pointerId)) {
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (pinch) {
        const { x, distance } = pinchPosition()
        const box = plot.getBoundingClientRect()
        const next = clamp(pinch.span * pinch.distance / distance, narrowest, spans[0])
        const nextCentre = pinch.anchor + (.5 - (x - box.left) / box.width) * next
        if (!pinch.moved && (next !== span || Math.abs(nextCentre - centre) > span * 1e-9)) {
          pinch.moved = true
          onmove?.()
        }
        span = next
        centre = nextCentre
        return
      }
    }
    if (!gesture || gesture.id !== e.pointerId || gesture.zoomed) return
    const dx = e.clientX - gesture.x
    if (!gesture.moved) {
      if (Math.abs(e.clientY - gesture.y) >= 4) stopHold()
      if (Math.abs(dx) < 4) return
      stopHold()
      stopZoom()
      gesture.centre = centre
      gesture.moved = true
      dragging = !bar || gesture.marker !== null
      if (gesture.marker !== null) onbegin?.()
      else if (!bar) onmove?.()
    }
    if (gesture.marker !== null) {
      const box = plot.getBoundingClientRect()
      onchange?.(markerAt(pointValue(clamp(e.clientX, box.left, box.right))), gesture.marker)
    } else if (!bar) {
      centre = gesture.centre - dx / plot.getBoundingClientRect().width * span
    }
  }
  function up(e: PointerEvent) {
    endTouch(e)
    if (!gesture || gesture.id !== e.pointerId) return
    if (!gesture.moved && !gesture.zoomed) {
      const picked = pointValue(e.clientX)
      if (!bar && onpick) onpick(markerEditable ? markerAt(picked) : picked, span / width)
      else if (!bar) zoom(e.shiftKey ? -1 : 1, picked)
      else if (gesture.marker === null && picked >= 0 && picked <= 1 && markerAt(picked) !== value) {
        onbegin?.()
        onchange?.(markerAt(picked), 0)
      }
    }
    finish()
  }
  function endTouch(e: PointerEvent) {
    if (touches.delete(e.pointerId)) pinch = undefined
  }
  function cancel(e: PointerEvent) {
    endTouch(e)
    if (gesture?.id === e.pointerId) finish()
  }
  function finish() {
    stopHold()
    gesture = undefined
    dragging = false
  }
  onDestroy(() => { finish(); stopZoom() })

  export function focusLine() { plot.focus() }

  function navigate(e: KeyboardEvent) {
    if (bar || e.target !== plot || e.altKey || e.ctrlKey || e.metaKey) return
    switch (e.key) {
      case 'ArrowUp': zoom(1, centre, !e.repeat); break
      case 'ArrowDown': zoom(-1, centre, !e.repeat); break
      case 'ArrowLeft': pan(-1, !e.repeat); break
      case 'ArrowRight': pan(1, !e.repeat); break
      case 'Home': jumpToRange(); break
      case 'Enter': case ' ':
        if (!onpick || e.repeat) return
        onpick(markerEditable ? markerAt(centre) : centre, span / width)
        break
      default: return
    }
    e.preventDefault()
  }
  function adjust(e: KeyboardEvent, index: number, amount: number) {
    let next = amount
    const increment = bar ? .01 : step
    switch (e.key) {
      case 'ArrowLeft': case 'ArrowDown': next -= increment; break
      case 'ArrowRight': case 'ArrowUp': next += increment; break
      case 'Home': next = markerBounds[0]; break
      case 'End': next = markerBounds[1]; break
      default: return
    }
    e.preventDefault()
    stopZoom()
    const [min, max] = markerBounds
    next = clamp(snap(next, increment), min, max)
    if (next !== amount) { onbegin?.(); onchange?.(next, index) }
    if (next < left || next > left + span) centre = next
  }
</script>

<div class="ruler" class:fixed-range={bar || !!staticRange} class:has-tools={!!tools} role="group" aria-label="Number line">
  {#if !bar && !staticRange}
    <div class="ruler-toolbar">
      {@render tools?.()}
      <div class="ruler-controls">
        <form class="range-controls" aria-label="Visible range" onsubmit={event => { event.preventDefault(); jumpToRange() }}>
          <input aria-label="Range start" aria-invalid={!enteredRange} value={rangeStart} oninput={event => editRange('start', event.currentTarget.value)} />
          <span aria-hidden="true">to</span>
          <input aria-label="Range end" aria-invalid={!enteredRange} value={rangeEnd} oninput={event => editRange('end', event.currentTarget.value)} />
          <button type="submit" aria-label="Go to entered range" disabled={!enteredRange}>Go</button>
        </form>
        <button aria-label="Zoom out" title="Zoom out" disabled={(zoomTarget ?? span) >= spans[0]} onclick={() => zoom(-1)}><i style={'mask-image:url(' + zoomOutIcon + ')'}></i></button>
        <button aria-label="Zoom in" title="Zoom in" disabled={(zoomTarget ?? span) <= narrowest} onclick={() => zoom(1)}><i style={'mask-image:url(' + zoomInIcon + ')'}></i></button>
      </div>
    </div>
  {/if}
  <div class="ruler-track" style:--marker-space={additionalValues.length * 2.8 + 'rem'} use:wheelZoom>
    {#if !bar && !staticRange}<button class="ruler-end left" aria-label="Pan left" title="Pan left" onclick={() => pan(-1, true, true)}><Icon name="arrow"/></button>{/if}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (The labelled plot is a keyboard pan and zoom surface containing a separate marker control.) -->
    <div class="ruler-window" class:static-window={!!staticRange} title={staticRange ? undefined : bar || onpick ? 'Select a point on the line' : 'Click to zoom in, Shift-click to zoom out, or drag to pan'}
      role="group" tabindex={bar || staticRange ? undefined : 0} aria-label={viewLabel}
      aria-keyshortcuts={bar || staticRange ? undefined : 'ArrowLeft ArrowRight ArrowUp ArrowDown Home Enter'}
      onkeydown={staticRange ? undefined : navigate}
      bind:this={plot} bind:clientWidth={width} class:dragging class:bar class:picking={!!onpick} style:--marker-colour={colour.hex}
      onpointerdown={staticRange ? undefined : down} onpointermove={staticRange ? undefined : move}
      onpointerup={staticRange ? undefined : up} onpointercancel={staticRange ? undefined : cancel} onlostpointercapture={staticRange ? undefined : cancel}>
      <span class="digit-probe" aria-hidden="true" bind:clientWidth={digitWidth}>0</span>
      <div class="ruler-axis"></div>
      {#if bar && fillWidth > 0}
        <div class="ruler-fill" aria-hidden="true" style:left={fillStart + '%'} style:width={fillWidth + '%'}></div>
      {/if}
      {#each scale.ticks as tick (tick.value)}
        {#if showTicks}<i class="ruler-tick" class:long={tick.long} class:middle={tick.middle} class:zero={tick.zero} style:left={tick.x + '%'} aria-hidden="true"></i>{/if}
      {/each}
      {#if showNumbers}
        {#each scale.ticks.filter(tick => tick.label) as tick (tick.value)}
          <span class="ruler-label" class:zero={tick.zero} style:left={tick.x + '%'} style:--x={width * tick.x / 100 + 'px'} style:--room={width * (1 - tick.x / 100) + 'px'} transition:fadeZoomLabel>{tick.label}</span>
        {/each}
      {/if}
      {#if onpick}<i class="centre-guide" aria-hidden="true"></i>{/if}
      {#each values as amount, index}
        {@const x = positionOf(amount)}
        {@const markerText = display(amount)}
        {#if x >= -1e-6 && x <= 100 + 1e-6}
          <div class="marker-position" style:--marker-position={x + '%'} style:--marker-lift={index * 2.8 + 'rem'}
            style:--marker-x={width * x / 100 + 'px'} style:--marker-room={width * (1 - x / 100) + 'px'}
            style:--marker-size={Math.max(1, width - 10) * 1.55 / Math.max(1, markerText.length) + 'px'}>
            {#if markerEditable}
              <div class="line-marker" role="slider" tabindex="0" data-marker-index={index}
                aria-label={markerLabel ? markerLabel + (values.length > 1 ? ' ' + (index + 1) : '') : colour.name + ' board amount'}
                aria-valuemin={markerBounds[0]} aria-valuemax={markerBounds[1]} aria-valuenow={amount} aria-valuetext={markerText}
                onkeydown={event => adjust(event, index, amount)} title="Drag to change the value">
                <span>{markerText}</span>
              </div>
            {:else}
              <div class="line-marker fixed" aria-hidden="true"><span>{markerText}</span></div>
            {/if}
          </div>
        {/if}
      {/each}
      {@render plotContent?.()}
    </div>
    {#if !bar && !staticRange}<button class="ruler-end" aria-label="Pan right" title="Pan right" onclick={() => pan(1, true, true)}><Icon name="arrow"/></button>{/if}
  </div>
</div>

<style>
  .ruler { margin:1rem 0 .85rem; }
  .ruler.has-tools { margin-top:0; }
  .ruler-toolbar,.ruler-controls,.range-controls,.ruler-track { display:flex; align-items:center; }
  .ruler-toolbar { flex-wrap:wrap; gap:.45rem .7rem; }
  .ruler-controls { justify-content:flex-end; flex-wrap:wrap; margin-inline-start:auto; gap:.3rem; }
  .range-controls { gap:.25rem; }
  .ruler-controls .range-controls input { width:clamp(3rem,12cqi,5rem); height:2.25rem; padding:.15rem .25rem; text-align:center; }
  .range-controls input,.range-controls span { font-size:1.25rem; }
  .range-controls input[aria-invalid=true] { outline:1px solid var(--sub); outline-offset:-2px; }
  .ruler button { display:grid; place-items:center; min-width:2.25rem; height:2.25rem; padding:.12rem .4rem; border-radius:.5rem; color:var(--text); border:1px solid var(--border); background:var(--surface); font-size:clamp(1.05rem,3.4cqi,1.5rem); font-weight:700; }
  .ruler-controls i { width:1.12rem; height:1.12rem; background:currentColor; mask-size:contain; mask-position:center; mask-repeat:no-repeat; }
  .ruler-track { padding:.3rem 0 .1rem; position:relative; }
  .ruler.fixed-range { margin-top:0; }
  .fixed-range .ruler-track { padding-top:0; padding-inline:.45rem; }
  .ruler button.ruler-end { background:transparent; border:0; min-width:2.4rem; align-self:center; transform:translateY(calc(var(--marker-space) / 2)); }
  .ruler-end.left :global(svg) { transform:rotate(180deg); }
  .ruler-window { --axis:calc(50% + var(--marker-space) / 2); flex:1; position:relative; height:calc(clamp(5.5rem,18cqi,7.6rem) + var(--marker-space)); min-width:0; touch-action:pan-y; cursor:grab; user-select:none; }
  .ruler-window:not(.bar) { touch-action:none; }
  @media (any-pointer:coarse) {
    .ruler-window:not(.bar) { height:calc(clamp(9rem,34cqi,12rem) + var(--marker-space)); }
  }
  .ruler-window.static-window:not(.bar) {
    --axis:calc(100% - 2.25rem); height:var(--static-plot-height,13.5rem); margin-inline:.7rem; touch-action:pan-y; cursor:default;
  }
  .static-window .ruler-label { font-size:clamp(1.4rem,3.6vw,2.5rem); }
  .ruler-window.dragging,.ruler-window.dragging .line-marker { cursor:grabbing; }
  .ruler-window:focus-visible { outline:2px solid var(--brand); outline-offset:3px; border-radius:.3rem; }
  .ruler-window.picking,.ruler-window.bar { cursor:crosshair; }
  .centre-guide { position:absolute; left:50%; top:calc(33% + var(--marker-space) * .67); height:calc((100% - var(--marker-space)) * .21); border-left:2px dashed var(--brand); pointer-events:none; }
  .ruler-axis,.ruler-tick { position:absolute; top:var(--axis); background:var(--sub); pointer-events:none; }
  .ruler-axis { height:2px; left:-.4rem; right:-.4rem; }
  .ruler-fill { position:absolute; top:50%; height:.6rem; transform:translateY(-50%); background:var(--marker-colour); pointer-events:none; }
  .ruler-tick { width:var(--tick-width,1px); height:var(--tick-height,.22rem); }
  .ruler-tick.middle { height:var(--middle-tick-height,.35rem); }
  .ruler-tick.long { width:var(--long-tick-width,1px); height:var(--long-tick-height,.55rem); }
  .ruler-label,.digit-probe { position:absolute; font-size:clamp(1.1rem,3.6cqi,1.85rem); font-weight:700; line-height:1.1; font-variant-numeric:tabular-nums; pointer-events:none; }
  .digit-probe { visibility:hidden; }
  .ruler-label { top:calc(var(--axis) + var(--label-offset,.67rem)); transform:translateX(clamp(calc(0px - var(--x)), -50%, calc(var(--room) - 100%))); color:var(--text); }
  .ruler-tick.zero { background:var(--brand); height:.88rem; width:3px; }
  .ruler-window:not(.bar) {
    --tick-width:2px; --tick-height:.32rem; --middle-tick-height:.48rem;
    --long-tick-width:3px; --long-tick-height:.72rem; --label-offset:1rem;
  }
  .ruler-window:not(.bar) .ruler-tick { transform:translateX(-50%); }
  .ruler-label.zero { color:var(--brand); }
  .marker-position { display:contents; }
  .line-marker { position:absolute; left:var(--marker-position); top:calc(var(--axis) + 1px); transform:translateY(-100%); width:0; padding-bottom:calc(.5rem + var(--marker-lift)); display:grid; grid-template-columns:minmax(0,1fr); justify-items:start; color:#152922; cursor:ew-resize; }
  .line-marker::before { content:''; position:absolute; left:-1px; bottom:.5rem; width:2px; height:var(--marker-lift); background:var(--marker-colour); pointer-events:none; }
  .line-marker span {
    position:relative; display:block; width:max-content; font-size:min(clamp(1.35rem,4.6cqi,2.25rem),var(--marker-size));
    transform:translateX(clamp(calc(0px - var(--marker-x)), -50%, calc(var(--marker-room) - 100%)));
  }
  .line-marker::after { left:0; transform:translateX(-50%); }
  .line-marker.fixed { pointer-events:none; }
  .bar .line-marker { top:calc(50% - .3rem); }
  .line-marker span { padding:.08rem .3rem; background:var(--marker-colour); line-height:1.05; font-weight:700; border-radius:.3rem; }
  .line-marker::after { content:''; position:absolute; bottom:0; border:.32rem solid transparent; border-top:.52rem solid var(--marker-colour); border-bottom:0; }
  .line-marker:focus-visible span { outline:2px solid var(--brand); outline-offset:2px; }
  .line-marker:focus-visible { outline:none; }
</style>
