<script lang="ts">
  import { onDestroy, tick, type Snippet } from 'svelte'
  import { shouldReduceMotion } from '../../../../packages/motion-preference/index'
  import { playTileCue } from './tile-audio'
  import Icon from '../fraction-studio/Icon.svelte'
  import broom from '../fraction-studio/assets/clear.svg?raw'

  let { header }: { header: Snippet<[Snippet]> } = $props()

  const palette = [
    { denominator: 1, color: '#b84375' }, { denominator: 2, color: '#dc5a52' },
    { denominator: 3, color: '#df813b' }, { denominator: 4, color: '#d6a624' },
    { denominator: 5, color: '#78a342' }, { denominator: 6, color: '#36aa96' },
    { denominator: 8, color: '#418bc4' }, { denominator: 10, color: '#6e65c3' },
    { denominator: 12, color: '#a45ca8' },
  ] as const
  type Piece = typeof palette[number]
  type Tile = { id: number; piece: Piece }
  type Point = { x: number; y: number }
  type Drag = {
    pointerId: number
    piece: Piece
    source?: { row: number; tile: Tile }
    startX: number
    startY: number
    grabX: number
    grabY: number
    x: number
    y: number
    moving: boolean
    row?: number
  }

  // Every tile is an integer number of these steps, so fitting and summing are exact.
  const stepsPerWhole = 120
  const dragThreshold = 8
  const repeatDropRadius = 40
  const repeatDropWindow = 900
  const steps = (piece: Piece) => stepsPerWhole / piece.denominator
  const sum = (row: Tile[]) => row.reduce((total, tile) => total + steps(tile.piece), 0)
  function gcd(a: number, b: number): number {
    while (b) [a, b] = [b, a % b]
    return a
  }
  function fraction(numerator: number, denominator: number) {
    return denominator === 1 ? String(numerator) : `${numerator}/${denominator}`
  }
  function tally(row: Tile[]) {
    const denominator = row.reduce((common, { piece }) =>
      common * piece.denominator / gcd(common, piece.denominator), 1)
    const numerator = sum(row) * denominator / stepsPerWhole
    const divisor = gcd(numerator, denominator)
    return {
      total: { numerator, denominator },
      simplified: { numerator: numerator / divisor, denominator: denominator / divisor },
    }
  }

  let rows = $state<Tile[][]>([[], [], [], []])
  let activeRow = $state(0)
  let revealed = $state([false, false, false, false])
  let units = $state<1 | 2>(1)
  let capacity = $derived(units * stepsPerWhole)
  let hasTiles = $derived(rows.some(row => row.length > 0))
  let message = $state('')
  let laneSize = $state<DOMRectReadOnly>()
  let wholeWidth = $derived((laneSize?.width ?? 0) / units)
  let drag = $state<Drag>()
  let recentDrop: Point & { piece: Piece; row: number; time: number } | undefined
  let nextTileId = 0
  let board: HTMLDivElement
  let soundEnabled = $state(true)
  let audio: AudioContext | undefined
  let puffs = $state<(Point & { id: number })[]>([])
  let nextPuffId = 0
  const clouds = [
    { x: -19, y: -6, size: 23 }, { x: -8, y: -19, size: 25 },
    { x: 11, y: -17, size: 28 }, { x: 20, y: 1, size: 19 },
    { x: 5, y: 8, size: 24 }, { x: -12, y: 9, size: 17 },
  ]

  async function playSound(cue: Parameters<typeof playTileCue>[1], denominator = 1) {
    if (!soundEnabled || document.hidden) return
    try {
      const context = audio ??= new AudioContext()
      if (context.state !== 'running') await context.resume()
      if (soundEnabled && context.state === 'running') playTileCue(context, cue, denominator)
    } catch { /* The tiles still work when audio is unavailable. */ }
  }

  onDestroy(() => { if (audio) void audio.close().catch(() => {}) })

  function placedButtons() {
    return board.querySelectorAll<HTMLButtonElement>('[data-tile-id]')
  }

  function capturePositions() {
    if (shouldReduceMotion()) return
    return new Map(Array.from(placedButtons(), element => [Number(element.dataset.tileId), element.getBoundingClientRect()]))
  }

  async function slideTiles(previous: ReturnType<typeof capturePositions>, drop?: Point & { id: number }) {
    if (!previous) return
    await tick()
    if (!board?.isConnected || shouldReduceMotion()) return

    for (const element of placedButtons()) {
      const id = Number(element.dataset.tileId)
      const landing = drop?.id === id ? drop : undefined
      const from = landing ?? previous.get(id)
      element.getAnimations().find(animation => animation.id === 'tile-slide')?.cancel()
      if (!from) continue

      const to = element.getBoundingClientRect()
      const x = from.x - to.x - (landing ? to.width / 2 : 0)
      const y = from.y - to.y - (landing ? to.height / 2 : 0)
      const distance = Math.hypot(x, y)
      if (distance < .5) continue

      const frames: Keyframe[] = [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }]
      if (landing) {
        frames[0].zIndex = '2'
        frames.splice(1, 0, { transform: `translateX(${x * .72}px)`, zIndex: '2', offset: .35 })
        frames[2].zIndex = '2'
      }
      element.animate(frames, {
        id: 'tile-slide', duration: Math.min(330, 155 + distance * .35), easing: 'cubic-bezier(.2, .7, .28, 1)',
      })
    }
  }

  function chooseUnits(value: 1 | 2) {
    if (units === value) return
    units = value
    clearCanvas()
  }

  function chooseRow(row: number) {
    recentDrop = undefined
    activeRow = row
    message = ''
  }

  function detachTile(row: number, tile: Tile) {
    rows[row] = rows[row].filter(item => item.id !== tile.id)
    if (!rows[row].length) revealed[row] = false
  }

  function removeTile(row: number, tile: Tile, releasedAt?: Point) {
    const previous = capturePositions()
    detachTile(row, tile)
    chooseRow(row)
    void slideTiles(previous)
    void playSound('remove')
    if (!previous) return
    const bounds = previous.get(tile.id)
    const puffAt = releasedAt ?? (bounds && { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 })
    if (puffAt) puffs = [...puffs, { ...puffAt, id: nextPuffId++ }]
  }

  function placeTile(piece: Piece, row: number, at = capacity, source?: Drag['source'], releasedAt?: Point) {
    const destination = rows[row].filter(tile => tile.id !== source?.tile.id)
    if (sum(destination) + steps(piece) > capacity) {
      message = `Row ${row + 1} has no room for this tile.`
      return false
    }

    // In the source row the dragged tile still takes up room while it is held.
    let left = 0
    let before = 0
    for (const tile of rows[row]) {
      const width = steps(tile.piece)
      if (tile.id !== source?.tile.id) {
        if (at < left + width / 2) break
        before++
      }
      left += width
    }
    const previous = capturePositions()
    const tile = source?.tile ?? { piece, id: nextTileId++ }
    destination.splice(before, 0, tile)
    if (source && source.row !== row) detachTile(source.row, tile)
    rows[row] = destination
    chooseRow(row)
    void slideTiles(previous, releasedAt && { ...releasedAt, id: tile.id })
    void playSound('drop', piece.denominator)
    return true
  }

  function clearCanvas() {
    rows = [[], [], [], []]
    revealed = [false, false, false, false]
    chooseRow(0)
  }

  function laneAt(x: number, y: number) {
    return document.elementsFromPoint(x, y).find((element): element is HTMLElement =>
      element instanceof HTMLElement && element.hasAttribute('data-fraction-row'))
  }

  function dropTile(piece: Piece, lane: HTMLElement, pointer: Point, releasedAt: Point, source?: Drag['source']) {
    const row = Number(lane.dataset.fractionRow)
    const bounds = lane.getBoundingClientRect()
    const at = (releasedAt.x - bounds.left) / bounds.width * capacity
    if (placeTile(piece, row, at, source, releasedAt) && !source) {
      recentDrop = { ...pointer, piece, row, time: performance.now() }
    }
  }

  function repeatDrop(event: MouseEvent) {
    const pointer = { x: event.clientX, y: event.clientY }
    if (!recentDrop || performance.now() - recentDrop.time > repeatDropWindow ||
        Math.hypot(pointer.x - recentDrop.x, pointer.y - recentDrop.y) > repeatDropRadius) return false

    const lane = laneAt(pointer.x, pointer.y)
    if (!lane || Number(lane.dataset.fractionRow) !== recentDrop.row) return false
    dropTile(recentDrop.piece, lane, pointer, pointer)
    return true
  }

  function startDrag(event: PointerEvent & { currentTarget: HTMLButtonElement }, piece: Piece, source?: Drag['source']) {
    if (drag || !event.isPrimary || event.button !== 0) return
    if (!source) recentDrop = undefined
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag = {
      pointerId: event.pointerId, piece, source, moving: false,
      startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY,
      grabX: event.clientX - (bounds.left + bounds.width / 2),
      grabY: event.clientY - (bounds.top + bounds.height / 2),
    }
  }

  function trackDrag(event: PointerEvent) {
    if (!drag || drag.pointerId !== event.pointerId) return
    const { clientX: x, clientY: y } = event
    if (!drag.moving && Math.hypot(x - drag.startX, y - drag.startY) < dragThreshold) return
    const lane = laneAt(x, y)
    drag = { ...drag, x, y, moving: true, row: lane ? Number(lane.dataset.fractionRow) : undefined }
  }

  function finishDrag(event: PointerEvent) {
    if (!drag || drag.pointerId !== event.pointerId) return
    const { piece, source, moving, grabX, grabY } = drag
    drag = undefined
    if (!moving) {
      if (source) {
        if (!repeatDrop(event)) removeTile(source.row, source.tile)
      } else placeTile(piece, activeRow)
      return
    }

    const pointer = { x: event.clientX, y: event.clientY }
    const releasedAt = { x: pointer.x - grabX, y: pointer.y - grabY }
    const lane = laneAt(pointer.x, pointer.y)
    if (lane) dropTile(piece, lane, pointer, releasedAt, source)
    else if (source) removeTile(source.row, source.tile, pointer)
  }

  function cancelDrag(event: PointerEvent) {
    if (drag?.pointerId === event.pointerId) drag = undefined
  }
</script>

<svelte:window onkeydown={event => {
  if (event.key === 'Escape') {
    drag = undefined
    recentDrop = undefined
  }
}} />

{#snippet fractionResult({ numerator, denominator }: { numerator: number; denominator: number }, equivalent = false)}
  <math displaystyle="true">
    {#if equivalent}<mo>=</mo>{/if}
    {#if denominator === 1}
      <mn>{numerator}</mn>
    {:else}
      <mfrac><mn>{numerator}</mn><mn>{denominator}</mn></mfrac>
    {/if}
  </math>
{/snippet}

{#snippet tileLabel({ denominator }: Piece)}
  {#if denominator === 1}
    <span class="whole-label" aria-hidden="true">1</span>
  {:else}
    <span class="fraction-label" class:two-digit={denominator >= 10} aria-hidden="true"><span>1</span><span>{denominator}</span></span>
  {/if}
{/snippet}

{#snippet tileButton(piece: Piece, source?: Drag['source'])}
  {@const label = fraction(1, piece.denominator)}
  <button type="button" class="tile" class:placed={source}
    class:dragging={drag?.moving && source && drag.source?.tile.id === source.tile.id}
    data-tile-id={source?.tile.id}
    style:--tile-color={piece.color}
    style:--tile-width={source ? `${100 * steps(piece) / capacity}%` : `${wholeWidth / piece.denominator}px`}
    aria-label={source ? `Remove ${label} tile from row ${source.row + 1}` : `Add ${label} tile to selected row`}
    onpointerdown={event => startDrag(event, piece, source)}
    onpointermove={trackDrag} onpointerup={finishDrag}
    onpointercancel={cancelDrag} onlostpointercapture={cancelDrag}
    onclick={event => {
      // Pointer activation is handled at release so a drag never also counts as a click.
      if (event.detail !== 0) return
      if (source) {
        event.currentTarget.closest('.canvas-row')?.querySelector<HTMLButtonElement>('.row-picker')?.focus()
        removeTile(source.row, source.tile)
      } else placeTile(piece, activeRow)
    }}>
    {@render tileLabel(piece)}
  </button>
{/snippet}

{#snippet toolbar()}
  <div class="toolbar">
    <div class="unit-switch" role="group" aria-label="Canvas width">
      <button type="button" aria-pressed={units === 1} onclick={() => chooseUnits(1)}>Single</button>
      <button type="button" aria-pressed={units === 2} onclick={() => chooseUnits(2)}>Double</button>
    </div>
    <button class="toolbar-button sound-button" type="button" aria-label="Tile sounds" aria-pressed={soundEnabled}
      title={soundEnabled ? 'Mute tile sounds' : 'Enable tile sounds'} onclick={() => soundEnabled = !soundEnabled}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        {#if soundEnabled}<path d="M15 9a4 4 0 0 1 0 6m2.8-8.8a8 8 0 0 1 0 11.6" />
        {:else}<path d="m16 9 5 6m0-6-5 6" />{/if}
      </svg>
    </button>
    <button class="toolbar-button clear-button" type="button" aria-label="Clear canvas" title="Clear canvas" disabled={!hasTiles} onclick={clearCanvas}>
      <span>{@html broom}</span>
    </button>
  </div>
{/snippet}

{@render header(toolbar)}

<main class="fraction-tiles" aria-label="Fraction Tiles">

  <!-- svelte-ignore a11y_no_noninteractive_tabindex (The canvas scrolls horizontally on narrow screens.) -->
  <div class="board-scroll" role="region" aria-label="Fraction tile canvas" tabindex="0">
    <div class="board" class:double={units === 2} bind:this={board}>
      <div class="canvas-header">
        <div class="scale">
          <span class="start-mark">0</span>
          {#if units === 2}<span class="whole-mark">1.0</span>{/if}
          <span class="end-mark">{units}.0</span>
        </div>
        <span>Total</span>
        <span>Simplified</span>
      </div>

      {#each rows as row, index}
        {@const values = tally(row)}
        <div class="canvas-row" class:active={index === activeRow} role="group" aria-label={`Row ${index + 1}`}>
          <div class="lane" class:drop-target={drag?.row === index} data-fraction-row={index}>
            <button class="row-picker" type="button" aria-label={`Select row ${index + 1}`}
              aria-pressed={index === activeRow} onclick={event => {
                if (event.detail === 0 || !repeatDrop(event)) chooseRow(index)
              }}></button>
            {#if index === 0}<div class="lane-width" bind:contentRect={laneSize}></div>{/if}
            {#each row as tile (tile.id)}
              {@render tileButton(tile.piece, { row: index, tile })}
            {/each}
          </div>
          <output class="row-total" aria-label={`Row ${index + 1} total`}>{@render fractionResult(values.total)}</output>
          <div class="simplified">
            <button class="eye-button" type="button" disabled={!row.length} aria-expanded={revealed[index]}
              aria-controls={`fraction-tiles-simplified-${index}`}
              aria-label={`${revealed[index] ? 'Hide' : 'Show'} simplified fraction for row ${index + 1}`}
              onclick={() => revealed[index] = !revealed[index]}>
              <Icon name="reveal" size={19} />
            </button>
            <span class="equivalent" id={`fraction-tiles-simplified-${index}`} hidden={!revealed[index]}>{@render fractionResult(values.simplified, true)}</span>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <section class="tile-tray" aria-label="Tiles">
    <p class="tile-message" role="status">{message}</p>
    <div class="palette">
      {#each palette as piece (piece.denominator)}
        {@render tileButton(piece)}
      {/each}
    </div>
  </section>

  {#if drag?.moving}
    <div class="tile ghost" aria-hidden="true" style:--tile-color={drag.piece.color}
      style:left={`${drag.x - drag.grabX}px`} style:top={`${drag.y - drag.grabY}px`}
      style:--tile-width={`${wholeWidth / drag.piece.denominator}px`}>
      {@render tileLabel(drag.piece)}
    </div>
  {/if}
  {#each puffs as puff (puff.id)}
    <div class="smoke-puff" aria-hidden="true" style:left={puff.x + 'px'} style:top={puff.y + 'px'}
      onanimationend={event => { if (event.target === event.currentTarget) puffs = puffs.filter(item => item.id !== puff.id) }}>
      {#each clouds as cloud}
        <span style:--x={cloud.x + 'px'} style:--y={cloud.y + 'px'} style:--size={cloud.size + 'px'}></span>
      {/each}
    </div>
  {/each}
</main>

<style>
  .fraction-tiles, .toolbar {
    --selection: #327c69;
    --selected-fill: color-mix(in srgb, var(--selection) 14%, var(--paper));
  }
  :global(.dark-mode) .fraction-tiles, :global(.dark-mode) .toolbar { --selection: #78c8b1; }
  .fraction-tiles {
    --row-height: clamp(3.4rem, 8.5dvh, 5rem);
    width: min(100%, 67rem);
    margin-inline: auto;
    padding: clamp(.5rem, 2dvh, 1.5rem) clamp(.65rem, 3vw, 2rem) 2rem;
  }
  .toolbar, .unit-switch { display: flex; align-items: center; }
  .toolbar { justify-self: center; gap: .6rem; }
  @media (max-width: 30rem) {
    .toolbar { grid-column: 1 / -1; grid-row: 2; }
  }
  .unit-switch { padding: .2rem; border: 1px solid var(--line); border-radius: .85rem; background: var(--paper); }
  .unit-switch button, .toolbar-button, .eye-button {
    display: grid;
    place-items: center;
    border: 1px solid transparent;
    background: transparent;
    color: var(--ink);
    font-weight: 700;
  }
  .unit-switch button { min-height: 2.2rem; padding-inline: .8rem; border-radius: .63rem; }
  .unit-switch button[aria-pressed='true'], .eye-button[aria-expanded='true'] {
    border-color: var(--selection);
    background: var(--selected-fill);
  }
  .toolbar-button { width: 2.75rem; height: 2.75rem; border-color: var(--line); border-radius: .85rem; background: var(--paper); }
  .clear-button span, .clear-button :global(svg) { display: block; width: 1.45rem; height: 1.45rem; }
  .sound-button svg {
    width: 1.25rem;
    height: 1.25rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  button:disabled { opacity: .42; }
  .toolbar button:hover:not(:disabled), .eye-button:hover:not(:disabled) { background: var(--soft); }

  .board-scroll { overflow-x: auto; border: 1px solid var(--line); border-radius: 1rem; background: var(--paper); }
  .board-scroll:focus-visible { outline: 3px solid #a993ec; outline-offset: 3px; }
  .board {
    --heading-size: clamp(1.65rem, 3.5vw, 2.5rem);
    --total-column: calc(3 * var(--heading-size));
    --simplified-column: calc(5.3 * var(--heading-size));
    --canvas-min: 15rem;
    --board-inset: .9rem;
    min-width: calc(var(--canvas-min) + var(--total-column) + var(--simplified-column) + var(--board-inset));
    padding-inline-start: var(--board-inset);
  }
  .board.double { --canvas-min: 30rem; }
  .canvas-header, .canvas-row { display: grid; grid-template-columns: minmax(0, 1fr) var(--total-column) var(--simplified-column); align-items: center; text-align: center; }
  .canvas-header { padding-block: .25rem; color: var(--muted); font-size: var(--heading-size); font-weight: 700; }
  .scale { position: relative; align-self: stretch; font-size: .85rem; font-variant-numeric: tabular-nums; }
  .scale span { position: absolute; top: 50%; transform: translate(-50%, -50%); }
  .start-mark { left: .5px; }
  .whole-mark { left: 50%; }
  .end-mark { left: calc(100% - .5px); }
  .canvas-row { border-top: 1px solid var(--line); }
  .canvas-row.active { background: var(--selected-fill); }
  .eye-button { width: 2rem; height: 2rem; padding: 0; border-radius: .55rem; }
  .row-picker { position: absolute; inset: 0; width: 100%; padding: 0; border: 0; background: transparent; }
  .row-picker:hover, .row-picker[aria-pressed='true'], .lane.drop-target .row-picker { background: var(--selected-fill); }
  .row-picker:focus-visible { outline-offset: -3px; }
  .lane {
    position: relative;
    display: flex;
    height: var(--row-height);
    border-inline: 1px solid var(--line);
    background: var(--canvas);
  }
  .lane-width { position: absolute; inset: 0; pointer-events: none; }
  .double .lane::after {
    content: '';
    position: absolute;
    z-index: 1;
    inset: 0 auto 0 50%;
    transform: translateX(-50%);
    border-left: 2px dashed var(--muted);
    pointer-events: none;
  }
  .row-total, .equivalent {
    font-size: min(var(--heading-size), calc(var(--row-height) * .54));
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .row-total { padding-inline: .15rem; }
  .row-total math, .equivalent math { font: inherit; vertical-align: middle; }
  .simplified { display: flex; align-items: center; gap: .15rem; padding-left: .25rem; }

  .tile-tray { margin-top: 1rem; padding: .85rem; border: 1px solid var(--line); border-radius: 1rem; background: var(--paper); }
  .tile-message { margin: 0 0 .75rem; color: var(--muted); font-size: .875rem; }
  .tile-message:empty { margin: 0; }
  .palette { display: flex; flex-wrap: wrap-reverse; gap: .4rem; }
  .tile {
    display: grid;
    place-items: center;
    flex: none;
    width: var(--tile-width);
    min-width: 0;
    height: var(--row-height);
    padding: 0;
    border: 0;
    border-radius: .25rem;
    background: var(--tile-color);
    box-shadow: inset 0 0 0 1px #0007;
    color: #fff;
    container-type: inline-size;
    font: 700 1rem / .95 'Atkinson Hyperlegible Next', Arial, sans-serif;
    -webkit-text-stroke: 2px #000;
    paint-order: stroke fill;
    touch-action: none;
    user-select: none;
    cursor: grab;
  }
  .tile:hover { filter: brightness(1.12); }
  .tile:active { cursor: grabbing; }
  .tile.placed { z-index: 1; }
  .tile.placed:focus-visible { z-index: 2; outline-offset: -3px; }
  .tile.dragging { opacity: .45; }
  .whole-label { font-size: min(calc(var(--row-height) * .86), 145cqi); }
  .fraction-label {
    display: grid;
    justify-items: stretch;
    text-align: center;
    font-size: min(calc((var(--row-height) - .6rem) / 2), 145cqi);
  }
  .fraction-label.two-digit { font-size: min(calc((var(--row-height) - .6rem) / 2), 76cqi); }
  .fraction-label span + span { margin-top: 2px; padding-top: 2px; border-top: 2px solid #fff; box-shadow: 0 -1px #000; }
  .ghost { position: fixed; z-index: 5; transform: translate(-50%, -50%); opacity: .9; pointer-events: none; }

  .smoke-puff {
    position: fixed;
    z-index: 6;
    pointer-events: none;
    animation: smoke-fade 380ms ease-out both;
  }
  .smoke-puff span {
    position: absolute;
    width: var(--size);
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 28%, #f3f4f6 15%, #b2b8c0 72%, #8e97a4);
    box-shadow: inset 0 0 0 1px #585e7033;
    animation: smoke-spread 380ms cubic-bezier(.1, .7, .3, 1) both;
  }
  @keyframes smoke-fade {
    0%, 26% { opacity: .95; }
    100% { opacity: 0; }
  }
  @keyframes smoke-spread {
    from { transform: translate(-50%, -50%) scale(.35); }
    to { transform: translate(-50%, -50%) translate(var(--x), var(--y)) scale(1.1); }
  }
</style>
