<script lang="ts">
  import { onDestroy, untrack, type Snippet } from 'svelte'
  import { flip } from 'svelte/animate'
  import { crossfade } from 'svelte/transition'
  import { shouldReduceMotion } from '../../../packages/motion-preference/index'
  import Icon from './Icon.svelte'
  import GradeSettings from './GradeSettings.svelte'
  import PairingNetwork from './PairingNetwork.svelte'
  import { defaultNameDisplay, studentLabels, type Classroom, type GroupBy, type NameDisplay, type PairingRule, type Theme } from './classes'
  import { describeCapacities, groupCapacities, makeGroups, shuffled } from './groups'
  import { fitStudentName } from './fitStudentName'
  import type { GradeChanges } from './grades'

  let { classroom, theme, storageNotice, initialAbsences, onAttendance, onChange, onThemeChange }: {
    classroom: Classroom
    theme: Theme
    storageNotice: Snippet
    initialAbsences: string[]
    onAttendance: (ids: string[]) => void
    onChange: (classroom: Classroom) => void
    onThemeChange: (theme: Theme) => void
  } = $props()
  let absent = $state(untrack(() => initialAbsences))
  let present = $derived(classroom.students.filter(student => !absent.includes(student.id)).map(student => student.id))
  let labels = $derived(studentLabels(classroom.students))
  let nameDisplay = $derived(classroom.nameDisplay ?? defaultNameDisplay)
  let cardLabels = $derived(studentLabels(classroom.students, nameDisplay))
  let order = $state<string[]>()
  let groups = $state<string[][]>()
  let boardWidth = $state(0)
  let shuffling = $state(false)
  let error = $state('')
  let groupInputs = $state<Partial<Record<GroupBy, string>>>({})
  let groupBy = $derived(classroom.groupBy ?? 'count')
  let groupAmounts = $derived({
    count: classroom.groupCount,
    size: classroom.groupSize ?? Math.ceil(classroom.students.length / classroom.groupCount),
  })
  let pairingNetwork: PairingNetwork
  let attendanceDialog: HTMLDialogElement
  let settingsDialog: HTMLDialogElement
  let roundTimer: ReturnType<typeof setTimeout>

  const groupGap = 12
  const minimumPanelWidth = 126
  let groupLayout = $derived.by(() => {
    const count = groups?.length ?? 0
    if (!count) return { columns: 1, panels: [] }

    const columnsThatFit = Math.max(1, Math.floor((boardWidth + groupGap) / (minimumPanelWidth + groupGap)))
    const rows = Math.max(Math.floor(Math.sqrt(count)), Math.ceil(count / columnsThatFit))
    const smallerRow = Math.floor(count / rows)
    const largerRows = count % rows
    const columns = Math.ceil(count / rows)
    const panels = Array.from({ length: rows }, (_, row) => {
      const size = smallerRow + Number(row >= rows - largerRows)
      // Two tracks per panel let a shorter row start half a panel in.
      return Array.from({ length: size }, (_, column) => ({
        row: row + 1,
        column: columns - size + column * 2 + 1,
      }))
    }).flat()
    return { columns, panels }
  })

  const groupOptions = [
    { mode: 'count', label: 'Number of groups' },
    { mode: 'size', label: 'Number in each group' },
  ] as const

  const nameOptions: { value: NameDisplay; text: string; example: string }[] = [
    { value: 'full', text: 'Show full name', example: 'Jane Doe' },
    { value: 'first', text: 'Show first name', example: 'Jane' },
    { value: 'initial', text: 'Show first name and initial', example: 'Jane D.' },
  ]

  const animationDuration = (duration: number) => shouldReduceMotion() ? 0 : duration
  const [send, receive] = crossfade({ duration: () => animationDuration(510) })
  onDestroy(() => clearTimeout(roundTimer))

  function clearBoard() {
    order = undefined
    groups = undefined
    error = ''
  }

  function setAttendance(ids: string[]) {
    absent = ids
    onAttendance(ids)
    clearBoard()
  }

  function toggleAttendance(id: string, checked: boolean) {
    setAttendance(checked ? absent.filter(other => other !== id) : [...absent, id])
  }

  function openSettings() {
    groupInputs = {}
    settingsDialog.showModal()
  }

  function setGrouping(mode: GroupBy, amount: number) {
    if (groupBy === mode && groupAmounts[mode] === amount) return
    onChange(mode === 'count'
      ? { ...classroom, groupBy: mode, groupCount: amount }
      : { ...classroom, groupBy: mode, groupSize: amount })
    clearBoard()
  }

  function editGroupAmount(mode: GroupBy, value: string) {
    groupInputs[mode] = value
    const amount = Number(value)
    if (Number.isInteger(amount) && amount >= 1 && amount <= classroom.students.length) setGrouping(mode, amount)
  }

  function saveRules(rules: PairingRule[]) {
    onChange({ ...classroom, rules })
    clearBoard()
  }

  function saveGrades(changes: GradeChanges) {
    const students = classroom.students.map(student =>
      changes.has(student.id) ? { ...student, grade: changes.get(student.id) } : student,
    )
    onChange({ ...classroom, students })
  }

  function shuffleGroups() {
    const grades = classroom.balanceGrades === false ? undefined : new Map(
      classroom.students.flatMap(({ id, grade }) => grade === undefined ? [] : [[id, grade] as const]),
    )
    const result = makeGroups(present, groupAmounts[groupBy], classroom.rules, grades, groupBy)
    if ('reason' in result) {
      error = {
        contradictory: 'Some pairing rules require the same students to work both together and apart. Review the rules in Settings.',
        impossible: 'The requested group sizes don’t fit the current pairing rules. Try a different group count or size, or edit the rules in Settings.',
        limit: 'The shuffle couldn’t find a grouping for these rules. Try again or simplify the rules in Settings.',
      }[result.reason]
      return
    }

    const nextGroups = result.groups
    error = ''
    if (shouldReduceMotion()) {
      groups = nextGroups
      return
    }

    shuffling = true
    order = groups?.flat() ?? order ?? present
    groups = undefined

    function animateRound(remaining: number) {
      if (remaining === 0) {
        groups = nextGroups
        shuffling = false
        return
      }
      order = shuffled(present)
      roundTimer = setTimeout(() => animateRound(remaining - 1), 410)
    }

    // Render the ungrouped cards before measuring their first shuffle movement.
    roundTimer = setTimeout(() => animateRound(3), 0)
  }
</script>

<header class="site-header class-header">
  <a href="#classes" class="icon-button panel-button" aria-label="All classes" title="All classes">
    <Icon name="door" size={24} />
  </a>
  <h1 id="class-title">{classroom.name}</h1>
  <div class="board-tools">
    <button class="button primary" type="button" onclick={shuffleGroups} disabled={shuffling || present.length === 0}>
      <Icon name="shuffle" size={20} /> Shuffle
    </button>
    <button class="button secondary" type="button" onclick={() => attendanceDialog.showModal()} disabled={shuffling}>
      <Icon name="groups" size={19} /> Attendance {present.length}/{classroom.students.length}
    </button>
    <button class="icon-button panel-button" type="button" aria-label="Settings" title="Settings" onclick={openSettings} disabled={shuffling}>
      <Icon name="settings" size={22} />
    </button>
  </div>
</header>

<main class="class-main" aria-labelledby="class-title">
  {@render storageNotice()}
  <p class="visually-hidden" role="status">{shuffling ? 'Shuffling cards…' : groups ? 'Groups ready.' : ''}</p>
  <div class="board" aria-busy={shuffling}>
    {#if error}<p class="error board-error" role="alert">{error}</p>{/if}

    <div class="board-stage" class:has-groups={Boolean(groups)} bind:clientWidth={boardWidth}>
      {#if groups}
        <div class="group-grid" style:--group-columns={groupLayout.columns * 2} style:gap={`${groupGap}px`}>
          {#each groups as group, index}
            <section class="group" aria-labelledby={`group-${index}`}
              style:grid-row={groupLayout.panels[index].row} style:grid-column={`${groupLayout.panels[index].column} / span 2`}>
              <h2 id={`group-${index}`}>Group {index + 1}</h2>
              <ul>
                {#each group as id (id)}
                  <li class="student-card" in:receive|global={{ key: id }}>
                    {@render studentName(cardLabels.get(id))}
                  </li>
                {/each}
              </ul>
            </section>
          {/each}
        </div>
      {:else if present.length}
        <ul class="student-grid" aria-label="Students present">
          {#each (order ?? present) as id (id)}
            <li class="student-card" animate:flip={{ duration: animationDuration(380) }} out:send|global={{ key: id }}>
              {@render studentName(cardLabels.get(id))}
            </li>
          {/each}
        </ul>
      {:else}
        <div class="empty-board">Mark students present in Attendance to start a shuffle.</div>
      {/if}
    </div>
  </div>
</main>

{#snippet studentName(name: string | undefined)}
  <span class="student-name" use:fitStudentName={name}>{name}</span>
{/snippet}

<dialog bind:this={attendanceDialog} aria-labelledby="attendance-title">
  <header class="dialog-heading">
    <h2 id="attendance-title">Attendance</h2>
    <button class="icon-button" type="button" aria-label="Close attendance" onclick={() => attendanceDialog.close()}><Icon name="close" /></button>
  </header>
  <div class="dialog-body">
    <p class="field-hint">Uncheck anyone who is absent. Changes apply as you go.</p>
    <div class="attendance-list">
      {#each classroom.students as { id } (id)}
        <label class="attendance-row">
          <input type="checkbox" checked={!absent.includes(id)} onchange={event => toggleAttendance(id, event.currentTarget.checked)} />
          <span>{labels.get(id)}</span>
        </label>
      {/each}
    </div>
  </div>
  <footer class="dialog-footer attendance-footer">
    <span>{present.length} present</span>
    <button class="button secondary" type="button" disabled={!absent.length} onclick={() => setAttendance([])}>Mark all present</button>
  </footer>
</dialog>

<dialog bind:this={settingsDialog} aria-labelledby="settings-title">
  <header class="dialog-heading">
    <h2 id="settings-title">Group settings</h2>
    <button class="icon-button" type="button" aria-label="Close settings" onclick={() => settingsDialog.close()}><Icon name="close" /></button>
  </header>
  <div class="dialog-body settings-body">
    <fieldset class="group-settings" aria-label="Group sizing">
      {#each groupOptions as { mode, label } (mode)}
        <div class="count-setting" class:active={groupBy === mode}>
          <div class="group-choice">
            <input type="radio" name="group-by" value={mode} aria-label={`Use ${label.toLowerCase()}`}
              checked={groupBy === mode} onchange={() => setGrouping(mode, groupAmounts[mode])} />
            <label for={`group-${mode}-amount`}>{label}</label>
          </div>
          <input id={`group-${mode}-amount`} type="number" min="1" max={classroom.students.length} step="1"
            value={groupInputs[mode] ?? groupAmounts[mode]} aria-describedby={`group-${mode}-preview`}
            oninput={event => editGroupAmount(mode, event.currentTarget.value)}
            onblur={() => { delete groupInputs[mode] }}
          />
          <span class="field-hint" id={`group-${mode}-preview`}>
            {describeCapacities(groupCapacities(present.length, groupAmounts[mode], mode))}
          </span>
        </div>
      {/each}
    </fieldset>

    <fieldset class="name-setting">
      <legend>Names on cards</legend>
      {#each nameOptions as option (option.value)}
        <label class="name-option">
          <input type="radio" name="name-display" value={option.value} checked={nameDisplay === option.value}
            onchange={() => onChange({ ...classroom, nameDisplay: option.value })} />
          <span>{option.text}<span class="field-hint">{option.example}</span></span>
        </label>
      {/each}
    </fieldset>

    <GradeSettings students={classroom.students} enabled={classroom.balanceGrades !== false}
      onToggle={enabled => onChange({ ...classroom, balanceGrades: enabled })} onImport={saveGrades} />

    <button class="button secondary open-network" type="button" onclick={() => pairingNetwork.open()}>
      Open Pairing Network Chart
    </button>

    <label class="theme-setting">
      <strong>Appearance</strong>
      <select value={theme} onchange={event => onThemeChange(event.currentTarget.value === 'light' ? 'light' : 'dark')}>
        <option value="dark">Dark</option>
        <option value="light">Light</option>
      </select>
    </label>
  </div>
</dialog>

<PairingNetwork bind:this={pairingNetwork} students={classroom.students} rules={classroom.rules} onChange={saveRules} />
