<script lang="ts">
  import type { Student } from './classes'
  import { previewGrades, type GradeChanges } from './grades'

  let { students, enabled, onToggle, onImport }: {
    students: Student[]
    enabled: boolean
    onToggle: (enabled: boolean) => void
    onImport: (changes: GradeChanges) => void
  } = $props()

  let source = $state('')
  let fileError = $state('')
  let feedback = $state('')
  let readRequest = 0
  let preview = $derived(previewGrades(source, students))
  let gradeCount = $derived(students.filter(student => student.grade !== undefined).length)

  function changeSource(text: string) {
    readRequest += 1
    source = text
    fileError = ''
    feedback = ''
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
    try {
      const text = await file.text()
      if (request !== readRequest) return
      if (text.trim()) changeSource(text)
      else fileError = 'This file is empty.'
    } catch {
      if (request === readRequest) fileError = 'The file couldn’t be read. Try again or paste the rows below.'
    }
  }

  function importGrades() {
    onImport(preview.changes)
    changeSource('')
    feedback = 'Grades saved. They’ll be used on your next shuffle when grade balance is on.'
  }
</script>

<details class="grade-settings">
  <summary>Grade balance <span class="field-hint">{gradeCount} of {students.length} students have marks</span></summary>
  <div class="grade-fields">
    <label class="grade-toggle">
      <input type="checkbox" checked={enabled} onchange={event => onToggle(event.currentTarget.checked)} />
      Balance groups by grade
    </label>
    <p class="field-hint">The shuffle tries to spread higher, middle, and lower marks across groups. Pairing rules take priority. Marks stay in this browser and are hidden from the board.</p>

    <p class="field-hint" id="grade-import-help">Use two columns: last name and mark (0–100). For shared last names, use full names from the roster. A blank mark clears a saved mark.</p>
    <label class="field">
      Upload grades (CSV or TSV)
      <input type="file" accept=".csv,.tsv,.txt" aria-describedby="grade-import-help"
        onchange={event => readFile(event.currentTarget)} />
    </label>
    {#if fileError}<p class="error" role="alert">{fileError}</p>{/if}
    <label class="field">
      Grade rows
      <textarea rows="4" value={source} oninput={event => changeSource(event.currentTarget.value)}
        aria-describedby="grade-import-help" placeholder={'Last name,Grade\nDoe,92%\nLee,74'}></textarea>
    </label>
    {#if preview.issues.length}
      <div class="error">
        <strong>Rows to fix before they can be imported</strong>
        <ul>{#each preview.issues as issue}<li>{issue}</li>{/each}</ul>
      </div>
    {/if}
    <div class="grade-actions">
      <button class="button primary" type="button" disabled={!preview.changes.size} onclick={importGrades}>Import grades</button>
      <p class="field-hint" role="status">
        {preview.changes.size ? `${preview.changes.size} matched ${preview.changes.size === 1 ? 'row' : 'rows'} ready to import.` : feedback}
      </p>
    </div>
  </div>
</details>

<style>
  .grade-settings { border-top: 1px solid var(--line); padding-top: 1rem; }
  summary { cursor: pointer; font-size: 1.17rem; font-weight: 700; }
  summary .field-hint { display: inline; margin-left: .35rem; }
  .grade-fields { display: grid; gap: .8rem; margin-top: .8rem; }
  .grade-toggle { display: flex; align-items: center; gap: .55rem; font-weight: 650; }
  .grade-toggle input { accent-color: var(--accent); width: 1.06rem; height: 1.06rem; margin: 0; }
  .grade-actions { display: flex; align-items: center; flex-wrap: wrap; gap: .65rem; }
  .grade-fields ul { margin: .4rem 0 0; padding-inline-start: 1.25rem; }
  .grade-fields li { overflow-wrap: anywhere; }
</style>
