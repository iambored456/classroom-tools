<script lang="ts">
  import '../../../packages/open-middle-core/src/palette.css'
  import { exitDoorPath } from '../../../packages/navigation-icons/index'
  import { onMount, type Snippet } from 'svelte'
  import { qrShare } from '@classroom-tools/qr-share'
  import TransformationsVisualization from './TransformationsVisualization.svelte'
  import SubstitutionVisualization from './SubstitutionVisualization.svelte'
  import ZerosCannonball from './ZerosCannonball.svelte'
  import { defaultExample, factorQuadratic } from './zeros-cannonball'

  import Studio, { studioModes } from './fraction-studio/Studio.svelte'
  import StudioIcon from './fraction-studio/Icon.svelte'
  import FractionTiles from './fraction-tiles/FractionTiles.svelte'
  import DiceRoller from './dice-roller/DiceRoller.svelte'
  import DieIcon from './dice-roller/DieIcon.svelte'
  import ExploreNumberLine from './number-line/ExploreNumberLine.svelte'
  let studioMode = $state(0)
  let studioMenuOpen = $state(false)
  let studioMenuTrigger = $state<HTMLElement>()
  let studioSettings = $state<HTMLDialogElement>()
  let simplifyFractions = $state(false)
  const simplifyFractionsKey = 'numeracy-tools.fraction-studio.simplify-fractions'

  const diceRoute = 'dice-roller'
  let diceOpen = $state(window.location.hash === '#' + diceRoute)
  const numberLineRoute = 'number-line'
  const numberLineModes = [
    { name: 'Explore', icon: undefined, route: numberLineRoute },
    { name: 'Find the Number', icon: undefined, route: numberLineRoute },
    { name: 'Open Middle #59', icon: undefined, route: 'number-line-open-middle-59' },
    { name: '#59 Practice', icon: undefined, route: 'number-line-59-practice' },
  ]
  const numberLineModeFromHash = () => numberLineModes.findIndex(mode => window.location.hash === '#' + mode.route)
  let numberLineMode = $state(Math.max(0, numberLineModeFromHash()))
  let numberLineOpen = $state(numberLineModeFromHash() >= 0)
  const openMiddleSelected = $derived(numberLineOpen && numberLineMode >= 2)
  const studioRoute = 'fraction-studio'
  let studioOpen = $state(window.location.hash === '#' + studioRoute)
  const fractionTilesRoute = 'fraction-tiles'
  let fractionTilesOpen = $state(window.location.hash === '#' + fractionTilesRoute)
  const diagnosticRoute = 'cycle-4-diagnostic'
  const diagnosticTitle = 'Cycle 4 Math Diagnostic'
  let substitutionOpen = $state(window.location.hash === '#substitution-visualization')
  let transformationsOpen = $state(window.location.hash === '#transformations-visualization')
  let zerosOpen = $state(window.location.hash === '#zeros-cannonball')
  let diagnosticOpen = $state(window.location.hash === `#${diagnosticRoute}`)
  let diagnosticComponent: Promise<typeof import('./diagnostic/Diagnostic.svelte')> | undefined = $state()
  const toolOpen = $derived(diceOpen || numberLineOpen || studioOpen || fractionTilesOpen || substitutionOpen || transformationsOpen || zerosOpen || diagnosticOpen)
  const toolTitle = $derived(diceOpen ? 'Dice Roller' : numberLineOpen ? 'Number Line' : studioOpen ? 'Fraction Studio' : fractionTilesOpen ? 'Fraction Tiles' : transformationsOpen ? 'Transformations Visualization' : substitutionOpen ? 'Substitution Visualization' : zerosOpen ? 'Zeros Cannonball' : diagnosticOpen ? diagnosticTitle : '')
  const modes = $derived(studioOpen ? studioModes : numberLineModes)
  const modeIndex = $derived(studioOpen ? studioMode : numberLineMode)
  const activeMode = $derived(modes[modeIndex])
  let settingsOpen = $state(false)
  let substitution: { openSettings: () => void } | undefined = $state()
  let transformations: { openSettings: () => void } | undefined = $state()
  let zeros: { openSettings: () => void } | undefined = $state()
  let zerosLesson = $state(factorQuadratic(defaultExample))
  function syncRoute() {
    settingsOpen = false
    diceOpen = window.location.hash === '#' + diceRoute
    const routeMode = numberLineModeFromHash()
    numberLineOpen = routeMode >= 0
    if (routeMode !== 0 || numberLineMode !== 1) numberLineMode = Math.max(0, routeMode)
    studioOpen = window.location.hash === '#' + studioRoute
    fractionTilesOpen = window.location.hash === '#' + fractionTilesRoute
    studioMenuOpen = false
    if (!studioOpen) studioMode = 0
    transformationsOpen = window.location.hash === '#transformations-visualization'
    substitutionOpen = window.location.hash === '#substitution-visualization'
    zerosOpen = window.location.hash === '#zeros-cannonball'
    if (!zerosOpen) zerosLesson = factorQuadratic(defaultExample)
    diagnosticOpen = window.location.hash === `#${diagnosticRoute}`
    if (diagnosticOpen) diagnosticComponent ??= import('./diagnostic/Diagnostic.svelte')
    document.title = toolTitle ? `${toolTitle} · Numeracy Tools` : 'Numeracy Tools'
  }

  const themeKey = 'numeracy-tools.dark-mode'
  let darkMode = $state(true)
  const hubUrl = import.meta.env.DEV
    ? `${window.location.protocol}//${window.location.hostname}:5173/`
    : new URL('../', new URL(import.meta.env.BASE_URL, window.location.origin)).pathname
  const featuredTools = [
    { id: 'numberle', name: 'Numberle', topic: 'Math', image: 'Numberle-preview.svg', color: '#d5eadc' },
    { id: 'open-middle', name: 'Open Middle Math', topic: 'Math', image: 'OpenMiddle-preview.svg', color: '#e5dcf2' },
  ]
  const tools = [
    { id: diceRoute, name: 'Dice Roller', topic: 'Probability', image: '', color: '#cce3d5' },
    { id: numberLineRoute, name: 'Number Line', topic: 'Math', image: '', color: '#dcf0e6' },
    { id: studioRoute, name: 'Fraction Studio', topic: 'Workplace numeracy', image: '', color: '#d8e9d9' },
    { id: fractionTilesRoute, name: 'Fraction Tiles', topic: 'Fractions', image: '', color: '#d5ece7' },
    { id: 'transformations-visualization', name: 'Transformations Visualization', topic: 'Functions', image: '', color: '#dceaf1' },
    { id: 'substitution-visualization', name: 'Substitution Visualization', topic: 'Algebra', image: '', color: '#e5dcf2' },
    { id: 'zeros-cannonball', name: 'Zeros Cannonball', topic: 'Quadratics', image: '', color: '#f0e3cb' },
    { id: diagnosticRoute, name: diagnosticTitle, topic: 'Grade 10 Academic Mathematics', image: '', color: '#d5eadc' },
    { id: 'coordinates', name: 'Coordinates', topic: 'Coordinate geometry', image: 'Coordinates-screenshot.png', color: '#d7ebf0' },
    { id: 'simple-compound-interest', name: 'Simple & Compound Interest', topic: 'Financial literacy', image: 'SimpleCompoundInterest-screenshot.png', color: '#f0e1d1' },
    { id: 'tax-brackets-marble-visual', name: 'Tax Brackets', topic: 'Financial literacy', image: 'TaxBracketsMarbleVisual-screenshot.png', color: '#d6e9e2' },
  ]

  onMount(() => {
    syncRoute()
    try { simplifyFractions = localStorage.getItem(simplifyFractionsKey) === 'true' } catch { /* Use the default. */ }
    try { darkMode = localStorage.getItem(themeKey) !== 'false' } catch { /* Use the default theme. */ }
  })

  function setSimplifyFractions(enabled: boolean) {
    simplifyFractions = enabled
    try { localStorage.setItem(simplifyFractionsKey, String(enabled)) } catch { /* The setting still works for this visit. */ }
  }

  function toggleTheme() {
    darkMode = !darkMode
    try { localStorage.setItem(themeKey, String(darkMode)) } catch { /* The theme still works for this visit. */ }
  }

  function fitCards(grid: HTMLElement) {
    function update() {
      const style = getComputedStyle(grid)
      const bounds = grid.getBoundingClientRect()
      const width = bounds.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      const height = bounds.height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
      const gap = parseFloat(style.columnGap)
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const maxColumns = Math.min(tools.length, Math.max(1, Math.floor((width + gap) / (8.5 * rem + gap))))
      let columns = maxColumns
      let bestSize = 0

      for (let candidate = 1; candidate <= maxColumns; candidate++) {
        const rows = Math.ceil(featuredTools.length / candidate) + Math.ceil(tools.length / candidate)
        const cardWidth = (width - (candidate - 1) * gap) / candidate
        // The divider adds a 1px track and one extra gap.
        const cardHeight = (height - 1 - rows * gap) / rows
        if (cardHeight < 8 * rem) continue

        // Prefer the layout with the most room for previews and labels.
        const size = Math.min(cardWidth / 1.4, cardHeight)
        if (size > bestSize) {
          columns = candidate
          bestSize = size
        }
      }

      grid.style.setProperty('--columns', String(columns))
      grid.style.setProperty('--featured-rows', String(Math.ceil(featuredTools.length / columns)))
    }

    update()
    const resize = new ResizeObserver(update)
    resize.observe(grid)
    return {
      destroy() {
        resize.disconnect()
      },
    }
  }

</script>

<svelte:window onhashchange={syncRoute}
  onpointerdown={event => {
    if (studioMenuOpen && event.target instanceof Element && !event.target.closest('.studio-mode')) studioMenuOpen = false
  }}
  onkeydown={event => {
    if (event.key !== 'Escape' || !studioMenuOpen) return
    event.preventDefault()
    studioMenuOpen = false
    studioMenuTrigger?.focus()
  }} />

<div class="app" class:landing={!toolOpen} class:dark-mode={darkMode} class:open-middle-theme={openMiddleSelected}>
  {#snippet appHeader(controls?: Snippet)}
    <header class="sets-header" class:studio-header={studioOpen || numberLineOpen} class:tiles-header={fractionTilesOpen} class:transformations-header={transformationsOpen} class:zeros-header={zerosOpen}>
      <a class="icon-button" href={toolOpen ? "#" : hubUrl} aria-label={toolOpen ? "Return to Numeracy Tools" : "Return to Classroom Tools"} title={toolOpen ? "Return to Numeracy Tools" : "Classroom Tools home"}>
        <svg viewBox={toolOpen ? "0 0 24 24" : "1.5 1.5 21 21"} aria-hidden="true"><path d={toolOpen ? exitDoorPath : "m3.5 11 8.5-7 8.5 7M6 9.5V20h12V9.5M9.5 20v-6h5v6"} /></svg>
      </a>
      {#if studioOpen || numberLineOpen}
        <details class="studio-mode" bind:open={studioMenuOpen}
          onfocusout={event => {
            if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) studioMenuOpen = false
          }}>
          <summary bind:this={studioMenuTrigger} aria-label={toolTitle + ' mode: ' + activeMode.name}>
            {#if activeMode.icon}<StudioIcon name={activeMode.icon} />{/if}
            {activeMode.name}
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
          </summary>
          <div class="studio-mode-options">
            {#each modes as item, i}
              <button type="button" aria-pressed={modeIndex === i} onclick={() => {
                if (studioOpen) studioMode = i
                else {
                  const route = numberLineModes[i].route
                  history.replaceState(history.state, '', '#' + route)
                  numberLineMode = i
                }
                studioMenuOpen = false
                studioMenuTrigger?.focus()
              }}>
                {#if item.icon}<StudioIcon name={item.icon} />{/if}{item.name}
              </button>
            {/each}
          </div>
        </details>
      {/if}
      {#if zerosOpen}
        <button class="equation-button" onclick={() => zeros?.openSettings()} aria-label="Change equation" aria-haspopup="dialog" aria-expanded={settingsOpen}>
          y = {zerosLesson.standard}<span aria-hidden="true">✎</span>
        </button>
      {/if}
      {@render controls?.()}
      <div class="header-actions">
      {#if studioOpen || transformationsOpen || substitutionOpen || zerosOpen}
        <button class="icon-button" onclick={() => studioOpen ? studioSettings?.showModal() : (transformationsOpen ? transformations : zerosOpen ? zeros : substitution)?.openSettings()} aria-label={studioOpen ? 'Fraction Studio settings' : transformationsOpen ? 'Transformation settings' : 'Equation settings'} aria-haspopup="dialog" aria-expanded={studioOpen ? undefined : settingsOpen} title="Settings">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 3-.7 2.4-2 .9-2.3-.6-2 3.5 1.6 1.8v2l-1.6 1.8 2 3.5 2.3-.6 2 .9.7 2.4h5l.7-2.4 2-.9 2.3.6 2-3.5-1.6-1.8v-2l1.6-1.8-2-3.5-2.3.6-2-.9-.7-2.4Z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      {/if}
      <button class="icon-button" type="button" title="Show QR code" use:qrShare={{
        app: 'numeracy-tools',
        title: toolTitle || 'Numeracy Tools',
        hash: diceOpen ? diceRoute : numberLineOpen ? numberLineModes[numberLineMode].route : studioOpen ? studioRoute : fractionTilesOpen ? fractionTilesRoute : transformationsOpen ? 'transformations-visualization' : substitutionOpen ? 'substitution-visualization' : zerosOpen ? 'zeros-cannonball' : diagnosticOpen ? diagnosticRoute : '',
      }}></button>
      {#if !studioOpen}
      <button class="icon-button" onclick={toggleTheme} aria-label={darkMode ? 'Use light mode' : 'Use dark mode'} title={darkMode ? 'Use light mode' : 'Use dark mode'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>
      </button>
      {/if}
      </div>
    </header>
  {/snippet}
  {#if !fractionTilesOpen}{@render appHeader()}{/if}

  {#if studioOpen}
    <dialog class="studio-settings" bind:this={studioSettings} aria-labelledby="studio-settings-title">
      <form method="dialog">
        <h2 id="studio-settings-title">Fraction Studio settings</h2>
        <label>Dark Mode <input type="checkbox" role="switch" checked={darkMode} onchange={toggleTheme} /></label>
        <label>Simplify fractions <input type="checkbox" role="switch" checked={simplifyFractions} onchange={event => setSimplifyFractions(event.currentTarget.checked)} /></label>
        <button>Close</button>
      </form>
    </dialog>
    <Studio mode={studioMode} {simplifyFractions} />
  {:else if fractionTilesOpen}
    <FractionTiles header={appHeader} />
  {:else if diceOpen}
    <DiceRoller />
  {:else if numberLineOpen}
    <ExploreNumberLine playing={numberLineMode === 1} openMiddle={openMiddleSelected} practice={numberLineMode === 3} />
  {:else if transformationsOpen}
    <TransformationsVisualization bind:this={transformations} bind:settingsOpen />
  {:else if substitutionOpen}
    <SubstitutionVisualization bind:this={substitution} bind:settingsOpen />
  {:else if zerosOpen}
    <ZerosCannonball bind:this={zeros} bind:settingsOpen bind:lesson={zerosLesson} />
  {:else if diagnosticOpen}
    {#if diagnosticComponent}
      {#await diagnosticComponent}
        <p class="diagnostic-loading" role="status">Loading the diagnostic…</p>
      {:then { default: Diagnostic }}
        <Diagnostic />
      {:catch}
        <p class="diagnostic-loading" role="alert">The diagnostic could not load. Refresh the page to try again.</p>
      {/await}
    {/if}
  {:else}
  <main class="sets-main">
    <h1>Numeracy Tools</h1>
    <div class="set-grid" use:fitCards>
      {#each [...featuredTools, ...tools] as tool, index (tool.id)}
        {#if index === featuredTools.length}
          <hr class="set-divider" />
        {/if}
        <a class="set-card" href={tool.image ? `${hubUrl}${tool.id}/` : `#${tool.id}`} aria-label={`Open ${tool.name}`}>
          <span class="set-preview" style={`--preview-background: ${tool.color}`}>
            {#if tool.id === diceRoute}
              <div class="text-preview dice-preview" aria-hidden="true">
                <DieIcon sides={4} numbered /><DieIcon sides={6} numbered /><DieIcon sides={20} numbered />
              </div>
            {:else if tool.id === numberLineRoute}
              <div class="text-preview line-preview" aria-hidden="true">
                <div>{#each ['−5','0','5','10'] as label}<span>{label}</span>{/each}</div>
              </div>
            {:else if tool.id === studioRoute}
              <div class="text-preview studio-preview" aria-hidden="true">
                <i></i><span>¾ = 75%</span>
              </div>
            {:else if tool.id === fractionTilesRoute}
              <div class="text-preview fraction-tiles-preview" aria-hidden="true">
                <div><span>½</span></div>
                <div><span>¼</span><span>¼</span></div>
              </div>
            {:else if tool.id === 'transformations-visualization'}
              <svg class="card-art" viewBox="0 0 600 400" aria-hidden="true">
                <rect width="600" height="400" fill="#faf7ff" />
                <path d="M60 290H550M260 55V360" stroke="#afa6bd" stroke-width="2" />
                <path d="M110 65Q260 515 410 65" fill="none" stroke="#bdb1ce" stroke-width="4" stroke-dasharray="10 8" />
                <path d="M240 65Q360 375 480 65" fill="none" stroke="#7050b0" stroke-width="6" />
                <text x="300" y="370" text-anchor="middle" font-size="30" fill="#7050b0">y = a(x − h)² + k</text>
              </svg>
            {:else if tool.id === 'substitution-visualization'}
              <svg class="card-art" viewBox="0 0 600 400" aria-hidden="true">
                <rect width="600" height="400" fill="#faf7ff" />
                <text x="300" y="85" text-anchor="middle" font-size="39" font-weight="700" fill="#7050b0">y = −2x + 7</text>
                <path d="M365 115Q425 180 332 212" stroke="#a48ac7" stroke-width="5" stroke-dasharray="9 7" fill="none" />
                <text x="100" y="260" font-size="42" font-weight="700" fill="#252033">4x +</text>
                <text x="410" y="260" font-size="42" font-weight="700" fill="#252033">= 5</text>
                <rect x="250" y="209" width="120" height="75" rx="9" fill="#b5783e" stroke="#704323" stroke-width="4" />
                <path d="M250 215V200Q250 167 310 167Q370 167 370 200V215Z" fill="#dfaa66" stroke="#704323" stroke-width="4" />
                <path d="M269 183V282M351 183V282" stroke="#efce84" stroke-width="10" />
                <rect x="294" y="229" width="32" height="35" rx="4" fill="#ffe7a7" />
                <text x="310" y="255" text-anchor="middle" font-size="30" font-weight="700" fill="#553219">y</text>
                <text x="300" y="350" text-anchor="middle" font-size="23" fill="#766889">Same value. A different form.</text>
              </svg>
            {:else if tool.id === 'zeros-cannonball'}
              <svg class="card-art" viewBox="0 0 600 400" aria-hidden="true">
                <rect width="600" height="400" fill="#fffaf0" />
                <path d="M45 290H555M260 55V340" stroke="#bdb3a0" stroke-width="2" />
                <path d="M130 290Q300-100 470 290" fill="none" stroke="#7050b0" stroke-width="6" />
                <g transform="translate(130 290) rotate(-48)"><rect x="-85" y="-20" width="85" height="40" rx="12" fill="#586579" stroke="#273346" stroke-width="4" /><rect x="-14" y="-24" width="15" height="48" rx="4" fill="#8998ab" /></g>
                <circle cx="95" cy="305" r="24" fill="#e4b57b" stroke="#754929" stroke-width="6" />
                <circle cx="95" cy="305" r="7" fill="#754929" />
                <circle cx="345" cy="109" r="13" fill="#273346" />
                <circle cx="470" cy="290" r="8" fill="#7050b0" />
                <text x="130" y="360" text-anchor="middle" font-size="28" fill="#7050b0">(−2, 0)</text>
                <text x="470" y="360" text-anchor="middle" font-size="28" fill="#7050b0">(4, 0)</text>
                <text x="300" y="45" text-anchor="middle" font-size="29" fill="#7050b0">y = −(x + 2)(x − 4)</text>
              </svg>
            {:else if tool.id === diagnosticRoute}
              <div class="text-preview diagnostic-preview" aria-hidden="true">
                <span>x² − 5x + 6 = 0</span>
                <span>(x − 2)(x − 3) = 0</span>
              </div>
            {:else}
            <img src={`${hubUrl}images/${tool.image}`} alt="" width="1200" height="800" />
            {/if}
          </span>
          <span class="set-copy">
            <span class="set-count">{tool.topic}</span>
            <span class="set-title">{tool.name} <span aria-hidden="true">↗</span></span>
          </span>
        </a>
      {/each}
    </div>
  </main>
  {/if}
</div>

<style>
  .app.open-middle-theme {
    --canvas:var(--open-middle-desk);
    --paper:var(--open-middle-paper);
    --soft:var(--open-middle-paper-soft);
    --ink:var(--open-middle-ink);
    --muted:var(--open-middle-muted-ink);
    --line:var(--open-middle-paper-edge);
  }
  .app.open-middle-theme.dark-mode {
    --open-middle-desk:#292018;
    --open-middle-paper:#392d23;
    --open-middle-paper-soft:#49392c;
    --open-middle-ink:#fff0dc;
    --open-middle-muted-ink:#dbc2a6;
    --open-middle-paper-edge:#80654f;
    --open-middle-accent:#e2b789;
    --open-middle-focus:#efc99d;
  }
  .app.open-middle-theme:has(:global(.studio)) { --studio-shell:var(--canvas); }
  .open-middle-theme :global(.studio) {
    --sheet:var(--canvas);
    --surface:var(--paper);
    --ground:var(--soft);
    --text:var(--ink);
    --sub:var(--muted);
    --border:var(--line);
    --brand:var(--open-middle-accent);
    --brand-text:var(--paper);
  }
  .open-middle-theme .studio-mode summary:focus-visible,
  .open-middle-theme :global(.icon-button:focus-visible),
  .open-middle-theme :global(.studio button:focus-visible) {
    outline-color:var(--open-middle-focus);
  }
  .dice-preview { display:flex; align-items:center; justify-content:center; background:#205447; }
  .dice-preview :global(svg) { width:26%; max-height:75%; }
  .dice-preview :global(svg:nth-child(2)) { width:38%; }
  .line-preview { background:#f9faf0; color:#153f31; font-size:clamp(.8rem, min(9cqw, 14cqh), 2.4rem); }
  .line-preview div { width:86%; display:flex; justify-content:space-between; border-top:2px solid #153f31; }
  .line-preview span { position:relative; padding-top:.3em; }
  .line-preview span::before { content:''; width:2px; height:.28em; background:#153f31; position:absolute; left:50%; top:0; }
  .studio-preview { display: flex; align-items: center; justify-content: center; gap: .45em; background: #f9faf0; color: #153f31; font-size: clamp(1rem, min(13cqw, 21cqh), 3rem); }
  .studio-preview i { width: 1.75em; height: 1.75em; border-radius: 50%; background: conic-gradient(#39a58b 75%, #e3dcc7 0); }
  .fraction-tiles-preview { align-content:center; gap:.2em; background:#f4fbf8; color:white; font-size:clamp(.85rem, min(9cqw, 15cqh), 2.35rem); }
  .fraction-tiles-preview div { display:flex; width:80%; height:1.35em; border-radius:.18em; background:#e0ebe7; }
  .fraction-tiles-preview span { display:grid; place-items:center; width:25%; border-radius:.18em; background:#d6a624; -webkit-text-stroke:1.4px black; paint-order:stroke fill; }
  .fraction-tiles-preview div:first-child span { width:50%; background:#dc5a52; }
  .fraction-tiles-preview span + span { box-shadow:inset 1px 0 #0005; }
  .studio-header, .tiles-header { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:.5rem; }
  :is(.studio-header, .tiles-header) > a { justify-self:start; }
  :is(.studio-header, .tiles-header) .header-actions { justify-self:end; }
  @media (max-width:30rem) {
    .tiles-header { grid-template-columns:1fr 1fr; }
  }
  .studio-mode { position:relative; justify-self:center; max-width:100%; }
  .studio-mode summary {
    display:flex; align-items:center; justify-content:center; gap:.35rem; min-height:3rem; padding:0 .55rem;
    border:1px solid var(--line); border-radius:.75rem; background:var(--paper);
    color:var(--ink); font-size:.9rem; font-weight:700; cursor:pointer; list-style:none;
  }
  .studio-mode summary::-webkit-details-marker { display:none; }
  .studio-mode summary:focus-visible { outline:3px solid #a993ec; outline-offset:3px; }
  .studio-mode-options {
    position:absolute; z-index:2; top:calc(100% + .3rem); left:50%; transform:translateX(-50%);
    display:grid; min-width:100%; width:max-content; padding:.25rem;
    border:1px solid var(--line); border-radius:.75rem; background:var(--paper);
  }
  .studio-mode-options button {
    display:flex; align-items:center; gap:.45rem; min-height:2.5rem; padding:.4rem .6rem;
    border:0; border-radius:.5rem; color:var(--ink); background:transparent; font-size:.9rem; font-weight:700;
  }
  .studio-mode-options button:hover, .studio-mode-options button[aria-pressed=true] { background:var(--soft); }
  .studio-settings {
    width:min(24rem, calc(100% - 2rem)); padding:1.25rem;
    border:1px solid var(--line); border-radius:1rem; background:var(--paper); color:var(--ink);
  }
  .studio-settings::backdrop { background:#0008; }
  .studio-settings form { display:grid; gap:1rem; }
  .studio-settings h2 { margin:0; font-size:1.25rem; }
  .studio-settings label { display:flex; align-items:center; justify-content:space-between; gap:1rem; cursor:pointer; }
  .studio-settings input {
    appearance:none; flex:none; width:2.5rem; height:1.4rem; margin:0; padding:.15rem;
    display:flex; align-items:center; border:1px solid var(--muted); border-radius:2rem;
    background:var(--soft); color:var(--muted); cursor:pointer;
  }
  .studio-settings input::before { content:''; width:.95rem; height:.95rem; border-radius:50%; background:currentColor; }
  .studio-settings input:checked { justify-content:flex-end; background:#086449; color:white; border-color:#086449; }
  .dark-mode .studio-settings input:checked { background:#a5e2ba; color:#142b21; border-color:#a5e2ba; }
  .studio-settings button {
    justify-self:end; padding:.4rem .8rem; border:1px solid var(--line);
    border-radius:.5rem; background:var(--soft); color:var(--ink);
  }
  .app:fullscreen { overflow:auto; }
  @media (max-width:24rem) {
    .studio-header { grid-template-columns:auto minmax(0, 1fr) auto; }
  }
  .header-actions { display: flex; align-items: center; gap: .6rem; }
  .zeros-header { display: grid; grid-template-columns: minmax(10.2rem, 1fr) minmax(0, 44rem) minmax(10.2rem, 1fr); align-items: center; column-gap: 1rem; }
  .zeros-header > a { justify-self: start; }
  .zeros-header .header-actions { justify-self: end; }
  .equation-button {
    display: flex; align-items: center; justify-self: center; gap: 1rem;
    max-width: 100%; padding: .6rem .8rem; border: 1px solid var(--line); border-radius: 10px;
    background: var(--paper); color: var(--ink); font-size: clamp(.85rem, 2vw, 1.15rem); text-align: center;
  }
  .equation-button:hover { background: var(--soft); }
  .equation-button span { color: #7050b0; }
  .dark-mode .equation-button span { color: #c8b0ff; }
  @media (max-width: 42rem) {
    .zeros-header { grid-template-columns: 1fr auto; row-gap: .75rem; }
    .equation-button { grid-column: 1 / -1; grid-row: 2; }
  }
  .transformations-header { padding-bottom: 0; }
  .diagnostic-loading { margin: 1.5rem auto; width: min(90%, 68rem); }
  .diagnostic-preview {
    align-content: center;
    gap: .48em;
    color: #225b50;
    background: #f6fbf5;
    box-shadow: 5px 8px 0 #a5c7b3, 9px 15px 24px #352b1c24;
    font-size: clamp(.9rem, min(10cqw, 16cqh), 2.35rem);
    font-weight: 700;
  }
  .diagnostic-preview span + span { padding-top: .35em; border-top: 1px solid #a5c7b3; }
</style>
