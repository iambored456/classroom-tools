<script lang="ts">
  import { tick } from 'svelte'
  import GradeRowsInput from './GradeRowsInput.svelte'
  import Icon from './Icon.svelte'
  import { defaultNameDisplay, makeStudent, parseNames, studentLabels, type Classroom, type Student } from './classes'
  import { hasGradeColumns, previewGradedRoster } from './grades'

  let { onSave }: { onSave: (classroom: Classroom) => void } = $props()
  let dialog: HTMLDialogElement
  let nameInput: HTMLInputElement
  let original = $state<Classroom>()
  let name = $state('')
  let students = $state<Student[]>([])
  let additions = $state('')
  let gradeRows = $state('')
  let loading = $state(false)
  let draft = $state(0)
  let error = $state('')
  let pastedGrades = $derived(!original && hasGradeColumns(additions))
  let names = $derived(pastedGrades ? [] : parseNames(additions))
  let baseRoster = $derived(pastedGrades
    ? previewGradedRoster(additions)
    : { students: names.map(name => ({ name, grade: undefined })), issues: [], matchedRows: 0 })
  let uploaded = $derived(previewGradedRoster(gradeRows, baseRoster.students))
  let hasUpload = $derived(!original && Boolean(gradeRows.trim()))
  let draftStudents = $derived((hasUpload ? uploaded : baseRoster).students)
  let previewStudents = $derived(draftStudents.map((student, index) => ({ ...student, id: String(index) })))
  let previewLabels = $derived(studentLabels(previewStudents, defaultNameDisplay))
  let uploadIssues = $derived(hasUpload && !uploaded.issues.length && !uploaded.matchedRows
    ? ['Add a student row or clear the grade rows.']
    : uploaded.issues)
  let invalidGrades = $derived(baseRoster.issues.length > 0 || uploadIssues.length > 0)

  export async function open(classroom?: Classroom) {
    original = classroom
    name = classroom?.name ?? ''
    students = classroom?.students.map(student => ({ ...student })) ?? []
    additions = ''
    gradeRows = ''
    loading = false
    draft += 1
    error = ''
    await tick()
    dialog.showModal()
    nameInput.focus()
  }

  function save(event: SubmitEvent) {
    event.preventDefault()
    if (loading || invalidGrades) return
    const roster = [
      ...students.map(student => ({ ...student, name: student.name.trim() })),
      ...draftStudents.map(({ name, grade }) => ({ ...makeStudent(name), grade })),
    ]
    if (!name.trim() || !roster.length || roster.some(student => !student.name)) {
      error = 'Enter a class name and at least one student. Fill in each student name or remove the blank row.'
      return
    }

    const ids = new Set(roster.map(student => student.id))
    onSave({
      id: original?.id ?? crypto.randomUUID(),
      name: name.trim(),
      students: roster,
      groupCount: Math.min(original?.groupCount ?? 4, roster.length),
      groupSize: original?.groupSize === undefined ? undefined : Math.min(original.groupSize, roster.length),
      groupBy: original?.groupBy,
      spreadRemainder: original?.spreadRemainder,
      nameDisplay: original?.nameDisplay,
      balanceGrades: original?.balanceGrades,
      rules: original?.rules.filter(rule => rule.students.every(id => ids.has(id))) ?? [],
    })
    dialog.close()
  }
</script>

<dialog bind:this={dialog} aria-labelledby="class-editor-title">
  <form onsubmit={save}>
    <header class="dialog-heading">
      <h2 id="class-editor-title">{original ? 'Edit class' : 'New class'}</h2>
      <button class="icon-button" type="button" aria-label="Close class editor" onclick={() => dialog.close()}><Icon name="close" /></button>
    </header>
    <div class="dialog-body">
      <label class="field">
        Class name
        <input bind:this={nameInput} bind:value={name} placeholder="e.g. Grade 6" required />
      </label>

      {#if original && students.length}
        <fieldset class="edit-students">
          <legend>Current students</legend>
          {#each students as student, index (student.id)}
            <div class="student-edit-row">
              <input aria-label={`Student ${index + 1} name`} bind:value={student.name} required />
              <button class="icon-button" type="button" aria-label={`Remove student ${index + 1}, ${student.name}`} onclick={() => students = students.filter(row => row.id !== student.id)}>
                <Icon name="close" size={16} />
              </button>
            </div>
          {/each}
        </fieldset>
      {/if}

      <label class="field">
        {original ? 'Add students' : 'Student names'}
        <span class="field-hint">{original
          ? 'Enter one student per line or paste rows from a spreadsheet or table.'
          : 'Enter one student per line, or paste a two-column table with names and marks.'}</span>
        <textarea bind:value={additions} rows={original ? 3 : 7} placeholder={'Avery\nJordan\nSam'}></textarea>
      </label>
      {#if !original}
        {#if baseRoster.issues.length}
          <ul class="error row-issues" aria-label="Student rows to fix">
            {#each baseRoster.issues as issue}<li>{issue}</li>{/each}
          </ul>
        {/if}
        {#key draft}
          <details class="grade-entry">
            <summary>Upload or match grades</summary>
            <div class="grade-fields">
              <GradeRowsInput bind:source={gradeRows} bind:loading issues={uploadIssues}
                help="Use two columns: name and mark (0–100). Leave Student names blank to build the roster from these rows. With a roster entered, use last names or full names to match marks." />
            </div>
          </details>
        {/key}
        {#if (pastedGrades || hasUpload) && previewStudents.length}
          <section class="roster-preview" aria-labelledby="roster-preview-title">
            <h3 id="roster-preview-title">Card preview</h3>
            <p class="field-hint">{previewStudents.length} students · {previewStudents.filter(student => student.grade !== undefined).length} with marks</p>
            <ul aria-label="Preview of names and marks">
              {#each previewStudents as { id, grade } (id)}
                <li><span>{previewLabels.get(id)}</span>{#if grade !== undefined}<span class="field-hint">{grade}%</span>{/if}</li>
              {/each}
            </ul>
          </section>
        {/if}
      {/if}
      {#if error}<p class="error" role="alert">{error}</p>{/if}
    </div>
    <footer class="dialog-footer">
      <button class="button primary" type="submit" disabled={loading || invalidGrades}>{original ? 'Save class' : 'Create class'}</button>
    </footer>
  </form>
</dialog>

<style>
  .grade-entry summary { cursor: pointer; font-weight: 650; }
  .grade-fields { display: grid; gap: .7rem; margin-top: .75rem; }
  .row-issues { margin: 0; padding-inline-start: 2rem; overflow-wrap: anywhere; }
  .roster-preview ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
    gap: .4rem;
    max-height: 11rem;
    overflow: auto;
    padding: 0;
    margin: .4rem 0 0;
    list-style: none;
  }
  .roster-preview li {
    display: flex;
    justify-content: space-between;
    gap: .5rem;
    padding: .4rem .55rem;
    background: var(--card-bg);
    border-radius: .45rem;
    overflow-wrap: anywhere;
  }
</style>
