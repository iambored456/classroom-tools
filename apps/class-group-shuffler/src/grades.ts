import type { Student } from './classes.ts'

export type GradeChanges = ReadonlyMap<string, number | undefined>
type DraftStudent = Pick<Student, 'name' | 'grade'>
type GradeRow = { line: number; name: string; mark: string }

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

function isGradeHeader(name: string, mark: string): boolean {
  return /^(surname|last ?name|full ?name|name|student(?: name)?)$/.test(nameKey(name)) &&
    /^(grade|mark|score|percentage|percent)(?:\s*\(%\))?$/.test(mark.toLowerCase())
}

function plainMark(mark: string): string {
  return mark.replace(/^(\*\*|__)(.+)\1$/, '$2').trim()
}

function gradeCells(line: string): string[] {
  // Preserve the final tab so a blank mark can clear a student's imported grade.
  return cellsFrom(line.trim().startsWith('|') ? line.trim() : line)
}

export function hasGradeColumns(text: string): boolean {
  return text.split(/\r\n?|\n/).some(line => {
    const cells = gradeCells(line)
    if (cells.length !== 2 || !cells[0]) return false
    const [name, mark] = cells
    return isGradeHeader(name, mark) || /^(?:\d+(?:\.\d+)?|\.\d+)\s*%?$/.test(plainMark(mark))
  })
}

function parseGradeRows(text: string) {
  const rows: GradeRow[] = []
  const issues: string[] = []
  let firstRow = true

  for (const [index, raw] of text.split(/\r\n?|\n/).entries()) {
    if (!raw.trim()) continue
    const line = index + 1
    const cells = gradeCells(raw)
    if (cells.length === 2 && cells.every(cell => /^:?-{3,}:?$/.test(cell))) continue
    const [name, mark] = cells
    const key = nameKey(name ?? '')
    const header = firstRow && cells.length === 2 && isGradeHeader(name, mark)
    firstRow = false
    if (header) continue

    if (cells.length !== 2 || !key) {
      issues.push(`Row ${line}: Enter a name and a mark in two columns.`)
      continue
    }
    rows.push({ name, mark, line })
  }
  return { rows, issues }
}

function parseMark({ line, name, mark: source }: GradeRow, issues: string[]): number | undefined | null {
  const mark = plainMark(source)
  if (!mark) return undefined
  const value = mark.endsWith('%') ? mark.slice(0, -1).trim() : mark
  const grade = Number(value)
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) || grade > 100) {
    issues.push(`Row ${line}: Enter a mark from 0 to 100 for “${name}”.`)
    return null
  }
  return grade
}

export function previewGrades(text: string, students: readonly Student[]): { changes: GradeChanges; issues: string[] } {
  const roster = students.map(student => ({ ...student, key: nameKey(student.name) }))
  const changes = new Map<string, number | undefined>()
  const seen = new Map<string, number>()
  const { rows, issues } = parseGradeRows(text)

  for (const row of rows) {
    const { line, name } = row
    const key = nameKey(name)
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

    const grade = parseMark(row, issues)
    if (grade !== null) changes.set(id, grade)
  }

  return { changes, issues }
}

export function previewGradedRoster(text: string, existing: readonly DraftStudent[] = []) {
  if (existing.length) {
    const roster = existing.map((student, index) => ({ ...student, id: String(index) }))
    const { changes, issues } = previewGrades(text, roster)
    const students = roster.map(({ id, name, grade }) => ({ name, grade: changes.has(id) ? changes.get(id) : grade }))
    return { students, issues, matchedRows: changes.size }
  }

  const { rows, issues } = parseGradeRows(text)
  const students = rows.flatMap(row => {
    const grade = parseMark(row, issues)
    return grade === null ? [] : [{ name: row.name, grade }]
  })
  return { students, issues, matchedRows: students.length }
}
