<script lang="ts">
  import { onMount, untrack } from 'svelte'
  import { drawTray } from './tray'
  import { arrange, createThrow, jumblePoses, restingPoses, throwDuration, type Impact } from './throw-motion'
  import { dieCaption, faceLabel, physicalDice, type Roll } from './roll'

  let { record, moving, holdStart, heldSeconds, motion, settle, onImpact }: { record: Roll | null; moving: boolean; holdStart: number | null; heldSeconds?: number; motion: boolean; settle: (id: number) => void; onImpact: (strength: number, surface: Impact['surface']) => void } = $props()
  let board: HTMLDivElement, canvas: HTMLCanvasElement
  let context = $state.raw<CanvasRenderingContext2D | null>(null)
  let width = $state(0), height = $state(0)
  let dice = $derived(record ? physicalDice(record) : [])
  let compact = $derived(!context || (dice.length > 0 && arrange(width, height, dice.length).radius < 23))
  let start = 0, lastId = -1, lastRenderedTime = 0
  let flight: { width: number; height: number; sample: ReturnType<typeof createThrow> } | undefined

  onMount(() => {
    function connect() {
      try { context = canvas.getContext('2d') } catch { context = null }
    }
    function measure() {
      width = board.clientWidth
      height = board.clientHeight
    }
    function lost(event: Event) { event.preventDefault(); context = null }
    connect()
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(board)
    canvas.addEventListener('contextlost', lost)
    canvas.addEventListener('contextrestored', connect)
    return () => {
      observer.disconnect()
      canvas.removeEventListener('contextlost', lost)
      canvas.removeEventListener('contextrestored', connect)
    }
  })

  $effect(() => {
    const roll = record, ctx = context, w = width, h = height, pieces = dice, animate = moving
    const gathering = holdStart, durationHeld = heldSeconds, play = motion
    if (!roll || !w || !h) return
    if (compact || !ctx) {
      if (animate) untrack(() => settle(roll.id))
      return
    }
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * pixelRatio)
    canvas.height = Math.round(h * pixelRatio)
    const seed = (roll.timestamp ^ roll.id) >>> 0
    const layout = arrange(w,h,pieces.length)
    if (gathering !== null) {
      let handle = 0
      function jumble(now: number) {
        try {
          ctx!.setTransform(pixelRatio,0,0,pixelRatio,0,0)
          drawTray(ctx!,w,h,layout.radius,pieces,jumblePoses(layout,seed,play ? (now-gathering!)/1000 : 0))
        } catch { context = null; return }
        if (play) handle = requestAnimationFrame(jumble)
      }
      jumble(performance.now())
      return () => cancelAnimationFrame(handle)
    }
    if (roll.id !== lastId) {
      lastId = roll.id
      start = performance.now()
      lastRenderedTime = 0
      flight = undefined
    }
    if (flight?.width !== w || flight.height !== h) {
      flight = animate ? { width: w, height: h, sample: createThrow(layout,seed,durationHeld) } : undefined
      flight?.sample(lastRenderedTime) // Catch up after resize without replaying impacts.
    }
    const sample = flight?.sample
    const staticPoses = sample ? [] : restingPoses(layout,seed)
    let frame = 0
    function paint(now: number) {
      if (!ctx || !roll) return
      const time = animate ? Math.min(throwDuration, now-start) : throwDuration
      try {
        const frame = sample?.(time)
        ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0)
        drawTray(ctx,w,h,layout.radius,pieces,frame?.poses ?? staticPoses)
        lastRenderedTime = time
        if (animate && frame?.impact) onImpact(frame.impact.strength, frame.impact.surface)
      } catch {
        context = null
        settle(roll.id)
        return
      }
      if (time < throwDuration) frame = requestAnimationFrame(paint)
      else if (animate) settle(roll.id)
    }
    untrack(() => paint(performance.now()))
    return () => cancelAnimationFrame(frame)
  })
</script>

<div class="felt" class:compact={record && compact}>
  <div class="board" bind:this={board}>
    <canvas bind:this={canvas} hidden={!record || compact} aria-hidden="true"></canvas>
    {#if !record}
      <div class="empty-tray">
        <svg viewBox="0 0 52 52" width="48" height="48" aria-hidden="true">
          <g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="m26 3 20 11v24L26 49 6 38V14Z M6 14l20 12 20-12 M26 26v23" /></g>
          <g fill="currentColor"><ellipse cx="26" cy="15" rx="2.6" ry="1.6"/><ellipse cx="13" cy="25" rx="1.5" ry="2.3"/><ellipse cx="20" cy="36" rx="1.5" ry="2.3"/><ellipse cx="33" cy="35" rx="1.5" ry="2.3"/><ellipse cx="39" cy="25" rx="1.5" ry="2.3"/></g>
        </svg>
        <strong>Your tray is empty</strong><span>Choose dice, then roll.</span>
      </div>
    {/if}
  </div>
  {#if record && compact}
      <div class="static-faces">
        {#each dice as die}
          <span><b>{holdStart !== null ? '?' : faceLabel(die)}</b><span class="sr-only">{dieCaption(die)}</span></span>
        {/each}
      </div>
  {/if}
</div>
