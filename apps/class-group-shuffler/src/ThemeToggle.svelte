<script lang="ts">
  import Icon from './Icon.svelte'
  import type { Theme } from './classes'

  let { theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void } = $props()
  let nextTheme = $derived<Theme>(theme === 'dark' ? 'light' : 'dark')
  let label = $derived(`Switch to ${nextTheme} theme`)
</script>

<button class="icon-button panel-button" type="button" aria-label={label} title={label} onclick={() => onChange(nextTheme)}>
  <Icon name={nextTheme === 'light' ? 'sun' : 'moon'} size={22} />
</button>
