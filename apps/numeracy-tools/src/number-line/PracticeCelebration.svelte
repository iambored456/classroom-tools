<script lang="ts">
  import { onMount } from 'svelte'

  let { streak, onDismiss }: { streak: number; onDismiss: (advance: boolean) => void } = $props()
  let dialog: HTMLDialogElement
  const balloons = [
    { left: 7, rest: 57, size: 6.5, duration: 7.2, delay: -1.8, colour: '#fb7d85' },
    { left: 15, rest: 15, size: 7, duration: 8.4, delay: -5.3, colour: '#ffd166' },
    { left: 23, rest: 75, size: 5, duration: 6.8, delay: -.4, colour: '#63d6af' },
    { left: 32, rest: 22, size: 5.8, duration: 7.7, delay: -4.8, colour: '#93cfff' },
    { left: 42, rest: 71, size: 7.2, duration: 8.3, delay: 1.4, colour: '#ff9f68' },
    { left: 56, rest: 13, size: 5.2, duration: 7.4, delay: -2.9, colour: '#c5a1fa' },
    { left: 65, rest: 72, size: 6.6, duration: 8.6, delay: -.6, colour: '#fb7d85' },
    { left: 75, rest: 23, size: 6, duration: 7.1, delay: -4.2, colour: '#ffd166' },
    { left: 85, rest: 70, size: 7, duration: 7.7, delay: -.8, colour: '#93cfff' },
    { left: 94, rest: 18, size: 5.5, duration: 8.2, delay: -5.1, colour: '#63d6af' },
  ]

  onMount(() => { dialog.showModal() })
</script>

<dialog class="celebration" bind:this={dialog} aria-labelledby="practice-success-title"
  aria-describedby="practice-success-message" onclose={event => onDismiss(event.currentTarget.returnValue === 'continue')}>
  <div class="balloons" aria-hidden="true">
    {#each balloons as balloon (balloon.left)}
      <span class="balloon-track" style:left={balloon.left + '%'} style:--rest={balloon.rest + '%'}
        style:--size={balloon.size + 'vw'} style:--duration={balloon.duration + 's'}
        style:--delay={balloon.delay + 's'} style:--balloon-colour={balloon.colour}>
        <span class="balloon"></span>
      </span>
    {/each}
  </div>
  <form method="dialog" class="success-card">
    <p id="practice-success-message">Congratulations!</p>
    <h2 id="practice-success-title">{streak} in a row!</h2>
    <button type="submit" value="continue" class="primary">Keep practicing</button>
  </form>
</dialog>

<style>
  .celebration {
    position: fixed;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    max-inline-size: none;
    max-block-size: none;
    margin: 0;
    border: 0;
    padding: 1rem;
    overflow: auto;
    background: transparent;
    color: var(--text);
  }
  .celebration[open] { display: grid; place-items: center; }
  .celebration::backdrop { background: radial-gradient(ellipse at 50% 45%, #38291b80, #18100be0); }
  .balloons { position: fixed; inset: 0; overflow: hidden; pointer-events: none; }
  .balloon-track {
    position: absolute;
    top: var(--rest);
    width: clamp(2.25rem, var(--size), 5.75rem);
    translate: -50% 0;
  }
  .balloon {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 4 / 5;
    border-radius: 50% 50% 48% 48% / 42% 42% 58% 58%;
    background: radial-gradient(ellipse at 31% 24%, #fffd, transparent 29%), var(--balloon-colour);
    box-shadow: inset -.38rem -.52rem 1rem #28122635, 0 .2rem .8rem #24152c38;
  }
  .balloon::before {
    content: '';
    position: absolute;
    left: calc(50% - .22rem);
    top: 99%;
    width: .44rem;
    height: .35rem;
    background: var(--balloon-colour);
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }
  .balloon::after {
    content: '';
    position: absolute;
    left: 50%;
    top: calc(99% + .35rem);
    width: .65rem;
    height: 2.6rem;
    border-left: 1px solid #ffefd1c7;
    border-radius: 60% 0 0 50%;
    rotate: -10deg;
    transform-origin: top left;
  }
  .success-card {
    position: relative;
    display: grid;
    justify-items: center;
    gap: .5rem;
    width: min(100%, 29rem);
    padding: clamp(1.3rem, 5vw, 2.65rem) clamp(1rem, 4vw, 2rem);
    border: 1px solid var(--border);
    border-radius: 1.25rem;
    background: var(--surface);
    box-shadow: 0 1rem 4rem #160e09a3;
    text-align: center;
  }
  .success-card p { color: var(--brand); font-size: clamp(1rem, 3.1vw, 1.3rem); font-weight: 700; }
  .success-card h2 { font-size: clamp(2.5rem, 9vw, 4.6rem); line-height: 1.03; letter-spacing: -.055em; }
  .success-card button { margin-top: .75rem; padding: .55rem 1.1rem; min-height: 2.8rem; }

  @media (prefers-reduced-motion: no-preference) {
    :global(html:not([data-reduced-motion='true'])) .balloon-track {
      top: auto;
      bottom: -9rem;
      animation: rise var(--duration) linear var(--delay) infinite;
    }
    :global(html:not([data-reduced-motion='true'])) .balloon { animation: sway 3s ease-in-out var(--delay) infinite alternate; }
    :global(html:not([data-reduced-motion='true'])) .success-card { animation: reveal .38s ease-out both; }
  }
  @keyframes rise { to { transform: translateY(calc(-100dvh - 9rem)); } }
  @keyframes sway {
    from { transform: translateX(-.45rem) rotate(-7deg); }
    to { transform: translateX(.45rem) rotate(7deg); }
  }
  @keyframes reveal { from { opacity: 0; transform: scale(.94); } }
</style>
