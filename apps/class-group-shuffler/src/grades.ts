import type { Student } from './classes.ts'

export type GradeChanges = ReadonlyMap<string, number | undefined>

const csvRow = /^\s*("(?:[^"]|"")*"|[^",]*),\s*("(?:[^"]|"")*"|[^",]*)\s*$/

function cellsFrom(line: string): string[] {
  if (line.startsWith('|') && line.endsWith('|')) return line.slice(1, -1).split('|').map(cell => cell.trim())
  const cells = line.includes('\t') ? line.split('\t') : csvRow.exec(line)?.slice(1) ?? []
  return cells.map(cell => {
    const value = cell.trim()
    return /^"(?:[^"]|"")*"$/.test(value) ? value.slice(1, -1).replaceAll('""', '"').trim() : value
  })
}

function nameKey(name: string): string {
  return name.trim().normalize('NFC').toLowerCase().replaceAll('’', "'").replace(/\s+/g, ' ')
}

export function previewGrades(text: string, students: readonly Student[]): { changes: GradeChanges; issues: string[] } {
  const roster = students.map(student => ({ ...student, key: nameKey(student.name) }))
  const changes = new Map<string, number | undefined>()
  const issues: string[] = []
  const seen = new Map<string, number>()
  let firstRow = true

  for (const [index, raw] of text.split(/\r\n?|\n/).entries()) {
    if (!raw.trim()) continue
    const line = index + 1
    // Preserve the final tab so a blank mark can clear a student's imported grade.
    const cells = cellsFrom(raw.trim().startsWith('|') ? raw.trim() : raw)
    if (cells.length === 2 && cells.every(cell => /^:?-{3,}:?$/.test(cell))) continue
    const [name, mark] = cells
    const key = nameKey(name ?? '')
    const header = firstRow && cells.length === 2 &&
      /^(surname|last ?name|full ?name|name|student(?: name)?)$/.test(key) &&
      /^(grade|mark|score|percentage|percent)(?:\s*\(%\))?$/.test(mark.toLowerCase())
    firstRow = false
    if (header) continue

    if (cells.length !== 2 || !key) {
      issues.push(`Row ${line}: Enter a last name and a mark in two columns.`)
      continue
    }

    const exact = roster.filter(student => student.key === key)
    const matches = key.includes(' ') && exact.length ? exact : roster.filter(student =>
      student.key === key || student.key.endsWith(` ${key}`),
    )
    if (matches.length !== 1) {
      const reason = matches.length ? 'matches multiple students. Use a full roster name.' : 'wasn’t found in this class.'
      issues.push(`Row ${line}: “${name}” ${reason}`)
      continue
    }

    const { id } = matches[0]
    const previous = seen.get(id)
    if (previous !== undefined) {
      changes.delete(id)
      issues.push(`Rows ${previous} and ${line}: “${name}” matches a student listed more than once. Keep one row per student.`)
      continue
    }
    seen.set(id, line)

    const value = mark.endsWith('%') ? mark.slice(0, -1).trim() : mark
    const grade = Number(value)
    if (mark && (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) || grade > 100)) {
      issues.push(`Row ${line}: Enter a mark from 0 to 100 for “${name}”.`)
      continue
    }
    changes.set(id, mark ? grade : undefined)
  }

  return { changes, issues }
}
