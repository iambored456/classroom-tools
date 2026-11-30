<script lang="ts">
  import { untrack } from 'svelte'
  import NumberLine from './NumberLine.svelte'
  import OpenMiddle59 from './OpenMiddle59.svelte'
  import { decimalPlaces, display, formatTick, locate, targets, type LabelStyle } from './scale'

  let { playing, openMiddle, practice }: { playing: boolean; openMiddle: boolean; practice: boolean } = $props()
  let line = $state<ReturnType<typeof NumberLine>>()
  const markerLimit = 3
  let markers = $state<number[]>([])
  let labelStyle = $state<LabelStyle>('decimal')
  let choosing = $state(false)
  let previousMode = false
  let round = $state(0)
  let solved = $state(false)
  let finished = $state(false)
  let guess = $state<number | null>(null)
  let feedback = $state('')
  let countMoves = $state(false)
  let moves = $state(0)
  let totalMoves = $state(0)
  let viewKey = $state(0)
  const target = $derived(targets[round])
  const colour = { name: 'Jade', hex: '#39a58b' }

  $effect.pre(() => {
    if (playing === previousMode) return
    previousMode = playing
    untrack(() => {
      round = 0
      totalMoves = 0
      finished = false
      startRound()
    })
  })

  function startRound() {
    choosing = false
    solved = false
    guess = null
    feedback = ''
    moves = 0
    viewKey++
  }

  function nextRound() {
    if (round + 1 === targets.length) {
      finished = true
      return
    }
    round++
    startRound()
  }

  function replay() {
    round = 0
    totalMoves = 0
    finished = false
    startRound()
  }

  function choose() {
    choosing = !choosing
    feedback = ''
    if (choosing) line?.focusLine()
  }

  function pick(value: number, unitsPerPixel: number) {
    choosing = false
    if (!playing) {
      if (markers.length < markerLimit) markers.push(value)
      return
    }
    const answer = locate(value, target.unit, unitsPerPixel)
    if (answer === null) {
      feedback = 'Zoom in further so you can distinguish values ' + display(target.unit) + ' apart.'
      return
    }
    guess = answer
    if (answer === target.value) {
      solved = true
      totalMoves += moves
      feedback = 'Correct. You found ' + target.label + '.'
    } else {
      const picked = formatTick(answer, decimalPlaces(target.unit), 'decimal')
      feedback = 'You chose ' + picked + '. Look farther ' + (answer < target.value ? 'right.' : 'left.')
    }
  }
</script>

<main class="studio">
  <div class="standalone-line">
    {#if openMiddle}
      {#key practice}<OpenMiddle59 {practice} />{/key}
    {:else}
    {#if playing}
      <section class="panel challenge-card" aria-label="Find the Number challenge">
        {#if finished}
          <h2>You found all {targets.length} numbers</h2>
          {#if countMoves}<p>{totalMoves} {totalMoves === 1 ? 'move' : 'moves'} across all rounds.</p>{/if}
          <button class="primary" onclick={replay}>Play again</button>
        {:else}
          <div class="target-row">
            <div>
              <span class="kicker">Target {round + 1} of {targets.length}</span>
              <h2>Find <span class="target">{target.label}</span></h2>
            </div>
            <label><input type="checkbox" bind:checked={countMoves}/> Show moves</label>
          </div>
          {#if countMoves}<p class="moves">Moves <strong>{moves}</strong></p>{/if}
          <p>Pan and zoom to the target, then select its position.</p>
          <div class="challenge-actions">
            {#if solved}
              <button class="primary" onclick={nextRound}>{round + 1 === targets.length ? 'See results' : 'Next target'}</button>
            {:else}
              <button class="primary" aria-pressed={choosing} onclick={choose}>{choosing ? 'Cancel selection' : 'Select a position'}</button>
            {/if}
          </div>
          <p class="result" role="status">{feedback || (choosing ? 'Click a point, or press Enter to select the centre guide.' : '')}</p>
        {/if}
      </section>
    {/if}

    {#if !playing || !finished}
      <div class="panel line-panel">
        {#key viewKey}
          <NumberLine bind:this={line} value={playing ? guess : markers[0] ?? null}
            additionalValues={playing ? [] : markers.slice(1)} {colour} {labelStyle}
            markerLabel={playing ? 'Selected answer' : 'Value marker'} markerEditable={!playing}
            onchange={(value, index) => { markers[index] = value }}
            onpick={choosing ? pick : undefined}
            onmove={() => { if (playing && !solved) moves++ }}>
            {#snippet tools()}
              <div class="line-tools">
                <select aria-label="Number format" bind:value={labelStyle}>
                  <option value="decimal">Decimals</option>
                  <option value="fraction">Fractions</option>
                </select>
                {#if !playing}
                  <button class="quiet" aria-pressed={choosing} disabled={markers.length >= markerLimit} onclick={choose}>{choosing ? 'Cancel placement' : markers.length ? 'Place Another Marker' : 'Place Marker'}</button>
                  {#if markers.length}<button class="quiet" onclick={() => { markers = []; choosing = false }}>Clear Markers</button>{/if}
                {/if}
              </div>
            {/snippet}
          </NumberLine>
        {/key}
      </div>
      <div class="controls-hints">
        <p class="controls-hint">{!playing && choosing ? 'Click a point, or press Enter to place a marker at the centre guide.' : 'Click or hold to zoom. Shift reverses zoom. Drag to pan, or focus the line and use the arrow keys.'}</p>
        <p class="controls-hint touch-hint">Pinch to zoom out or spread two fingers to zoom in.</p>
      </div>
    {/if}
    {/if}
  </div>
</main>

<style>
  .standalone-line { padding-block-end:clamp(.6rem,3vw,2rem); padding-inline:.25rem; display:grid; gap:.8rem; }
  .target-row,.line-tools {
    display:flex; gap:.45rem .7rem; align-items:center; flex-wrap:wrap;
  }
  .target-row { justify-content:space-between; }
  .standalone-line .line-panel { container-type:inline-size; padding-inline:.35rem; }
  .target-row label { display:flex; gap:.35rem; align-items:center; }
  input[type=checkbox] { accent-color:var(--brand); inline-size:1.15em; block-size:1.15em; }
  .target { color:var(--brand); font-size:1.4em; }
  .challenge-card { display:grid; justify-items:start; gap:.5rem; }
  .target-row { width:100%; }
  .moves,.controls-hint { font-size:.88rem; color:var(--sub); }
  .controls-hint { margin:0; }
  .controls-hints { display:grid; gap:.35rem; }
  .touch-hint { display:none; }
  @media (any-pointer:coarse) {
    .touch-hint { display:block; }
  }
  .result:empty { display:none; }
  .result { font-weight:700; }
</style>
