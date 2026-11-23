<script lang="ts">
  import { onDestroy } from 'svelte'

  let { source = $bindable(''), loading = $bindable(false), help, issues, onEdit }: {
    source: string
    loading?: boolean
    help?: string
    issues: string[]
    onEdit?: () => void
  } = $props()

  const helpId = $props.id()
  let fileError = $state('')
  let readRequest = 0
  onDestroy(() => { readRequest += 1 })

  function changeSource(text: string) {
    readRequest += 1
    loading = false
    source = text
    fileError = ''
    onEdit?.()
  }

  async function readFile(input: HTMLInputElement) {
    const file = input.files?.[0]
    if (!file) return
    input.value = ''
    changeSource('')
    const request = readRequest
    if (!/\.(csv|tsv|txt)$/i.test(file.name)) {
      fileError = 'Save the two columns as CSV or TSV, or paste them below.'
      return
    }
    loading = true
    try {
      const text = await file.text()
      if (request !== readRequest) return
      if (text.trim()) changeSource(text)
      else fileError = 'This file is empty.'
    } catch {
      if (request === readRequest) fileError = 'The file couldn’t be read. Try again or paste the rows below.'
    } finally {
      if (request === readRequest) loading = false
    }
  }
</script>

{#if help}<p class="field-hint" id={helpId}>{help}</p>{/if}
<label class="field">
  Upload grades (CSV or TSV)
  <input type="file" accept=".csv,.tsv,.txt" aria-describedby={help ? helpId : undefined}
    onchange={event => readFile(event.currentTarget)} />
</label>
{#if loading}<p class="field-hint" role="status">Reading grades…</p>{/if}
{#if fileError}<p class="error" role="alert">{fileError}</p>{/if}
<label class="field">
  Grade rows
  <textarea rows="4" value={source} oninput={event => changeSource(event.currentTarget.value)}
    aria-describedby={help ? helpId : undefined} placeholder={'Last name,Grade\nDoe,92%\nLee,74'}></textarea>
</label>
{#if issues.length}
  <div class="error">
    <strong>Rows to fix before they can be imported</strong>
    <ul>{#each issues as issue}<li>{issue}</li>{/each}</ul>
  </div>
{/if}

<style>
  ul { margin: .4rem 0 0; padding-inline-start: 1.25rem; }
  li { overflow-wrap: anywhere; }
</style>
