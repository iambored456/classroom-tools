<script lang="ts">
  import Icon from './Icon.svelte'
  import { studentLabels, type PairingRule, type Student } from './classes'
  import { fitStudentName } from './fitStudentName'
  import { fitNetwork } from './networkLayout'

  type Kind = PairingRule['kind']
  type Point = { x: number; y: number }
  type Drag = {
    from: string
    pointerId: number
    kind: Kind
    button: number
    start: Point
    point?: Point
    target?: string
  }

  let { students, rules, onChange }: {
    students: Student[]
    rules: PairingRule[]
    onChange: (rules: PairingRule[]) => void
  } = $props()

  const titleId = $props.id()
  let dialog: HTMLDialogElement
  let diagram: HTMLDivElement
  let viewport: HTMLDivElement
  let viewportWidth = $state(0)
  let viewportHeight = $state(0)
  let mode = $state<Kind>('together')
  let selected = $state<string>()
  let drag = $state<Drag>()
  let feedback = $state('')
  let labels = $derived(studentLabels(students))
  let layout = $derived(fitNetwork(students.length, viewportWidth, viewportHeight))
  let nodes = $derived(students.map(({ id }, index) => ({ id, ...layout.points[index] })))
  let points = $derived(new Map(nodes.map(node => [node.id, node])))
  let dragEnd = $derived(drag?.target ? points.get(drag.target) ?? drag.point : drag?.point)

  export function open() {
    mode = 'together'
    selected = undefined
    drag = undefined
    feedback = ''
    dialog.showModal()
    requestAnimationFrame(() => {
      if (!dialog.open) return
      viewport.scrollTo(0, 0)
    })
  }

  function pairLabel(first: string, second: string) {
    return `${labels.get(first)} and ${labels.get(second)}`
  }

  function removeRule(rule: PairingRule) {
    onChange(rules.filter(other => other !== rule))
    feedback = `Removed the pairing rule for ${pairLabel(...rule.students)}.`
  }

  function removeWithKeyboard(event: KeyboardEvent, rule: PairingRule) {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (event.repeat) return
    diagram.querySelector<HTMLButtonElement>(`[data-student-id="${CSS.escape(rule.students[0])}"]`)?.focus()
    removeRule(rule)
  }

  function toggleRule(first: string, second: string, kind: Kind) {
    const matches = (rule: PairingRule) => rule.students.includes(first) && rule.students.includes(second)
    const previous = rules.find(matches)
    if (previous?.kind === kind) {
      removeRule(previous)
    } else {
      onChange([...rules.filter(rule => !matches(rule)), { kind, students: [first, second] }])
      feedback = `${pairLabel(first, second)} ${kind === 'together' ? 'must work together' : 'must stay apart'}.`
    }
  }

  function selectNode(id: string) {
    if (selected && selected !== id) {
      toggleRule(selected, id, mode)
      selected = undefined
    } else {
      selected = selected ? undefined : id
      feedback = selected ? `${labels.get(id)} selected. Choose a second student.` : ''
    }
  }

  function currentTarget(event: PointerEvent) {
    const hit = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-student-id]')
    return hit && diagram.contains(hit) ? hit.dataset.studentId : undefined
  }

  function startDrag(event: PointerEvent & { currentTarget: HTMLButtonElement }, id: string) {
    if (drag || !event.isPrimary || (event.button !== 0 && event.button !== 2)) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag = {
      from: id,
      pointerId: event.pointerId,
      kind: event.pointerType === 'mouse' ? (event.button === 2 ? 'apart' : 'together') : mode,
      button: event.button,
      start: { x: event.clientX, y: event.clientY },
    }
  }

  function moved(event: PointerEvent, start: Point): boolean {
    return Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 5
  }

  function moveDrag(event: PointerEvent) {
    if (!drag || drag.pointerId !== event.pointerId || (!drag.point && !moved(event, drag.start))) return
    const bounds = diagram.getBoundingClientRect()
    drag.point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    drag.target = currentTarget(event)
  }

  function endDrag(event: PointerEvent) {
    if (!drag || drag.pointerId !== event.pointerId) return
    const { from, point, start, kind, button } = drag
    drag = undefined
    const to = currentTarget(event)
    if (to && to !== from) {
      selected = undefined
      toggleRule(from, to, kind)
    } else if (!point && !moved(event, start) && button === 0 && to === from) {
      selectNode(from)
    }
  }

  function cancelDrag(event: PointerEvent) {
    if (drag?.pointerId === event.pointerId) drag = undefined
  }

  function describeRules(id: string): string {
    return rules.filter(rule => rule.students.includes(id)).map(rule => {
      const other = rule.students.find(student => student !== id)!
      return `${rule.kind === 'together' ? 'Must work with' : 'Must stay apart from'} ${labels.get(other)}.`
    }).join(' ')
  }
</script>

<dialog class="network" bind:this={dialog} aria-labelledby={titleId} onclose={() => { drag = undefined }}>
  <div class="layout">
    <header class="dialog-heading">
      <h2 id={titleId}>Pairing Network Chart</h2>
      <button class="icon-button" type="button" aria-label="Close pairing network chart" onclick={() => dialog.close()}>
        <Icon name="close" />
      </button>
    </header>
    <div class="toolbar">
      <div class="modes" role="group" aria-label="Rule for selecting two names">
        <button class="button relation together" type="button" aria-pressed={mode === 'together'} onclick={() => { mode = 'together' }}>
          <span class="swatch" aria-hidden="true"></span> Pair together
        </button>
        <button class="button relation apart" type="button" aria-pressed={mode === 'apart'} onclick={() => { mode = 'apart' }}>
          <span class="swatch" aria-hidden="true"></span> Keep apart
        </button>
      </div>
      <p class="field-hint">Left-drag to pair or right-drag to keep apart. You can also choose a rule and select two names. Click a line to remove it.</p>
    </div>
    <div class="viewport" bind:this={viewport} bind:clientWidth={viewportWidth} bind:clientHeight={viewportHeight}>
      <div class="diagram" bind:this={diagram} style:width={`${layout.width}px`} style:height={`${layout.height}px`}
        style:--node-diameter={`${layout.diameter}px`}>
        <svg viewBox={`0 0 ${layout.width} ${layout.height}`} role="group" aria-label="Pairing links">
          {#if students.length > 2}
            <ellipse class="guide" cx={layout.width / 2} cy={layout.height / 2} rx={layout.rx} ry={layout.ry} aria-hidden="true" />
          {/if}
          {#each rules as rule (rule.students.join('|'))}
            {@const from = points.get(rule.students[0])}
            {@const to = points.get(rule.students[1])}
            {#if from && to}
              <g class="link" role="button" tabindex="0"
                aria-label={`Remove ${rule.kind === 'together' ? 'must work together' : 'must stay apart'} rule for ${pairLabel(...rule.students)}`}
                onclick={() => removeRule(rule)} onkeydown={event => removeWithKeyboard(event, rule)}>
                <line class={`edge ${rule.kind}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} aria-hidden="true" />
                <line class="edge-hit" x1={from.x} y1={from.y} x2={to.x} y2={to.y} aria-hidden="true" />
              </g>
            {/if}
          {/each}
          {#if drag && dragEnd}
            {@const from = points.get(drag.from)!}
            <line class={`edge preview ${drag.kind}`} x1={from.x} y1={from.y} x2={dragEnd.x} y2={dragEnd.y} aria-hidden="true" />
          {/if}
        </svg>
        {#each nodes as node (node.id)}
          {@const description = describeRules(node.id)}
          {@const descriptionId = `${titleId}-${node.id}`}
          {@const name = labels.get(node.id)}
          <div class="anchor" style:left={`${node.x}px`} style:top={`${node.y}px`}>
            <button type="button" class="node" class:active={selected === node.id || drag?.from === node.id || drag?.target === node.id}
              data-student-id={node.id} aria-pressed={selected === node.id} aria-describedby={description ? descriptionId : undefined}
              title={name}
              onpointerdown={event => startDrag(event, node.id)} onpointermove={moveDrag} onpointerup={endDrag}
              onpointercancel={cancelDrag} onlostpointercapture={cancelDrag}
              oncontextmenu={event => event.preventDefault()}
              onclick={event => { if (event.detail === 0) selectNode(node.id) }}>
              <span class="node-label" use:fitStudentName={name}>{name}</span>
            </button>
            {#if description}<span id={descriptionId} hidden>{description}</span>{/if}
          </div>
        {/each}
      </div>
    </div>
    <p class="feedback field-hint" role="status">{feedback}</p>
  </div>
</dialog>

<style>
  .network {
    --together: #52d498;
    --apart: #ff8193;
    width: 100dvw;
    height: 100dvh;
    max-width: none;
    max-height: none;
    margin: 0;
    border: 0;
    border-radius: 0;
    background: var(--canvas);
  }

  :global([data-theme="light"]) .network { --together: #187d51; --apart: #bd3150; }
  .layout { height: 100%; display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto; }
  .dialog-heading { position: static; }
  .toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: .65rem 1rem;
    padding: .65rem 1.25rem;
    border-bottom: 1px solid var(--line);
    background: var(--paper);
  }

  .modes { display: flex; flex-wrap: wrap; gap: .45rem; }
  .relation { border-color: var(--line); color: var(--ink); background: var(--canvas); }
  .relation[aria-pressed="true"] { border-color: var(--edge); background: var(--card-bg); }
  .together { --edge: var(--together); }
  .apart { --edge: var(--apart); }
  .swatch { width: 1.15rem; border-top: 3px solid var(--edge); }
  .apart .swatch { border-top-style: dashed; }
  .viewport { display: flex; overflow: auto; overscroll-behavior: contain; }
  .diagram { flex: none; position: relative; margin: auto; }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .guide { fill: none; stroke: var(--line); stroke-width: 1.5; }
  .edge { stroke: var(--edge); stroke-width: 3; stroke-linecap: round; }
  .edge.apart { stroke-dasharray: 7 5; }
  .edge.preview { opacity: .75; }
  .edge-hit { stroke: transparent; stroke-width: 14; pointer-events: stroke; cursor: pointer; }
  .link:focus-visible { outline: none; }
  .link:hover .edge, .link:focus-visible .edge { stroke-width: 5; filter: drop-shadow(0 0 3px var(--edge)); }
  .anchor { position: absolute; }
  .node {
    position: absolute;
    left: 0;
    top: 0;
    transform: translate(-50%, -50%);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    place-items: center;
    width: var(--node-diameter);
    height: var(--node-diameter);
    padding: calc(var(--node-diameter) * .14);
    border: 1px solid var(--input-line);
    border-radius: 50%;
    background: var(--card-bg);
    color: var(--ink);
    cursor: crosshair;
    user-select: none;
    touch-action: none;
  }

  .node-label { width: 100%; font-size: .875rem; font-weight: 650; line-height: 1.08; text-wrap: balance; }
  .node:hover, .node.active { border-color: var(--focus); background: var(--hover); }
  .feedback { min-height: 2rem; padding: .4rem 1.25rem; }
</style>
