<script lang="ts">
  import { onDestroy, tick } from 'svelte'
  import { DENOMINATORS, placeNumerator } from '../../../open-middle/src/fraction-line-model.js'
  import { shuffle } from '../fraction-studio/math'
  import NumberLine from './NumberLine.svelte'
  import PracticeCelebration from './PracticeCelebration.svelte'

  const range = [0, 2] as const
  const maximum = range[1]
  const bank = [0, 1, 2, 3, 4, 5]
  const practiceFractions = shuffle(Array.from({ length: 8 }, (_, index) => index + 1)
    .flatMap(denominator => Array.from({ length: maximum * denominator + 1 },
      (_, numerator) => ({ numerator, denominator }))))
  const practiceSlot = 0
  const practiceGoal = 10
  const colour = { name: 'Jade', hex: '#39a58b' }
  const empty = () => DENOMINATORS.map(() => null)
  type Point = { x: number; y: number }
  type Piece = { digit: number; kind: 'digit' | 'fraction'; index: number | null }
  type Drag = Piece & { id: number; start: Point; element: HTMLElement }
  type Floating = Piece & Point
  type Target = { index: number; part: number | null }

  let { practice }: { practice: boolean } = $props()
  let practiceIndex = $state(0)
  let streak = $state(0)
  let countedPracticeFraction = false
  let celebrating = $state(false)
  let digits = $state<(number | null)[]>(empty())
  let placed = $state(DENOMINATORS.map(() => false))
  let selectedDigit = $state<number | null>(null)
  let selectedFraction = $state<number | null>(null)
  let cursor = $state(0)
  let message = $state('')
  let placementResult = $state<'correct' | 'incorrect'>()
  let workspace: HTMLElement
  let dropArea: HTMLDivElement
  let floatingElement = $state<HTMLDivElement>()
  let lineWidth = $state(0)
  let drag: Drag | undefined
  let floating = $state<Floating>()
  let hover = $state<Target>()
  let suppressClick = false
  let flight: Animation | undefined

  const practiceFraction = $derived(practiceFractions[practiceIndex])
  const numerator = (index: number) => practice ? practiceFraction.numerator : digits[index]
  const denominatorFor = (index: number) => practice ? practiceFraction.denominator : DENOMINATORS[index]
  const fractionValue = (index: number) => numerator(index)! / denominatorFor(index)
  const fractionName = (index: number) => numerator(index) + '/' + denominatorFor(index)
  const guideIndex = $derived(hover?.index ?? selectedFraction)
  const guideDenominator = $derived(guideIndex === null ? 1 : denominatorFor(guideIndex))
  const activePart = $derived(hover ? hover.part : cursor)
  const solved = $derived(!practice && placed.every(Boolean))
  const markers = $derived.by(() => {
    const lanes: number[] = []
    return placed.flatMap((isPlaced, index) =>
      isPlaced ? [{ index, x: fractionValue(index) / maximum }] : [],
    ).sort((a, b) => a.x - b.x).map(marker => {
      const lane = lanes.findIndex(end => (marker.x - end) * lineWidth >= 82)
      const row = lane < 0 ? lanes.length : lane
      lanes[row] = marker.x
      return { ...marker, row }
    })
  })
  const highestMarkerRow = $derived(Math.max(0, ...markers.map(marker => marker.row)))

  function setDigit(index: number, digit: number | null) {
    const next = digit === null
      ? digits.map((current, slot) => slot === index ? null : current)
      : placeNumerator(digits, digit, index)
    placed = placed.map((current, slot) => current && next[slot] === digits[slot])
    digits = next
    selectedDigit = null
    selectedFraction = null
    hover = undefined
    message = ''
    placementResult = undefined
  }

  function digitKey(event: KeyboardEvent, index: number) {
    if (/^[0-5]$/.test(event.key)) setDigit(index, Number(event.key))
    else if (event.key === 'Backspace' || event.key === 'Delete') setDigit(index, null)
    else return
    event.preventDefault()
  }

  function chooseFraction(index: number) {
    selectedDigit = null
    hover = undefined
    placementResult = undefined
    if (fractionValue(index) > maximum) {
      selectedFraction = null
      message = fractionName(index) + ' is greater than 2. Try a different numerator.'
      return
    }
    selectedFraction = index
    cursor = 0
    message = fractionName(index) + ' selected. Tap a space, or use the arrow keys and Enter.'
    dropArea.focus({ preventScroll: true })
  }

  function placeFraction(index: number, matches: boolean) {
    selectedDigit = null
    selectedFraction = null
    if (fractionValue(index) > maximum) {
      message = fractionName(index) + ' is greater than 2. Try a different numerator.'
      return false
    }
    placementResult = matches ? 'correct' : practice ? 'incorrect' : undefined
    if (!matches) {
      if (practice) streak = 0
      message = 'Try placing ' + fractionName(index) + ' again.'
      return false
    }
    placed[index] = true
    if (practice && !countedPracticeFraction) {
      countedPracticeFraction = true
      streak += 1
      if (streak === practiceGoal) {
        celebrating = true
        void playCelebrationChime()
      }
    }
    message = ''
    return true
  }

  function targetRadius(width: number, denominator: number) {
    return Math.min(Math.max(12, Math.min(24, width * .025)), width / (maximum * denominator) * .42)
  }

  function targetAt(index: number, point: Point): Target | undefined {
    const { left, width, top, bottom } = dropArea.getBoundingClientRect()
    const denominator = denominatorFor(index)
    const tolerance = targetRadius(width, denominator)
    if (width <= 0 || point.y < top || point.y > bottom || point.x < left - tolerance || point.x > left + width + tolerance) return
    const divisions = maximum * denominator
    const part = Math.max(0, Math.min(divisions, Math.round((point.x - left) / width * divisions)))
    const targetX = left + width * part / divisions
    return { index, part: Math.abs(point.x - targetX) <= tolerance ? part : null }
  }

  function matchesPoint(index: number, point: Point) {
    return targetAt(index, point)?.part === numerator(index)
  }

  function lineClick(event: MouseEvent) {
    if (selectedFraction === null) return
    const index = selectedFraction
    hover = undefined
    const correct = placeFraction(index, matchesPoint(index, { x: event.clientX, y: event.clientY }))
    void focusPiece(index, correct)
  }

  function lineKey(event: KeyboardEvent) {
    if (selectedFraction === null) return
    const index = selectedFraction
    const lastPart = maximum * denominatorFor(index)
    hover = undefined
    switch (event.key) {
      case 'ArrowLeft': cursor = Math.max(0, cursor - 1); break
      case 'ArrowRight': cursor = Math.min(lastPart, cursor + 1); break
      case 'Home': cursor = 0; break
      case 'End': cursor = lastPart; break
      case 'Enter': case ' ': {
        const correct = placeFraction(index, cursor === numerator(index))
        void focusPiece(index, correct)
        break
      }
      case 'Escape':
        selectedFraction = null
        message = ''
        void focusPiece(index, false)
        break
      default: return
    }
    event.preventDefault()
  }

  async function focusPiece(index: number, onLine: boolean) {
    await tick()
    workspace?.querySelector<HTMLButtonElement>(onLine ? '[data-placed="' + index + '"]' : '[data-fraction="' + index + '"]')
      ?.focus({ preventScroll: true })
  }

  function stopFlight() {
    flight?.cancel()
    flight = undefined
    floating = undefined
  }
  let celebrationAudio: AudioContext | undefined

  async function playCelebrationChime() {
    try {
      const audio = celebrationAudio ??= new AudioContext()
      if (audio.state === 'suspended') await audio.resume()
      if (audio.state !== 'running') return
      const start = audio.currentTime
      for (const [index, frequency] of [523.25, 659.25, 783.99].entries()) {
        const time = start + index * .095
        const note = audio.createOscillator()
        const gain = audio.createGain()
        note.frequency.value = frequency
        gain.gain.setValueAtTime(.001, time)
        gain.gain.exponentialRampToValueAtTime(.075, time + .016)
        gain.gain.exponentialRampToValueAtTime(.001, time + .23)
        note.connect(gain).connect(audio.destination)
        note.start(time)
        note.stop(time + .24)
      }
    } catch {
      // Audio can be unavailable while the visual celebration is still usable.
    }
  }

  onDestroy(() => {
    stopFlight()
    void celebrationAudio?.close().catch(() => {})
  })

  function pointerDown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || drag) return
    suppressClick = false
    const element = (event.target as Element).closest<HTMLElement>('[data-digit], [data-slot], [data-fraction], [data-builder]')
    if (!element || element.matches(':disabled')) return
    const { digit, slot, fraction, builder } = element.dataset
    const index = digit === undefined ? Number(slot ?? fraction ?? builder) : null
    if (index !== null && placed[index]) return
    const amount = index === null ? Number(digit) : numerator(index)
    if (amount === null) return
    stopFlight()
    drag = {
      digit: amount, index, kind: index === null ? 'digit' : 'fraction',
      id: event.pointerId, start: { x: event.clientX, y: event.clientY }, element,
    }
    element.setPointerCapture(event.pointerId)
  }

  function pointerMove(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return
    const x = event.clientX
    const y = event.clientY
    if (!floating && Math.hypot(x - drag.start.x, y - drag.start.y) < 6) return
    if (!floating) {
      selectedDigit = null
      selectedFraction = null
      message = ''
      placementResult = undefined
    }
    floating = { kind: drag.kind, digit: drag.digit, index: drag.index, x, y }
    hover = drag.index === null ? undefined : targetAt(drag.index, { x, y })
    suppressClick = true
  }

  async function floatTo(piece: Floating, destination: () => Element | null) {
    floating = piece
    await tick()
    if (floating?.x !== piece.x || floating?.y !== piece.y || drag) return
    const box = destination()?.getBoundingClientRect()
    if (!box || !floatingElement || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      floating = undefined
      return
    }
    const animation = floatingElement.animate([
      { left: piece.x + 'px', top: piece.y + 'px' },
      { left: box.left + box.width / 2 + 'px', top: box.top + box.height / 2 + 'px' },
    ], { duration: 220, easing: 'ease-out', fill: 'forwards' })
    flight = animation
    try { await animation.finished } catch { return }
    if (flight === animation) stopFlight()
  }

  function pointerEnd(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return
    const source = drag
    drag = undefined
    if (!floating) return
    hover = undefined
    const returnTo = () => source.element.closest('[data-builder]') ?? source.element
    if (event.type !== 'pointerup') {
      void floatTo(floating, returnTo)
      return
    }
    const piece = { ...floating, x: event.clientX, y: event.clientY }
    if (source.kind === 'fraction' && source.index !== null) {
      const index = source.index
      const correct = placeFraction(index, matchesPoint(index, piece))
      void floatTo(piece, () => correct ? workspace.querySelector('[data-placed="' + index + '"]') : returnTo())
      if (correct && document.activeElement === source.element) void focusPiece(index, true)
      return
    }
    const target = document.elementFromPoint(piece.x, piece.y)
    const slot = target?.closest<HTMLElement>('[data-slot]')
    if (slot && workspace.contains(slot)) setDigit(Number(slot.dataset.slot), source.digit)
    else {
      void floatTo(piece, returnTo)
      return
    }
    floating = undefined
  }

  function reset() {
    drag = undefined
    stopFlight()
    hover = undefined
    digits = empty()
    placed = DENOMINATORS.map(() => false)
    selectedDigit = null
    selectedFraction = null
    message = ''
    placementResult = undefined
  }

  function nextFraction() {
    reset()
    countedPracticeFraction = false
    practiceIndex = (practiceIndex + 1) % practiceFractions.length
    void focusPiece(practiceSlot, false)
  }

  function dismissCelebration(advance: boolean) {
    celebrating = false
    if (advance) nextFraction()
    else workspace.querySelector<HTMLButtonElement>('.next-fraction')?.focus({ preventScroll: true })
  }
</script>

{#snippet fraction(numerator: number, denominator: number)}
  <span class="fraction" aria-hidden="true"><span>{numerator}</span><span>{denominator}</span></span>
{/snippet}

<section class="activity panel" style:--highest-marker-row={highestMarkerRow}
  aria-label={practice ? '#59 Practice' : 'Open Middle #59'} bind:this={workspace}
  onpointerdown={pointerDown} onpointermove={pointerMove}
  onpointerup={pointerEnd} onpointercancel={pointerEnd} onlostpointercapture={pointerEnd}
  onclickcapture={event => {
    if (suppressClick && event.detail !== 0) {
      event.preventDefault()
      event.stopPropagation()
      suppressClick = false
    }
  }}>
  {#if practice}
    <div class="practice-heading">
      <p class="prompt">Drag this fraction to where it belongs on the number line.</p>
      <p class="streak" aria-live="polite" aria-atomic="true">Streak <strong>{streak}</strong></p>
    </div>
    <div class="practice-source">
      <button class="quiet token practice-piece" type="button" data-fraction={practiceSlot} disabled={placed[practiceSlot]}
        class:in-flight={!placed[practiceSlot] && floating?.kind === 'fraction'}
        class:incorrect={placementResult === 'incorrect'}
        aria-label={'Place ' + fractionName(practiceSlot)}
        aria-pressed={selectedFraction === practiceSlot} onclick={() => chooseFraction(practiceSlot)}>
        {@render fraction(practiceFraction.numerator, practiceFraction.denominator)}
      </button>
    </div>
  {:else}
    <p class="prompt">Use digits 0–5 at most once each to build five fractions. Drag each completed fraction to where it belongs on the line. Tap a numerator to remove it.</p>
    <div class="digit-bank" role="group" aria-label="Numerator digits">
      {#each bank as digit (digit)}
        <button class="quiet digit" type="button" data-digit={digit} disabled={digits.includes(digit)}
          class:in-flight={floating?.kind === 'digit' && floating.index === null && floating.digit === digit}
          aria-label={'Digit ' + digit + (digits.includes(digit) ? ', in use' : '')}
          aria-pressed={selectedDigit === digit} onclick={() => {
            selectedFraction = null
            selectedDigit = selectedDigit === digit ? null : digit
            message = selectedDigit === null ? '' : 'Choose a numerator space for ' + digit + '.'
          }}>{digit}</button>
      {/each}
    </div>
    <div class="builders" role="group" aria-label="Build five fractions">
      {#each DENOMINATORS as denominator, index (denominator)}
        {@const digit = digits[index]}
        <div class="builder" data-builder={index}
          class:in-flight={!placed[index] && floating?.kind === 'fraction' && floating.index === index}>
          <button class="quiet numerator" type="button" data-slot={index}
            class:filled={digit !== null}
            aria-label={'Numerator over ' + denominator + ', ' + (digit ?? 'empty')}
            onkeydown={event => digitKey(event, index)} onclick={() => setDigit(index, digit === null ? selectedDigit : null)}>
            {digit ?? ''}
          </button>
          <button class="quiet denominator" type="button" data-fraction={index} disabled={digit === null || placed[index]}
            aria-label={digit === null ? 'Denominator ' + denominator : placed[index] ? fractionName(index) + ' is on the line' : 'Place ' + fractionName(index)}
            aria-pressed={selectedFraction === index} onclick={() => chooseFraction(index)}>
            {denominator}
          </button>
        </div>
      {/each}
    </div>
  {/if}

  <NumberLine value={null} {colour} staticRange={range}>
    {#snippet plotContent()}
      <div class="drop-area" bind:this={dropArea} bind:clientWidth={lineWidth} role="slider"
        tabindex={selectedFraction === null ? -1 : 0} aria-label="Placement on the number line"
        aria-valuemin={0} aria-valuemax={maximum}
        aria-valuenow={selectedFraction === null ? 0 : cursor / guideDenominator}
        aria-valuetext={selectedFraction === null ? undefined : cursor + '/' + guideDenominator}
        class:selecting={selectedFraction !== null} onkeydown={lineKey} onclick={lineClick}
        onpointermove={event => {
          if (selectedFraction !== null && !drag) hover = targetAt(selectedFraction, { x: event.clientX, y: event.clientY })
        }}
        onpointerleave={() => { if (!drag) hover = undefined }}>
        {#if guideIndex !== null}
          {@const divisions = maximum * guideDenominator}
          <div class="target-guides" aria-hidden="true" style:--target-radius={targetRadius(lineWidth, guideDenominator) + 'px'}>
            {#each Array(divisions + 1) as _, part}
              <span class="target-guide" class:active={activePart === part} style:left={part / divisions * 100 + '%'}></span>
            {/each}
          </div>
        {/if}
      </div>
      {#each markers as marker (marker.index)}
        {@const { index, x, row } = marker}
        <div class="placed-marker" style:left={x * 100 + '%'} style:--lane={row}
          class:in-flight={floating?.kind === 'fraction' && floating.index === index}>
          <button class="quiet token correct" type="button" data-placed={index}
            aria-label={'Return ' + fractionName(index)} onclick={() => {
              placed[index] = false
              message = ''
              placementResult = undefined
              void focusPiece(index, false)
            }}>
            {@render fraction(numerator(index)!, denominatorFor(index))}
          </button>
        </div>
      {/each}
    {/snippet}
  </NumberLine>

  <div class="footer">
    <div class="results" role="status">
      <p class="feedback" class:correct={placementResult === 'correct'} class:incorrect={placementResult === 'incorrect'}>
        {#if placementResult === 'correct'}
          <span aria-hidden="true">✓</span> Correct
        {:else if placementResult === 'incorrect'}
          <span aria-hidden="true">✕</span> Incorrect. Try again.
        {:else}
          {message}
        {/if}
      </p>
      {#if solved}<p class="solved correct">You solved it!</p>{/if}
    </div>
    {#if practice}
      {#if placed[practiceSlot]}<button class="quiet next-fraction" type="button" onclick={nextFraction}>Next Fraction</button>{/if}
    {:else}
      <button class="quiet" type="button" onclick={reset}>Reset</button>
    {/if}
  </div>

  {#if floating}
    <div class="floating" class:digit={floating.kind === 'digit'} class:token={floating.kind === 'fraction'}
      class:correct={placementResult === 'correct'} class:incorrect={placementResult === 'incorrect'}
      bind:this={floatingElement} aria-hidden="true" style:left={floating.x + 'px'} style:top={floating.y + 'px'}>
      {#if floating.kind === 'fraction' && floating.index !== null}
        {@render fraction(floating.digit, denominatorFor(floating.index))}
      {:else}
        {floating.digit}
      {/if}
    </div>
  {/if}
</section>

{#if celebrating}
  <PracticeCelebration streak={practiceGoal} onDismiss={dismissCelebration} />
{/if}

<style>
  .activity.panel {
    --digit-size:clamp(2.4rem,13vw,5.5rem);
    --digit-font:clamp(1.6rem,4.8vw,3.6rem);
    --token-size:clamp(3.25rem,6vw,4.5rem);
    --lane-gap:calc(var(--token-size) + .2rem);
    --static-plot-height:calc(3.25rem + var(--highest-marker-row) * var(--lane-gap) + var(--token-size));
    --used-ink:color-mix(in srgb, var(--text) 56%, var(--surface));
    display:grid; gap:clamp(.65rem,1.4vw,1.25rem); padding-inline:clamp(.5rem,2vw,1.25rem);
  }
  .activity .prompt { max-width:60ch; margin-inline:auto; text-align:center; font-size:clamp(1.12rem,2.3vw,1.9rem); line-height:1.4; }
  .practice-heading { display:grid; justify-items:center; gap:.45rem; }
  .streak { display:flex; align-items:center; gap:.45rem; padding:.25rem .75rem; border:1px solid var(--border); border-radius:2rem; color:var(--sub); font-size:.9rem; }
  .streak strong { color:var(--text); font-variant-numeric:tabular-nums; }
  .practice-source { display:grid; place-items:center; }
  .activity .token.practice-piece {
    --token-size:clamp(4.75rem,12vw,7rem);
    cursor:grab; touch-action:none; user-select:none;
  }
  .digit-bank,.builders,.footer { display:flex; align-items:center; justify-content:center; gap:clamp(.25rem,1.5vw,1.25rem); }
  .digit-bank { padding-block:.25rem; }
  .builders { gap:clamp(.45rem,3.5vw,3rem); }
  .builder { display:grid; justify-items:center; gap:.25rem; touch-action:none; }
  .builder:has(.denominator:not(:disabled)) { cursor:grab; }
  .activity :is(.digit,.numerator,.denominator) {
    display:grid; place-items:center; width:var(--digit-size); height:var(--digit-size); min-height:0; padding:0;
    font-size:var(--digit-font); line-height:1; font-weight:700; touch-action:none; user-select:none;
  }
  .activity :is(.digit,.numerator) { border:2px solid var(--text); border-radius:50%; background:var(--surface); }
  .activity .digit[aria-pressed=true] { color:var(--surface); background:var(--text); }
  .activity .digit:disabled {
    color:var(--used-ink); border-color:var(--used-ink); opacity:1;
    mask-image:repeating-linear-gradient(135deg,#000 0 5px,#0005 5px 9px);
  }
  .activity .numerator:not(.filled) { border-style:dotted; border-color:var(--sub); background:transparent; cursor:pointer; }
  .activity .denominator { height:calc(var(--digit-size) * .78); border:0; border-top:2px solid var(--text); border-radius:0; background:transparent; }
  .activity .denominator:disabled { opacity:1; }
  .activity [aria-pressed=true] { outline:2px solid var(--brand); outline-offset:2px; }
  .activity .digit:not(:disabled),.activity .numerator,.activity .denominator:not(:disabled) { cursor:grab; }
  .activity .drop-area { position:absolute; top:calc(var(--axis) - 3.25rem); height:4.5rem; inset-inline:0; }
  .drop-area.selecting { cursor:crosshair; }
  .drop-area:focus-visible { outline:2px solid var(--brand); outline-offset:2px; }
  .target-guides { position:absolute; inset:0; pointer-events:none; }
  .target-guide {
    position:absolute; inset-block:0; width:calc(2 * var(--target-radius)); transform:translateX(-50%);
    border:1px dashed color-mix(in srgb,var(--brand) 63%,transparent); border-radius:.5rem;
    background:color-mix(in srgb,var(--brand) 10%,transparent);
  }
  .target-guide.active { border:2px solid var(--brand); background:color-mix(in srgb,var(--brand) 31%,transparent); }
  .placed-marker { position:absolute; bottom:calc(100% - var(--axis)); width:0; height:calc(var(--lane) * var(--lane-gap) + .65rem); }
  .placed-marker::before { content:''; position:absolute; inset-block:0; width:2px; background:var(--brand); transform:translateX(-50%); pointer-events:none; }
  .placed-marker::after { content:''; position:absolute; bottom:-.2rem; width:.4rem; height:.4rem; border-radius:50%; background:var(--brand); transform:translateX(-50%); pointer-events:none; }
  .activity .token { display:grid; place-items:center; width:var(--token-size); height:var(--token-size); min-height:0; padding:0; border:1.5px solid var(--brand); border-radius:.55rem; background:var(--surface); font-size:calc(var(--token-size) * .41); font-weight:700; }
  .correct { --result-ink:light-dark(#17613a,#adf2c5); --result-fill:light-dark(#e0f5e7,#204d35); }
  .incorrect { --result-ink:light-dark(#a32232,#ffb1b7); --result-fill:light-dark(#fce5e8,#582932); }
  .activity .token:is(.correct,.incorrect) { border:2px solid var(--result-ink); background:var(--result-fill); color:var(--result-ink); }
  .activity .placed-marker .token { position:absolute; top:0; transform:translate(-50%,-100%); z-index:1; }
  .fraction { display:grid; min-width:.85em; text-align:center; line-height:.9; gap:.12em; }
  .fraction > :first-child { border-bottom:1px solid currentColor; padding-bottom:.12em; }
  .activity .floating { position:fixed; transform:translate(-50%,-50%); z-index:5; pointer-events:none; color:var(--text); }
  .in-flight { opacity:0; }
  .activity .in-flight:disabled { opacity:0; }
  .footer { justify-content:space-between; min-height:2.6rem; font-size:clamp(1rem,1.7vw,1.35rem); }
  .results { display:grid; justify-items:start; gap:.35rem; }
  .solved { color:var(--result-ink); font-size:clamp(1.35rem,3vw,2rem); font-weight:700; }
  .activity .next-fraction { min-height:3.25rem; padding:.65rem 1.2rem; font-size:clamp(1.15rem,2vw,1.5rem); }
  .feedback:is(.correct,.incorrect) {
    display:flex; align-items:center; gap:.4em; padding:.35em .65em; border-radius:.5rem;
    background:var(--result-fill); color:var(--result-ink); font-weight:700;
  }
</style>
