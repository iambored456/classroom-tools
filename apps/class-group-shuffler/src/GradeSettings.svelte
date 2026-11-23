<script lang="ts">
  import GradeRowsInput from './GradeRowsInput.svelte'
  import type { Student } from './classes'
  import { previewGrades, type GradeChanges } from './grades'

  let { students, enabled, onToggle, onImport }: {
    students: Student[]
    enabled: boolean
    onToggle: (enabled: boolean) => void
    onImport: (changes: GradeChanges) => void
  } = $props()

  let source = $state('')
  let feedback = $state('')
  let preview = $derived(previewGrades(source, students))
  let gradeCount = $derived(students.filter(student => student.grade !== undefined).length)

  function importGrades() {
    onImport(preview.changes)
    source = ''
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
    <GradeRowsInput bind:source issues={preview.issues} onEdit={() => { feedback = '' }} />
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
</style>
