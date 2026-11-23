<script lang="ts">
  import { onMount, untrack } from 'svelte'
  import { drawTray } from './tray'
  import { arrange, createThrow, restingPoses, throwDuration, type Impact } from './throw-motion'
  import { dieCaption, faceLabel, physicalDice, type Roll } from './roll'

  let { record, moving, settle, onImpact }: { record: Roll | null; moving: boolean; settle: (id: number) => void; onImpact: (strength: number, surface: Impact['surface']) => void } = $props()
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
    if (!roll || !w || !h) return
    if (compact || !ctx) {
      if (animate) untrack(() => settle(roll.id))
      return
    }
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * pixelRatio)
    canvas.height = Math.round(h * pixelRatio)
    if (roll.id !== lastId) {
      lastId = roll.id
      start = performance.now()
      lastRenderedTime = 0
      flight = undefined
    }
    const layout = arrange(w,h,pieces.length)
    if (flight?.width !== w || flight.height !== h) {
      flight = animate ? { width: w, height: h, sample: createThrow(layout,roll.id) } : undefined
      flight?.sample(lastRenderedTime) // Catch up after resize without replaying impacts.
    }
    const sample = flight?.sample
    const captionWidth = Math.min((w-24)/layout.columns-4, layout.radius*2.35)
    const staticPoses = sample ? [] : restingPoses(layout,roll.id)
    let frame = 0
    function paint(now: number) {
      if (!ctx || !roll) return
      const time = animate ? Math.min(throwDuration, now-start) : throwDuration
      try {
        const frame = sample?.(time)
        ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0)
        drawTray(ctx,w,h,layout.radius,pieces,frame?.poses ?? staticPoses,time === throwDuration,captionWidth)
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
          <span><b>{faceLabel(die)}</b><small>{dieCaption(die)}</small></span>
        {/each}
      </div>
  {/if}
</div>
